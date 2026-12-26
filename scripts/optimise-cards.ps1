# Converts generated card art (PNG) into web-sized JPEGs via .NET System.Drawing.
# This machine has no ImageMagick or PIL; System.Drawing ships with Windows.
#
#   powershell -ExecutionPolicy Bypass -File scripts/optimise-cards.ps1 -SourceDir <dir>

param(
    [Parameter(Mandatory = $true)][string]$SourceDir,
    [int]$MaxWidth = 800,
    [int]$Quality = 80
)

Add-Type -AssemblyName System.Drawing

$dest = Join-Path $PSScriptRoot "..\assets\cards"
$dest = [System.IO.Path]::GetFullPath($dest)
if (-not (Test-Path $dest)) { New-Item -ItemType Directory -Path $dest -Force | Out-Null }

$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() |
         Where-Object { $_.MimeType -eq "image/jpeg" }

$total = 0
Get-ChildItem -Path $SourceDir -Filter *.png | ForEach-Object {
    $img = [System.Drawing.Image]::FromFile($_.FullName)
    try {
        $ratio = [double]$MaxWidth / $img.Width
        if ($ratio -gt 1) { $ratio = 1 }
        $w = [int]($img.Width * $ratio)
        $h = [int]($img.Height * $ratio)

        $bmp = New-Object System.Drawing.Bitmap($w, $h)
        $g = [System.Drawing.Graphics]::FromImage($bmp)
        $g.InterpolationMode  = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $g.SmoothingMode      = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        $g.PixelOffsetMode    = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
        $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
        $g.DrawImage($img, 0, 0, $w, $h)

        $ep = New-Object System.Drawing.Imaging.EncoderParameters(1)
        $ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter(
            [System.Drawing.Imaging.Encoder]::Quality, [long]$Quality)

        $out = Join-Path $dest ($_.BaseName + ".jpg")
        $bmp.Save($out, $codec, $ep)

        $g.Dispose(); $bmp.Dispose()

        $kb = (Get-Item $out).Length / 1KB
        $script:total += $kb
        Write-Output ("  {0}.jpg  {1}x{2}  {3} KB" -f $_.BaseName, $w, $h, [math]::Round($kb, 1))
    }
    finally { $img.Dispose() }
}

Write-Output ("Total: {0} KB in {1}" -f [math]::Round($total, 1), $dest)
