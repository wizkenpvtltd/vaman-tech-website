# Vercel Auto-Deploy Setup

## Current Status
✅ Project deployed to Vercel: https://vaman-tech-website.vercel.app
✅ Local git repository initialized with initial commit
⏳ GitHub integration pending (user action required)

## To Enable Auto-Deployment from Git

Auto-deployment requires connecting your GitHub repository to Vercel. Follow these steps:

### Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Create a new repository named `vaman-tech-website`
3. Set visibility to **Public** or **Private** (your choice)
4. **Do NOT** initialize with README, .gitignore, or license (we already have these)
5. Click "Create repository"

### Step 2: Add Remote and Push to GitHub

Run these commands in your terminal:

```bash
cd C:\Users\wizke\OneDrive\Desktop\Claude\vaman-tech-website

# Add GitHub as remote (replace YOUR_USERNAME with your actual GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/vaman-tech-website.git

# Rename branch to main (Vercel default)
git branch -M main

# Push to GitHub
git push -u origin main
```

### Step 3: Connect GitHub to Vercel

1. Go to https://vercel.com/dashboard
2. Click on the "vaman-tech-website" project
3. Go to **Settings** → **Git**
4. Click "Connect Git Repository"
5. Select **GitHub** and authorize
6. Select your `vaman-tech-website` repository
7. Vercel will automatically detect the connection

### Step 4: Verify Auto-Deployment

Once connected, you should see:
- ✅ Git Integration status shows "Connected"
- ✅ Production branch set to `main`
- ✅ Auto-deployment enabled

## Auto-Deployment Workflow

After setup, your workflow is:

```bash
# Make changes locally
# ... edit files ...

# Commit changes
git add .
git commit -m "Description of changes"

# Push to GitHub
git push origin main

# Vercel automatically deploys! 🚀
# Check https://vercel.com/dashboard to watch the build
```

## Current Vercel Project Details

- **Project Name**: vaman-tech-website
- **Deployment URL**: https://vaman-tech-website.vercel.app
- **Inspector**: https://vercel.com/wiz-ken/vaman-tech-website
- **Last Deployment**: Just now (manual CLI)
- **Status**: Ready ✅

## Troubleshooting

**If auto-deployment doesn't start:**
- Verify GitHub repository is public or you have access
- Check Vercel Settings → Git to confirm integration
- Ensure branch is set to `main` (not `master`)
- Try pushing again: `git push origin main`

**To manually trigger deployment:**
```bash
vercel --prod
```

**To check deployment status:**
```bash
vercel project inspect
```

---

Once you complete Steps 1-3 above, every `git push origin main` will automatically deploy to Vercel! 🎯
