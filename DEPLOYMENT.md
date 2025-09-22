# 🚀 MOVA MEN Deployment Guide

Bu rehber MOVA MEN e-ticaret sitesini farklı platformlarda yayına alma adımlarını içerir.

## 📋 Hazırlık

### 1. Environment Dosyalarını Hazırlayın
```bash
# Backend için
cp .env.example backend/.env
# Frontend için  
cp frontend/.env.example frontend/.env
```

### 2. Shopify API Anahtarlarını Alın
- Shopify Admin → Apps → "Develop apps" 
- API anahtarlarını .env dosyalarına ekleyin

## 🌐 Frontend Deployment

### Vercel (Önerilen)
```bash
# 1. Build test
cd frontend && yarn build

# 2. Vercel CLI
npm i -g vercel
vercel

# 3. Environment variables
# Vercel dashboard → Settings → Environment Variables
# REACT_APP_BACKEND_URL=https://your-api.com
```

### Netlify
```bash
# 1. Build ayarları
# Build command: yarn build
# Publish directory: build

# 2. Environment variables
# Site settings → Environment variables
```

### GitHub Pages
```bash
# package.json'a ekleyin:
"homepage": "https://yourusername.github.io/mova-men"

# Deploy
yarn add --dev gh-pages
yarn build
yarn deploy
```

## ⚙️ Backend Deployment

### Railway (Önerilen)
```bash
# 1. railway.json oluşturun
{
  "$schema": "https://railway.app/railway.schema.json",
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10
  }
}

# 2. Environment variables Railway dashboard'da ayarlayın
```

### Heroku
```bash
# 1. Procfile oluşturun
web: uvicorn backend.server:app --host=0.0.0.0 --port=$PORT

# 2. requirements.txt güncelleyin
pip freeze > backend/requirements.txt

# 3. Deploy
heroku create mova-men-api
git push heroku main
```

### DigitalOcean App Platform
```yaml
# .do/app.yaml
name: mova-men-api
services:
- name: api
  source_dir: backend
  github:
    repo: your-username/mova-men
    branch: main
  run_command: uvicorn server:app --host=0.0.0.0 --port=$PORT
  environment_slug: python
  instance_count: 1
  instance_size_slug: basic-xxs
```

## 🗄️ Database Setup

### MongoDB Atlas (Önerilen)
```bash
# 1. https://cloud.mongodb.com'da hesap oluşturun
# 2. Cluster oluşturun
# 3. Connection string'i alın
# 4. .env'e ekleyin:
MONGO_URL=mongodb+srv://username:password@cluster.mongodb.net/movamen
```

### Local MongoDB
```bash
# Docker ile
docker run -d -p 27017:27017 --name mongodb mongo:latest

# Direkt kurulum
# macOS: brew install mongodb
# Ubuntu: apt-get install mongodb
```

## 🛍️ Shopify Integration

### 1. Shopify Partner Hesabı
- https://partners.shopify.com/ adresinden hesap oluşturun
- "Create app" ile yeni app oluşturun

### 2. API Permissions
```javascript
// Admin API Scopes
read_products, write_products
read_orders, write_orders  
read_inventory, write_inventory

// Storefront API Scopes
unauthenticated_read_products
unauthenticated_read_collections
unauthenticated_write_checkouts
```

### 3. Webhook Endpoints
```bash
# Webhook URL'leri
POST /api/shopify/webhooks/orders/create
POST /api/shopify/webhooks/products/update
POST /api/shopify/webhooks/inventory/update
```

## 🔒 Security & Performance

### SSL Certificate
```bash
# Let's Encrypt (ücretsiz)
certbot --nginx -d your-domain.com
```

### CDN Setup
```bash
# Cloudflare
# 1. Domain'i Cloudflare'e ekleyin
# 2. DNS ayarlarını güncelleyin
# 3. SSL/TLS → Full (strict)
```

### Environment Security
```bash
# Production .env
NODE_ENV=production
JWT_SECRET=super-secure-random-string
ENCRYPTION_KEY=32-character-encryption-key

# Backend .env
MONGO_URL=mongodb+srv://secure-connection
CORS_ORIGINS=https://your-domain.com
```

## 📊 Monitoring & Analytics

### Google Analytics
```javascript
// frontend/.env
REACT_APP_GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
```

### Error Tracking
```bash
# Sentry
npm install @sentry/react @sentry/tracing
# API key'i .env'e ekleyin
```

### Performance Monitoring
```bash
# New Relic veya DataDog
# API key'lerini .env'e ekleyin
```

## 🚀 CI/CD Pipeline

### GitHub Actions
```yaml
# .github/workflows/deploy.yml
name: Deploy MOVA MEN
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    - uses: actions/setup-node@v2
      with:
        node-version: '16'
    - run: yarn install
    - run: yarn build
    - uses: vercel/action@v1
      with:
        vercel-token: ${{ secrets.VERCEL_TOKEN }}
```

## ✅ Production Checklist

### Frontend
- [ ] Environment variables set
- [ ] Build successful
- [ ] SSL certificate active
- [ ] CDN configured
- [ ] Analytics tracking
- [ ] Error monitoring

### Backend
- [ ] Database connected
- [ ] API endpoints working
- [ ] CORS properly configured
- [ ] Rate limiting enabled
- [ ] Monitoring active
- [ ] Backup strategy

### Shopify
- [ ] Store configured
- [ ] Products imported
- [ ] Webhooks active
- [ ] Payment methods set
- [ ] Shipping zones configured
- [ ] Tax settings applied

### Testing
- [ ] All pages load
- [ ] Cart functionality works
- [ ] Order flow complete
- [ ] Mobile responsive
- [ ] Performance optimized
- [ ] SEO configured

---

🎉 **Deployment tamamlandı!** 

Sorularınız için: hello@movamen.com