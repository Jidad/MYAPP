# 🚀 CI/CD Website Deployment — Beginner's Guide

This project demonstrates a complete **CI/CD pipeline** that:
1. Runs automated tests
2. Builds a React + TypeScript app
3. Deploys it automatically to **Netlify** on every push to `main`

---

## 📁 Project Structure

```
my-app/
├── public/
│   └── index.html               ← The HTML shell
├── src/
│   ├── App.tsx                  ← Main React component
│   ├── App.css                  ← Styles
│   ├── App.test.tsx             ← Automated tests
│   ├── index.tsx                ← Entry point
│   └── index.css                ← Global styles
├── .github/
│   └── workflows/
│       └── deploy.yml           ← ⭐ The CI/CD pipeline
├── package.json                 ← Dependencies & scripts
├── tsconfig.json                ← TypeScript config
└── .gitignore                   ← Files Git should ignore
```

---

## 🛠️ Step-by-Step Setup (Complete Beginner Guide)

### STEP 1 — Install the tools you need

Install these on your computer if you haven't already:

| Tool | Download Link | Why You Need It |
|------|--------------|-----------------|
| **Node.js** (v18+) | https://nodejs.org | Runs JavaScript locally |
| **Git** | https://git-scm.com | Manages your code versions |
| **VS Code** | https://code.visualstudio.com | Code editor |

Verify they work by opening your terminal and typing:
```bash
node --version   # Should print v18.x.x or higher
git --version    # Should print git version x.x.x
```

---

### STEP 2 — Create a GitHub Account & Repository

1. Go to **https://github.com** and create a free account
2. Click the **"+"** button → **"New repository"**
3. Name it: `my-cicd-app`
4. Set it to **Public**
5. Do NOT add a README (you already have one)
6. Click **"Create repository"**

---

### STEP 3 — Set Up the Project Locally

Open your terminal and run these commands one by one:

```bash
# 1. Create the React + TypeScript app
npx create-react-app my-app --template typescript

# 2. Go into the project folder
cd my-app

# 3. Replace the auto-generated files with this project's files
#    (copy all the src/, public/, and .github/ files from this repo)

# 4. Install dependencies
npm install

# 5. Test that it works locally
npm start
# Your browser should open at http://localhost:3000
```

---

### STEP 4 — Push Your Code to GitHub

In your terminal (inside the `my-app` folder):

```bash
# 1. Initialize Git in this folder
git init

# 2. Connect to your GitHub repository
#    (replace YOUR_USERNAME with your actual GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/my-cicd-app.git

# 3. Stage all files
git add .

# 4. Make your first commit
git commit -m "Initial commit: React + TypeScript app"

# 5. Push to GitHub
git push -u origin main
```

✅ Go to your GitHub repository — you should see all your files there.

---

### STEP 5 — Create a Netlify Account & Site

1. Go to **https://netlify.com** and sign up for free (use your GitHub account)
2. Click **"Add new site"** → **"Import an existing project"**
3. Choose **GitHub** → Authorize Netlify → Select `my-cicd-app`
4. Set build settings:
   - **Base directory:** `my-app`
   - **Build command:** `npm run build`
   - **Publish directory:** `my-app/build`
5. Click **"Deploy site"**

After deployment, Netlify gives you a **Site ID**. Find it under:
`Site settings → General → Site details → Site ID`

---

### STEP 6 — Get Your Netlify Auth Token

1. In Netlify, click your **profile picture** (top right) → **"User settings"**
2. Go to **"Applications"** → **"Personal access tokens"**
3. Click **"New access token"**
4. Name it: `GitHub Actions Deploy`
5. Click **"Generate token"**
6. **Copy the token** — you won't see it again!

---

### STEP 7 — Add Secrets to GitHub

This is how GitHub Actions securely uses your Netlify credentials:

1. Go to your GitHub repository
2. Click **"Settings"** tab
3. Left sidebar → **"Secrets and variables"** → **"Actions"**
4. Click **"New repository secret"** and add these two:

| Secret Name | Value |
|------------|-------|
| `NETLIFY_AUTH_TOKEN` | The token you copied in Step 6 |
| `NETLIFY_SITE_ID` | Your site ID from Step 5 |

---

### STEP 8 — Trigger the Pipeline!

Now make a small change and push it:

```bash
# Make any small change to src/App.tsx, then:
git add .
git commit -m "Trigger CI/CD pipeline test"
git push
```

Then watch the magic happen:
1. Go to your GitHub repo → **"Actions"** tab
2. You'll see your pipeline running in real-time
3. Green ✅ = Tests passed + Deployed!
4. Visit your Netlify URL to see the live site

---

## 🔄 How the Pipeline Works

```
You push code to GitHub
        │
        ▼
GitHub Actions starts (deploy.yml)
        │
        ▼
JOB 1: TEST
  ├── Checkout code
  ├── Install Node.js
  ├── npm install
  └── npm test ──── FAIL? ──→ Pipeline stops. Nothing deployed.
        │
      PASS
        │
        ▼
JOB 2: BUILD & DEPLOY
  ├── Checkout code
  ├── Install Node.js
  ├── npm install
  ├── npm run build  (creates optimized /build folder)
  └── Deploy /build to Netlify
        │
        ▼
🌍 Your site is LIVE!
```

---

## 🧪 Running Tests Locally

```bash
# Run tests once
npm test -- --watchAll=false

# Run tests in watch mode (re-runs on file save)
npm test
```

---

## 🐛 Troubleshooting Common Errors

| Error | Fix |
|-------|-----|
| `npm: command not found` | Install Node.js from nodejs.org |
| `git push` fails with auth error | Run `git config --global credential.helper store` and try again |
| Pipeline fails at "Run tests" | Check the error in GitHub Actions logs — usually a typo in test file |
| Netlify deploy fails | Double-check that `NETLIFY_AUTH_TOKEN` and `NETLIFY_SITE_ID` are set correctly |
| Site shows blank page | Make sure the publish directory is set to `my-app/build` in Netlify |

---

## 📚 Key Concepts Explained

**CI (Continuous Integration):** Automatically test your code every time you push.
This catches bugs early, before they reach users.

**CD (Continuous Deployment):** Automatically deploy passing code to production.
No manual "upload files to server" — it just happens.

**GitHub Actions:** GitHub's built-in automation tool. The `deploy.yml` file
tells it exactly what to do and when.

**Secrets:** Sensitive values (like API tokens) stored securely in GitHub,
never in your code files.
