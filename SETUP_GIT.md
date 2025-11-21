# Git Setup Instructions

## Step 1: Install Git
Download and install Git from: https://git-scm.com/download/win

## Step 2: Initialize Repository
After Git is installed, run these commands in your project directory:

```bash
# Initialize git repository
git init

# Set default branch to 'main' (if not already default)
git branch -M main

# Add all files
git add .

# Make initial commit
git commit -m "Initial commit: Pill Buddy app"
```

## Step 3: Connect to GitHub
1. Create a new repository on GitHub (don't initialize with README)
2. Then run:

```bash
# Add remote (replace YOUR_USERNAME and REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Push to GitHub
git push -u origin main
```

## Step 4: Deploy to Netlify
- **Branch to deploy:** `main`
- **Build command:** (leave empty for static site)
- **Publish directory:** (leave empty, or use `/` if needed)

Since this is a static HTML file, you typically don't need build commands.

