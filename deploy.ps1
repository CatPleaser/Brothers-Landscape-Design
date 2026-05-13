# Brothers Landscape & Design — Automated Deployment Script for Windows
# Run in PowerShell as Administrator

Write-Host "🚀 Brothers Landscape & Design — Deployment Script" -ForegroundColor Cyan
Write-Host "==================================================" -ForegroundColor Cyan

# 1. Ensure we're in the project directory
$projectDir = "C:\Users\Utente\OneDrive\Desktop\Siti Di Prova\Brothers Landscape & Design"
Set-Location $projectDir
Write-Host "📁 Working in: $projectDir" -ForegroundColor Green

# 2. Install npm dependencies if not already
if (-not (Test-Path "node_modules")) {
    Write-Host "📦 Installing npm dependencies..." -ForegroundColor Yellow
    npm install
} else {
    Write-Host "✅ Dependencies already installed" -ForegroundColor Green
}

# 3. Ensure images are mapped and optimized
if (-not (Test-Path "assets\images\optimized\hero-bg-1.webp")) {
    Write-Host "🖼️  Running image pipeline..." -ForegroundColor Yellow
    node scripts\map-images.js
    node scripts\optimize-images.js
} else {
    Write-Host "✅ Optimized images already present" -ForegroundColor Green
}

# 4. Initialize and seed database
if (-not (Test-Path "data\db\quotes.json")) {
    Write-Host "💾 Initializing database..." -ForegroundColor Yellow
    node scripts\db-init.js
    node scripts\seed-demo.js
} else {
    Write-Host "✅ Database already initialized" -ForegroundColor Green
}

# 5. Generate sitemap
if (-not (Test-Path "public\sitemap.xml")) {
    Write-Host "🗺️  Generating sitemap..." -ForegroundColor Yellow
    node scripts\generate-sitemap.js
} else {
    Write-Host "✅ Sitemap already generated" -ForegroundColor Green
}

# 6. Commit any pending changes (optional)
Write-Host "`n📝 Git status:" -ForegroundColor Cyan
git status --short

$commit = Read-Host "Commit changes? (y/n)"
if ($commit -eq 'y') {
    git add -A
    git commit -m "chore: prepare for deployment"
    git push origin master
    Write-Host "✅ Pushed to GitHub" -ForegroundColor Green
}

# 7. Offer Vercel deployment
Write-Host "`n☁️  Deploy to Vercel?" -ForegroundColor Cyan
$deployVercel = Read-Host "Press Y to install and run Vercel CLI, or N to skip"

if ($deployVercel -eq 'Y' -or $deployVercel -eq 'y') {
    Write-Host "Installing Vercel CLI..." -ForegroundColor Yellow
    npm install -g vercel

    Write-Host "Logging into Vercel..." -ForegroundColor Yellow
    vercel login

    Write-Host "Deploying to production..." -ForegroundColor Yellow
    vercel --prod

    Write-Host "`n✅ Deployment complete!" -ForegroundColor Green
    Write-Host "Your site should be live at: https://brothers-landscape-design.vercel.app" -ForegroundColor Cyan
}

Write-Host "`n🎉 Done! Your website is ready." -ForegroundColor Green
Write-Host "Local dev: npm start → http://localhost:3000" -ForegroundColor White
Write-Host "GitHub: https://github.com/CatPleaser/Brothers-Landscape---Design" -ForegroundColor White
