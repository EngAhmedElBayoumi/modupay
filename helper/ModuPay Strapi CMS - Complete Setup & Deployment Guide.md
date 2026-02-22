# ModuPay Strapi CMS - Complete Setup & Deployment Guide

## Table of Contents
1. [Installation](#installation)
2. [Configuration](#configuration)
3. [Running Strapi](#running-strapi)
4. [Admin Panel Setup](#admin-panel-setup)
5. [Content Management](#content-management)
6. [API Integration](#api-integration)
7. [Deployment](#deployment)
8. [Troubleshooting](#troubleshooting)

---

## Installation

### Prerequisites
- **Node.js**: v18 or higher
- **npm**: v9 or higher
- **SQLite**: Included with the project

### Step-by-Step Installation

1. **Navigate to project directory**
```bash
cd modupay-strapi
```

2. **Install dependencies**
```bash
npm install
```

3. **Verify installation**
```bash
npm list @strapi/strapi
```

You should see: `@strapi/strapi@5.36.1` or higher

---

## Configuration

### Environment Variables

Create a `.env` file in the project root:

```bash
# Copy the example file
cp .env.example .env
```

Edit `.env` with your settings:

```env
# Database
DATABASE_FILENAME=.tmp/data.db

# Server
HOST=0.0.0.0
PORT=1337

# Security (Change these in production!)
ADMIN_JWT_SECRET=your-very-secret-key-here
API_TOKEN_SALT=your-api-token-salt
TRANSFER_TOKEN_SALT=your-transfer-token-salt

# Application
APP_KEYS=key1,key2,key3
```

### Database Configuration

The project uses SQLite by default. Configuration is in `src/config/database.js`:

```javascript
module.exports = ({ env }) => ({
  connection: {
    client: 'sqlite',
    connection: {
      filename: env('DATABASE_FILENAME', '.tmp/data.db'),
    },
    useNullAsDefault: true,
  },
});
```

To use a different database (PostgreSQL, MySQL), update this file and install the appropriate driver:

```bash
# For PostgreSQL
npm install pg

# For MySQL
npm install mysql2
```

---

## Running Strapi

### Development Mode

Start the development server with hot reload:

```bash
npm run develop
```

Output:
```
[2024-02-21 00:00:00] ⏳ Building your admin UI with webpack
[2024-02-21 00:00:00] ✓ Admin UI built successfully
[2024-02-21 00:00:00] ⏳ Building your application
[2024-02-21 00:00:00] ✓ Application built successfully
[2024-02-21 00:00:00] 🚀 Server is running at http://0.0.0.0:1337
```

Access:
- **Admin Panel**: http://localhost:1337/admin
- **API**: http://localhost:1337/api

### Production Mode

Build and start for production:

```bash
# Build
npm run build

# Start
npm run start
```

### Custom Port

Change the port in `.env`:

```env
PORT=3000
```

Then restart Strapi.

---

## Admin Panel Setup

### First-Time Access

1. **Open Admin Panel**
   - Navigate to: http://localhost:1337/admin
   - You'll see the registration page

2. **Create Admin Account**
   - **Email**: admin@modupay.com (recommended)
   - **Username**: admin
   - **Password**: Create a strong password (min 8 characters)
   - **First Name**: Admin
   - **Last Name**: User

3. **Click Register**
   - You'll be logged in automatically
   - Dashboard will load

### Admin Panel Layout

**Left Sidebar:**
- **Content Manager**: Manage all content
- **Media Library**: Upload and manage images
- **Settings**: Configure CMS settings

**Top Navigation:**
- **Logo**: Click to go to dashboard
- **Notifications**: System notifications
- **Profile**: User settings and logout

### Creating Content Types

The project comes with pre-configured content types for the home page. No additional setup is needed.

**Available Content Types:**
1. Hero Sections
2. Logo Galleries
3. Platform Overview
4. Product Cards
5. Build Sections
6. Statistics
7. Case Studies
8. Global Footprint
9. Contact Forms
10. Home Page (Main collection)

---

## Content Management

### Adding Hero Section Content

1. **Go to Content Manager**
   - Click **Content Manager** in left sidebar

2. **Navigate to Hero Sections**
   - Click **Hero Sections** under Collections

3. **Create New Entry**
   - Click **Create new entry** button
   - Fill in the form:

```
Title: ONE PLATFORM
Subtitle: Endless embedded experiences empowering SME's
Description: Create customized experiences with Modupay's end-to-end payments infrastructure...
CTA Button Text: Let's Talk
CTA Button Link: /contact
Hero Image: [Upload or select image]
```

4. **Save**
   - Click **Save** button
   - Entry is now published

### Adding Product Cards

1. **Go to Product Cards**
   - Content Manager → Product Cards

2. **Create New Entry**
   - Click **Create new entry**
   - Fill in:

```
Title: Modupay's Product Suite
Subtitle: FULLY INTEGRATED END-TO-END PAYMENTS PRODUCTS SUITE
```

3. **Add Cards**
   - Click **Add component** in Cards section
   - For each card (1-4):

```
Number: 1
Title: Cards
List Items: ["Card Production", "Card Personalization"]
Link: /products/cards
Icon: [Upload SVG icon]
```

4. **Save**

### Managing Media

#### Upload Images

1. **Go to Media Library**
   - Click **Media Library** in left sidebar

2. **Upload Files**
   - Click **Add new assets**
   - Drag and drop or click to browse
   - Select multiple files at once

3. **Organize**
   - Create folders for organization
   - Tag images with keywords
   - Add descriptions

#### Link Images to Content

When editing content:
1. Click **Select** next to image field
2. Choose from uploaded media
3. Or upload new image
4. Click **Save**

### SEO Configuration

#### Set Meta Tags for Home Page

1. **Go to Home Page**
   - Content Manager → Home Pages

2. **Edit Entry**
   - Click the home page entry

3. **Fill SEO Fields**

```
Meta Title: ModuPay - One Platform, Endless Embedded Experiences
Meta Description: Create customized payment experiences with ModuPay's end-to-end payments infrastructure...
Meta Keywords: payments, card issuing, processing, fintech, APIs, payment solutions
OG Title: ModuPay - One Platform
OG Description: Endless embedded experiences empowering SME's
OG Image: [Select image from media library]
Canonical URL: https://www.modupay.com
```

4. **Save**

---

## API Integration

### Generate API Token

1. **Go to Settings**
   - Click **Settings** in left sidebar

2. **Navigate to API Tokens**
   - Click **API Tokens**

3. **Create New Token**
   - Click **Create new API token**
   - Fill in:

```
Name: Frontend Access
Description: Token for frontend application
```

4. **Set Permissions**
   - Check **Read** for all content types
   - Check **Create**, **Update**, **Delete** if needed

5. **Save and Copy**
   - Click **Save**
   - Copy the token (shown only once!)
   - Store securely

### Testing API Endpoints

#### Using cURL

```bash
# Get all hero sections
curl -X GET "http://localhost:1337/api/hero-sections?populate=*" \
  -H "Authorization: Bearer YOUR_API_TOKEN"

# Get home page with all relations
curl -X GET "http://localhost:1337/api/home-pages?populate=*" \
  -H "Authorization: Bearer YOUR_API_TOKEN"
```

#### Using JavaScript/Fetch

```javascript
const API_URL = 'http://localhost:1337/api';
const API_TOKEN = 'YOUR_API_TOKEN';

async function getHeroSections() {
  const response = await fetch(`${API_URL}/hero-sections?populate=*`, {
    headers: {
      'Authorization': `Bearer ${API_TOKEN}`,
      'Content-Type': 'application/json'
    }
  });
  
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  
  return await response.json();
}

getHeroSections()
  .then(data => console.log('Hero sections:', data))
  .catch(error => console.error('Error:', error));
```

#### Using Postman

1. **Create New Request**
   - Method: GET
   - URL: http://localhost:1337/api/hero-sections?populate=*

2. **Add Authorization**
   - Type: Bearer Token
   - Token: YOUR_API_TOKEN

3. **Send Request**
   - Click Send
   - View response in body

### API Documentation

See `API_DOCUMENTATION.md` for comprehensive API reference including:
- All endpoints
- Request/response examples
- Query parameters
- Error handling
- Rate limiting

---

## Deployment

### Preparing for Production

1. **Update Environment Variables**
```env
# Change to production values
ADMIN_JWT_SECRET=generate-a-strong-random-string
API_TOKEN_SALT=generate-a-strong-random-string
TRANSFER_TOKEN_SALT=generate-a-strong-random-string
APP_KEYS=key1,key2,key3  # Generate random keys

# Set correct host and port
HOST=0.0.0.0
PORT=1337
```

2. **Build Application**
```bash
npm run build
```

3. **Test Production Build**
```bash
npm run start
```

### Deployment Options

#### Option 1: Traditional Server (Ubuntu/Linux)

1. **Install Node.js**
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

2. **Clone Repository**
```bash
git clone <your-repo> /var/www/modupay-strapi
cd /var/www/modupay-strapi
```

3. **Install Dependencies**
```bash
npm install --production
```

4. **Create .env File**
```bash
cp .env.example .env
# Edit .env with production values
nano .env
```

5. **Build Application**
```bash
npm run build
```

6. **Setup Process Manager (PM2)**
```bash
sudo npm install -g pm2
pm2 start npm --name "modupay-strapi" -- start
pm2 startup
pm2 save
```

7. **Setup Nginx Reverse Proxy**
```nginx
server {
    listen 80;
    server_name cms.modupay.com;

    location / {
        proxy_pass http://localhost:1337;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

#### Option 2: Docker

1. **Create Dockerfile**
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .

RUN npm run build

EXPOSE 1337

CMD ["npm", "start"]
```

2. **Build Image**
```bash
docker build -t modupay-strapi:latest .
```

3. **Run Container**
```bash
docker run -p 1337:1337 \
  -e DATABASE_FILENAME=/data/data.db \
  -v strapi-data:/data \
  modupay-strapi:latest
```

#### Option 3: Heroku

1. **Create Procfile**
```
web: npm run start
```

2. **Deploy**
```bash
heroku login
heroku create modupay-strapi
git push heroku main
```

#### Option 4: Railway/Render

Both platforms support Node.js applications. Follow their documentation for deployment.

### Database Backup

1. **Backup SQLite Database**
```bash
cp .tmp/data.db .tmp/data.db.backup.$(date +%Y%m%d)
```

2. **Automated Backups (Cron)**
```bash
# Add to crontab
0 2 * * * cp /var/www/modupay-strapi/.tmp/data.db /backups/data.db.$(date +\%Y\%m\%d)
```

### SSL/HTTPS

1. **Using Let's Encrypt with Certbot**
```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot certonly --nginx -d cms.modupay.com
```

2. **Update Nginx Configuration**
```nginx
server {
    listen 443 ssl;
    server_name cms.modupay.com;

    ssl_certificate /etc/letsencrypt/live/cms.modupay.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/cms.modupay.com/privkey.pem;

    location / {
        proxy_pass http://localhost:1337;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## Troubleshooting

### Port Already in Use

**Error**: `EADDRINUSE: address already in use :::1337`

**Solution**:
```bash
# Find process using port 1337
lsof -i :1337

# Kill process
kill -9 <PID>

# Or change port in .env
PORT=3000
```

### Database Locked

**Error**: `database is locked`

**Solution**:
```bash
# Reset database
rm -rf .tmp/

# Restart Strapi
npm run develop
```

### Admin Panel Blank

**Solution**:
1. Clear browser cache (Ctrl+Shift+Delete)
2. Try incognito/private browsing
3. Check browser console (F12) for errors
4. Restart Strapi

### Can't Upload Images

**Error**: `File upload failed`

**Solutions**:
- Check file size (max 10MB)
- Ensure file format is supported (JPG, PNG, SVG, WebP, GIF)
- Check disk space
- Verify file permissions

### API Token Not Working

**Error**: `401 Unauthorized`

**Solutions**:
- Verify token hasn't expired
- Check token permissions in Settings → API Tokens
- Ensure correct Authorization header format: `Bearer TOKEN`
- Regenerate token if needed

### Memory Issues

**Error**: `JavaScript heap out of memory`

**Solution**:
```bash
# Increase Node.js memory limit
NODE_OPTIONS=--max-old-space-size=2048 npm run develop
```

### Database Migration Issues

**Error**: Database schema mismatch

**Solution**:
```bash
# Reset and reinitialize
rm -rf .tmp/
npm run develop
```

---

## Performance Optimization

### Caching

1. **Enable HTTP Caching**
   - Settings → Caching
   - Set appropriate cache headers

2. **Content Delivery Network (CDN)**
   - Use CDN for media files
   - Configure in Settings → Media Library

### Database Optimization

1. **Index Frequently Queried Fields**
   - Configure in database settings

2. **Regular Backups**
   - Automate with cron jobs
   - Store in secure location

### API Rate Limiting

Configure in `src/config/server.js`:
```javascript
rateLimit: {
  enabled: true,
  max: 100,
  windowMs: 60000,
}
```

---

## Security Checklist

- [ ] Change all default secrets in `.env`
- [ ] Enable HTTPS/SSL
- [ ] Set strong admin password
- [ ] Rotate API tokens regularly
- [ ] Backup database regularly
- [ ] Monitor access logs
- [ ] Keep dependencies updated
- [ ] Use environment variables for sensitive data
- [ ] Implement rate limiting
- [ ] Enable CORS only for trusted domains

---

## Monitoring & Maintenance

### Check Logs

```bash
# View recent logs
tail -f .tmp/logs.txt

# View error logs
tail -f .tmp/error.log
```

### Update Dependencies

```bash
# Check for updates
npm outdated

# Update packages
npm update

# Update Strapi
npm install @strapi/strapi@latest
```

### Database Maintenance

```bash
# Optimize database
sqlite3 .tmp/data.db "VACUUM;"

# Check database integrity
sqlite3 .tmp/data.db "PRAGMA integrity_check;"
```

---

## Support & Resources

- **Strapi Documentation**: https://docs.strapi.io/
- **Strapi Community**: https://strapi.io/community
- **API Documentation**: See `API_DOCUMENTATION.md`
- **Quick Start**: See `QUICKSTART.md`

---

**Last Updated**: February 2024
**Version**: 1.0.0
