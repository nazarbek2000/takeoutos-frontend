#!/bin/bash

# TakeOutOS - GitHub Upload Script
# This script initializes git and pushes to GitHub

set -e  # Exit on error

echo "🚀 TakeOutOS - GitHub Upload Script"
echo "===================================="
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Error: Git is not installed"
    echo "Please install git first: https://git-scm.com/downloads"
    exit 1
fi

# Prompt for GitHub username
read -p "Enter your GitHub username: " GITHUB_USERNAME

if [ -z "$GITHUB_USERNAME" ]; then
    echo "❌ Error: GitHub username cannot be empty"
    exit 1
fi

REPO_NAME="takeoutos-frontend"
REPO_URL="https://github.com/$GITHUB_USERNAME/$REPO_NAME.git"

echo ""
echo "📦 Repository: $REPO_URL"
echo ""
echo "⚠️  Make sure you've created the repository on GitHub first!"
echo "   Go to: https://github.com/new"
echo "   Repository name: $REPO_NAME"
echo "   Do NOT initialize with README"
echo ""
read -p "Have you created the repository? (y/n): " CONFIRM

if [ "$CONFIRM" != "y" ] && [ "$CONFIRM" != "Y" ]; then
    echo "❌ Aborted. Please create the repository first."
    exit 1
fi

echo ""
echo "📝 Initializing git repository..."

# Check if already a git repo
if [ -d ".git" ]; then
    echo "⚠️  Git repository already exists"
    read -p "Do you want to reinitialize? This will remove existing git history (y/n): " REINIT
    if [ "$REINIT" = "y" ] || [ "$REINIT" = "Y" ]; then
        rm -rf .git
        git init
        echo "✅ Git reinitialized"
    fi
else
    git init
    echo "✅ Git initialized"
fi

echo ""
echo "📦 Adding files..."
git add .
echo "✅ Files added"

echo ""
echo "💾 Creating commit..."
git commit -m "Initial TakeOutOS frontend commit"
echo "✅ Commit created"

echo ""
echo "🌿 Setting main branch..."
git branch -M main
echo "✅ Branch set to main"

echo ""
echo "🔗 Adding remote..."
# Remove existing remote if it exists
git remote remove origin 2>/dev/null || true
git remote add origin "$REPO_URL"
echo "✅ Remote added: $REPO_URL"

echo ""
echo "🚀 Pushing to GitHub..."
echo "   You may be prompted for GitHub credentials"
echo ""

if git push -u origin main; then
    echo ""
    echo "✅ SUCCESS! Code pushed to GitHub"
    echo ""
    echo "📍 Repository URL: https://github.com/$GITHUB_USERNAME/$REPO_NAME"
    echo ""
    echo "🎉 Next steps:"
    echo "   1. Visit your repository: https://github.com/$GITHUB_USERNAME/$REPO_NAME"
    echo "   2. Deploy to Netlify: https://app.netlify.com/"
    echo "   3. See DEPLOYMENT_GUIDE.md for detailed instructions"
    echo ""
else
    echo ""
    echo "❌ Push failed!"
    echo ""
    echo "Common issues:"
    echo "   1. Repository doesn't exist - create it at https://github.com/new"
    echo "   2. Authentication failed - check your GitHub credentials"
    echo "   3. Remote URL is incorrect - verify the repository name"
    echo ""
    echo "To try again, run this script again or use:"
    echo "   git push -u origin main"
    echo ""
    exit 1
fi
