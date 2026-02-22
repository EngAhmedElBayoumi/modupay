# ModuPay Strapi CMS - Quick Start Guide

## 5-Minute Setup

### Step 1: Install Dependencies
```bash
cd modupay-strapi
npm install
```

### Step 2: Run Seeder (Optional)
```bash
npm run seed
```

This displays the content structure and superuser credentials.

### Step 3: Start Strapi
```bash
npm run develop
```

The server will start on **http://localhost:1337**

### Step 4: Access Admin Panel
Open your browser and navigate to:
```
http://localhost:1337/admin
```

### Step 5: Create Admin Account
On first visit, you'll be prompted to create an admin account:
- **Email**: admin@modupay.com (recommended)
- **Password**: Create a strong password
- **First Name**: Admin
- **Last Name**: User

## Admin Panel Overview

### Dashboard
The main dashboard shows:
- Content overview
- Recent activity
- Quick access to content types

### Content Types
Navigate to the left sidebar to manage:
- **Hero Sections**: Main hero content
- **Logo Galleries**: Partner logos
- **Product Cards**: Product suite information
- **Build Sections**: Developer features
- **Statistics**: Numbers and metrics
- **Case Studies**: Trust and features
- **Global Footprint**: Office locations
- **Contact Forms**: Contact information

### Creating Content

#### Add Hero Section
1. Go to **Content Manager** → **Hero Sections**
2. Click **Create new entry**
3. Fill in:
   - Title: "ONE PLATFORM"
   - Subtitle: "Endless embedded experiences..."
   - Description: Full description text
   - CTA Button Text: "Let's Talk"
   - CTA Button Link: "/contact"
4. Upload hero image
5. Click **Save**

#### Add Product Cards
1. Go to **Content Manager** → **Product Cards**
2. Click **Create new entry**
3. Add title and subtitle
4. Click **Add component** to add cards
5. For each card, fill:
   - Number (1-4)
   - Title (Cards, Processing, Digital, VAS)
   - List Items (features)
   - Link (product page URL)
   - Icon (upload SVG)
6. Click **Save**

#### Add Statistics
1. Go to **Content Manager** → **Statistics**
2. Click **Create new entry**
3. Add title: "Modupay in Numbers"
4. Click **Add component** for each stat:
   - Title: "10" (number)
   - Subtitle: "m+ Cards Hosted"
5. Click **Save**

## Managing Media

### Upload Images
1. Go to **Media Library**
2. Click **Add new assets**
3. Drag and drop images or click to browse
4. Images are automatically optimized

### Link Images to Content
1. When editing content, click **Select** next to an image field
2. Choose from uploaded media or upload new
3. Images are automatically linked

## SEO Configuration

### Set Meta Tags
1. Go to **Content Manager** → **Home Page**
2. Scroll to SEO section
3. Fill in:
   - **Meta Title**: Page title for search engines
   - **Meta Description**: Brief page description
   - **Meta Keywords**: Comma-separated keywords
   - **OG Title**: Social media title
   - **OG Description**: Social media description
   - **OG Image**: Social media preview image
   - **Canonical URL**: Preferred page URL

### Example SEO Data
```
Meta Title: ModuPay - One Platform, Endless Embedded Experiences
Meta Description: Create customized payment experiences with ModuPay's end-to-end payments infrastructure
Meta Keywords: payments, card issuing, processing, fintech, APIs
OG Title: ModuPay - One Platform
OG Description: Endless embedded experiences empowering SME's
OG Image: https://www.modupay.com/og-image.jpg
Canonical URL: https://www.modupay.com
```

## API Token Generation

### Create API Token
1. Go to **Settings** → **API Tokens**
2. Click **Create new API token**
3. Set name: "Frontend Access"
4. Select permissions:
   - Read: Check all content types
   - Create: Check if needed
   - Update: Check if needed
   - Delete: Check if needed
5. Click **Save**
6. Copy the token (shown only once)

### Use API Token
Include token in API requests:
```bash
curl -H "Authorization: Bearer YOUR_API_TOKEN" \
  http://localhost:1337/api/hero-sections?populate=*
```

## Content Structure

### Home Page Sections

| Section | Purpose | Fields |
|---------|---------|--------|
| Hero | Main banner | Title, subtitle, description, image, CTA |
| Logo Gallery | Partner logos | Title, multiple logo images |
| Platform Overview | Product intro | Title, subtitle, description, image |
| Product Cards | Product suite | Title, 4 cards with details |
| Build Section | Developer features | Title, description, 7 feature cards |
| Statistics | Key metrics | Title, 4 stat cards |
| Case Studies | Trust features | Title, subtitle, 4 feature cards |
| Global Footprint | Office locations | Title, description, multiple images |
| Contact Form | CTA form | Title, description, input placeholder, button text |

## Common Tasks

### Change Hero Title
1. Go to **Content Manager** → **Hero Sections**
2. Click the hero section entry
3. Edit the **Title** field
4. Click **Save**

### Add New Product Card
1. Go to **Content Manager** → **Product Cards**
2. Click the product cards entry
3. Scroll to **Cards** section
4. Click **Add another entry to the repeatable component**
5. Fill in card details
6. Click **Save**

### Update Statistics
1. Go to **Content Manager** → **Statistics**
2. Click the statistics entry
3. Edit existing cards or add new ones
4. Click **Save**

### Upload Logo
1. Go to **Content Manager** → **Logo Galleries**
2. Click the logo gallery entry
3. Click **Select** next to **Logos**
4. Click **Add new assets**
5. Upload logo image
6. Click **Save**

## Troubleshooting

### Admin Panel Won't Load
- Clear browser cache (Ctrl+Shift+Delete)
- Try incognito/private browsing
- Check console for errors (F12)

### Can't Upload Images
- Check file size (max 10MB)
- Ensure file format is supported (JPG, PNG, SVG, WebP)
- Check disk space

### API Token Not Working
- Verify token hasn't expired
- Check token permissions
- Ensure Authorization header format: `Bearer TOKEN`

### Database Issues
- Reset database: `rm -rf .tmp/`
- Restart Strapi: `npm run develop`

## Next Steps

1. **Customize Content**: Edit all sections with ModuPay content
2. **Upload Images**: Add hero, logo, and product images
3. **Configure SEO**: Set meta tags for search engines
4. **Generate API Token**: Create token for frontend
5. **Test API**: Use API documentation to test endpoints
6. **Deploy**: Deploy to production server

## Useful Links

- **Admin Panel**: http://localhost:1337/admin
- **API Docs**: See `API_DOCUMENTATION.md`
- **Strapi Docs**: https://docs.strapi.io/
- **ModuPay Website**: https://www.modupay.com

## Support

For issues or questions:
1. Check the README.md for detailed information
2. Review API_DOCUMENTATION.md for API usage
3. Visit Strapi documentation: https://docs.strapi.io/

---

**Happy content management!** 🚀
