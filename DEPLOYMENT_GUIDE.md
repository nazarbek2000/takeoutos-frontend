# Deployment Guide - TakeOutOS Frontend

## Prerequisites

You'll need:
- GitHub account
- Netlify account
- Git installed locally

## Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `takeoutos-frontend`
3. Description: "TakeOutOS - Premium Restaurant Management Admin Panel"
4. Set to Public or Private (your choice)
5. **Do NOT** initialize with README, .gitignore, or license
6. Click "Create repository"

## Step 2: Initialize Git and Push

Run these commands in your project directory (`/Users/nazarbek/admin-panel`):

```bash
# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial TakeOutOS frontend commit"

# Rename branch to main
git branch -M main

# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/takeoutos-frontend.git

# Push to GitHub
git push -u origin main
```

## Step 3: Deploy to Netlify

### Option A: Netlify UI (Recommended)

1. Go to https://app.netlify.com/
2. Click "Add new site" → "Import an existing project"
3. Choose "Deploy with GitHub"
4. Authorize Netlify to access your GitHub account
5. Select the `takeoutos-frontend` repository
6. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
   - **Node version**: 20.x (auto-detected from netlify.toml)
7. Click "Deploy site"

### Option B: Netlify CLI

```bash
# Install Netlify CLI globally
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize and deploy
netlify init

# Follow prompts:
# - Create & configure a new site
# - Team: Select your team
# - Site name: takeoutos-frontend (or custom)
# - Build command: npm run build
# - Publish directory: .next

# Deploy to production
netlify deploy --prod
```

## Step 4: Verify Deployment

After deployment completes:

1. **Check Build Logs**: Ensure no errors
2. **Visit Site**: Open the provided Netlify URL
3. **Test Features**:
   - Login page loads
   - Dark mode toggle works
   - Navigation is functional
   - All routes are accessible

## Netlify Configuration

Your project already includes `netlify.toml` with:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"

[build.environment]
  NODE_VERSION = "20"
```

## Troubleshooting

### Build Fails

- Check Node version is 20.x
- Ensure all dependencies are in package.json
- Review build logs for specific errors

### 404 Errors

- Verify publish directory is `.next`
- Check that Next.js plugin is installed
- Ensure all routes are properly configured

### Environment Variables

This demo doesn't require environment variables. For production:
- Add variables in Netlify dashboard: Site settings → Environment variables

## Post-Deployment

### Custom Domain (Optional)

1. Go to Site settings → Domain management
2. Click "Add custom domain"
3. Follow DNS configuration instructions

### Continuous Deployment

Netlify automatically deploys when you push to main:

```bash
# Make changes
git add .
git commit -m "Update feature"
git push origin main

# Netlify will auto-deploy
```

## URLs You'll Receive

After deployment:
- **GitHub Repo**: `https://github.com/YOUR_USERNAME/takeoutos-frontend`
- **Netlify Site**: `https://YOUR_SITE_NAME.netlify.app`
- **Deploy Logs**: Available in Netlify dashboard

## Support

- Netlify Docs: https://docs.netlify.com/
- Next.js Deployment: https://nextjs.org/docs/deployment

---

**Ready to deploy!** Follow the steps above to get TakeOutOS live.
