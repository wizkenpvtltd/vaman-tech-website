# Resizes source imagery into web-sized assets using .NET System.Drawing.
# This machine has no ImageMagick or PIL; System.Drawing ships with Windows.
#
#   powershell -ExecutionPolicy Bypass -File scripts/optimise-images.ps1

Add-Type -AssemblyName System.Drawing

$src  = "C:\Users\wizke\Wizken Technology Private Limited\Vaman Tech - General\03. Output\Website"
$dest = Join-Path $PSScriptRoot "..\assets\img"
$dest = [System.IO.Path]::GetFullPath($dest)
if (-not (Test-Path $dest)) { New-Item -ItemType Directory -Path $dest -Force | Out-Null }

function Resize-Img {
    param(
        [string]$InFile,
        [string]$OutFile,
        [int]$MaxWidth,
        [int]$Quality,
        [string]$Format
    )

    $img = [System.Drawing.Image]::FromFile($InFile)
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

        if ($Format -eq "jpeg") {
            $codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() |
                     Where-Object { $_.MimeType -eq "image/jpeg" }
            $ep = New-Object System.Drawing.Imaging.EncoderParameters(1)
            $ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter(
                [System.Drawing.Imaging.Encoder]::Quality, [long]$Quality)
            $bmp.Save($OutFile, $codec, $ep)
        } else {
            $bmp.Save($OutFile, [System.Drawing.Imaging.ImageFormat]::Png)
        }

        $g.Dispose()
        $bmp.Dispose()

        $kb = [math]::Round((Get-Item $OutFile).Length / 1KB, 1)
        Write-Output ("  {0}  ->  {1}x{2}, {3} KB" -f (Split-Path $OutFile -Leaf), $w, $h, $kb)
    }
    finally { $img.Dispose() }
}

Write-Output "Optimising source imagery:"

# Wide cinematic city/network render — used as a section background.
Resize-Img -InFile (Join-Path $src "shutterstock_2172275371.jpg") `
           -OutFile (Join-Path $dest "network-city.jpg") `
           -MaxWidth 2000 -Quality 82 -Format "jpeg"

# GIS layer stack — used on the geodatabase card face. The source is
# photographic raster on a white ground, so JPEG beats PNG heavily here.
Resize-Img -InFile (Join-Path $src "Layers.png") `
           -OutFile (Join-Path $dest "gis-layers.jpg") `
           -MaxWidth 560 -Quality 86 -Format "jpeg"

Write-Output ("Wrote to " + $dest)
