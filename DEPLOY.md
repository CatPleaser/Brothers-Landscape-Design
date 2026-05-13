# Deployment Guide — Brothers Landscape & Design

## ✅ GitHub Repository Already Created

Your code is live at:
**https://github.com/CatPleaser/Brothers-Landscape---Design**

Next, enable GitHub Pages and optionally deploy API to Vercel.

---

## Option 1: Deploy Full Site to Vercel (Recommended — includes API)

Vercel hosts both static frontend and serverless API in one place.

### Steps:

1. **Install Vercel CLI** (PowerShell as Administrator):
   ```powershell
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```powershell
   vercel login
   ```
   This opens a browser window. Authorize with your GitHub account.

3. **Deploy from project directory**:
   ```powershell
   cd "C:\Users\Utente\OneDrive\Desktop\Siti Di Prova\Brothers Landscape & Design"
   vercel --prod
   ```

4. **During deployment**, Vercel will ask:
   - **Set up and deploy?** → `Y`
   - **Which scope?** → select your account
   - **Link to existing project?** → `N` (new)
   - **Project name?** → `brothers-landscape-design` (or press Enter)
   - **Root directory?** → `.` (or press Enter)
   - **Want to modify settings?** → `N`

5. **Add environment variables** (for admin API access):
   After deployment, go to **Vercel Dashboard** → your project → **Settings** → **Environment Variables**:
   - `ADMIN_USER` → your admin username (e.g., `admin`)
   - `ADMIN_PASS` → a strong password

6. **Redeploy** to apply env vars:
   ```powershell
   vercel --prod
   ```

7. **Your site will be live at**:
   ```
   https://brothers-landscape-design.vercel.app
   ```

8. (Optional) **Add custom domain** `brotherslandscapedesign.com`:
   - In Vercel: Domains → Add domain → `brotherslandscapedesign.com`
   - Vercel will give you DNS records to configure at your registrar
   - Also set up in GitHub Pages as a custom domain redirect if needed

---

## Option 2: Static Frontend on GitHub Pages + API on Vercel

If you prefer to keep frontend on GitHub Pages (free, CDN) and API on Vercel:

### Step A: Enable GitHub Pages

1. Go to: **https://github.com/CatPleaser/Brothers-Landscape---Design/settings/pages**
2. Under **Build and deployment**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` → `/(root)`
3. Click **Save**

GitHub will publish at:
**https://catpleaser.github.io/brothers-landscape-design/**

### Step B: Deploy API to Vercel (same as Option 1, but only the API)

```powershell
# In project directory
cd "C:\Users\Utente\OneDrive\Desktop\Siti Di Prova\Brothers Landscape & Design"

# Create a minimal vercel.json in the repo root (already present)
# Ensure api/index.js exists (it does)

vercel --prod
```

After Vercel deployment, update the API endpoint in `src/js/main.js`:

Find line ~228:
```javascript
const res = await fetch('/api/quotes', {
```

Change to:
```javascript
const res = await fetch('https://brothers-landscape-design.vercel.app/api/quotes', {
```

Commit and push to trigger GitHub Pages rebuild.

---

## Verify Live Site

1. Open your live URL
2. Check all pages load: Home, Services, Projects, About, Contact
3. Verify images display (hero stack, service cards, project gallery)
4. Test the quote form on Contact page — submit and confirm success message
5. (Admin) View quotes: `curl -u USER:PASS https://your-api.vercel.app/api/quotes`

## Troubleshooting

- **API returns 404**: Ensure `api/index.js` is in the repo root and Vercel detected it as a serverless function.
- **Images not loading**: Check that `assets/images/optimized/` WebP files are present in the repo (they are). Paths are relative.
- **Form submission fails**: Check browser console for CORS errors. On Vercel, the API is same-origin if frontend also deployed to Vercel. If split domains, configure CORS in `api/index.js` (add `Access-Control-Allow-Origin` header).
- **GitHub Pages 404**: Pages can take 1–2 minutes to deploy. Check **Settings → Pages** for build status.

## Next Steps (Post-Launch)

1. Connect a **Postgres database** (Neon, Supabase, Railway) for persistent quote storage
2. Set up **admin dashboard** to manage quotes (or use direct DB access)
3. Add **reCAPTCHA** to quote form to prevent spam
4. Configure **Google Business Profile** and **Google Search Console**
5. Add **Google Analytics** or **Plausible** for analytics

---

**Need help?** Contact Kilo Code or refer to README.md.
