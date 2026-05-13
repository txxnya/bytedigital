# 🥚 Byte — Your Coding Pet

A digital pet that grows based on your real coding habits. Tracks your streak, hours coded, and GitHub commits. Evolves through 6 stages from Egg to Archmage.

## Stack

- **Next.js 14** (App Router)
- **NextAuth.js** (GitHub OAuth)
- **Tailwind CSS**
- **localStorage** for persistence

---

## Deploy to Vercel in 5 steps

### Step 1 — Push to GitHub

```bash
git init
git add .
git commit -m "initial commit"
gh repo create byte-pet --public --push
# or manually create a repo at github.com and push
```

### Step 2 — Create a GitHub OAuth App

1. Go to https://github.com/settings/developers
2. Click **OAuth Apps** → **New OAuth App**
3. Fill in:
   - **Application name**: Byte Pet
   - **Homepage URL**: `https://your-app.vercel.app` (update after deploy)
   - **Authorization callback URL**: `https://your-app.vercel.app/api/auth/callback/github`
4. Click **Register application**
5. Copy the **Client ID** and generate a **Client Secret**

### Step 3 — Deploy on Vercel

1. Go to https://vercel.com/new
2. Import your GitHub repo
3. Add these **Environment Variables**:

| Variable | Value |
|---|---|
| `GITHUB_CLIENT_ID` | from Step 2 |
| `GITHUB_CLIENT_SECRET` | from Step 2 |
| `NEXTAUTH_SECRET` | run `openssl rand -base64 32` |
| `NEXTAUTH_URL` | `https://your-app.vercel.app` |

4. Click **Deploy**

### Step 4 — Update GitHub OAuth callback URL

After your app is live, go back to your GitHub OAuth App settings and update the **Authorization callback URL** to your real Vercel URL:
```
https://your-app.vercel.app/api/auth/callback/github
```

### Step 5 — Done!

Your pet is live. Share the link with friends. ✨

---

## Local Development

```bash
cp .env.local.example .env.local
# Fill in your values

npm install
npm run dev
# Open http://localhost:3000
```

For local GitHub OAuth, set the callback URL in your GitHub OAuth App to:
```
http://localhost:3000/api/auth/callback/github
```

---

## How XP works

| Action | XP |
|---|---|
| 1 hour coded | +12 XP |
| 1 commit | +8 XP |
| Streak bonus (per day) | +3 XP per session |
| GitHub sync (30-day history) | Bulk import |

## Evolution stages

| Level | Name | XP required |
|---|---|---|
| 0 | Egg | 0 |
| 1 | Hatchling | 50 |
| 2 | Sprout | 150 |
| 3 | Coder | 350 |
| 4 | Hacker | 700 |
| 5 | Archmage | 1200 |
