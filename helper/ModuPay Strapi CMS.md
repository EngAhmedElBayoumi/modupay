# ModuPay Strapi CMS

A complete Strapi CMS setup for managing ModuPay website content, including a home page with 10 sections and comprehensive SEO metadata.

## Project Structure

```
modupay-strapi/
├── src/
│   ├── api/                    # Content types and routes
│   ├── config/                 # Configuration files
│   ├── index.js               # Entry point
│   └── admin.js               # Admin configuration
├── scripts/
│   └── seed.js                # Data seeder script
├── .tmp/                      # SQLite database (auto-created)
├── package.json
└── README.md
```

## Features

- **SQLite Database**: Lightweight, file-based database
- **10 Home Page Sections**: Hero, logos, platform overview, product suite, build section, statistics, trust features, global footprint, and CTA
- **SEO Metadata**: meta_title, meta_description, meta_keywords, og_title, og_description, og_image, canonical_url
- **User Management**: Built-in user authentication and permissions
- **API Endpoints**: RESTful API for content delivery
- **Automated Seeder**: Pre-populated with ModuPay content

## Installation

```bash
cd modupay-strapi
npm install
```

## Running the CMS

### Development Mode
```bash
npm run develop
```

The Strapi admin panel will be available at: **http://localhost:1337/admin**

### Production Mode
```bash
npm run build
npm run start
```

## Creating Admin User

When you first run Strapi in development mode, you'll be prompted to create an admin user. Follow the on-screen instructions to set up your superuser account.

### Alternative: Programmatic Creation

Run the seeder script to create a superuser and populate the database:

```bash
npm run seed
```

This will:
1. Create a superuser account (email: admin@modupay.com, password: Admin@123456)
2. Populate the home page with realistic ModuPay content
3. Create all necessary content types

## Content Types

### HomePage
The main home page content type containing:
- **SEO Fields**: meta_title, meta_description, meta_keywords, og_title, og_description, og_image, canonical_url
- **Sections**: References to all 10 section content types

### Section 1: HeroSection
- title (String)
- subtitle (String)
- description (Text)
- ctaButtonText (String)
- ctaButtonLink (String)
- heroImage (Media)

### Section 2: LogoGallery
- title (String)
- logos (Media - Multiple)

### Section 3: ImageShowcase
- images (Media - Multiple)

### Section 4: FeatureSection
- title (String)
- subtitle (String)
- description (Text)
- featureImage (Media)

### Section 5: ProductCards
- title (String)
- subtitle (String)
- cards (Component - Repeatable)
  - number (Integer)
  - title (String)
  - listItems (JSON)
  - link (String)
  - icon (Media)

### Section 6: BuildSection
- title (String)
- description (Text)
- ctaLink (String)
- featureCards (Component - Repeatable)
  - title (String)

### Section 7: StatsCards
- title (String)
- cards (Component - Repeatable)
  - title (String)
  - subtitle (String)

### Section 8: CaseStudies
- title (String)
- subtitle (String)
- cards (Component - Repeatable)
  - image (Media)
  - title (String)
  - description (Text)

### Section 9: GlobalFootprint
- title (String)
- description (Text)
- images (Media - Multiple)

### Section 10: ContactForm
- title (String)
- description (Text)
- inputPlaceholder (String)
- buttonText (String)

## API Endpoints

### Get Home Page Content
```
GET /api/home-pages?populate=*
```

Returns the complete home page with all sections and SEO metadata.

### Get Specific Section
```
GET /api/hero-sections
GET /api/logo-galleries
GET /api/image-showcases
GET /api/feature-sections
GET /api/product-cards
GET /api/build-sections
GET /api/stats-cards
GET /api/case-studies
GET /api/global-footprints
GET /api/contact-forms
```

## SEO Implementation

Each page includes comprehensive SEO metadata:

```json
{
  "meta_title": "ModuPay - Endless Embedded Payments",
  "meta_description": "Create customized payment experiences with ModuPay's end-to-end payments infrastructure",
  "meta_keywords": "payments, card issuing, processing, fintech",
  "og_title": "ModuPay - One Platform",
  "og_description": "Endless embedded experiences empowering SME's",
  "og_image": "https://example.com/og-image.jpg",
  "canonical_url": "https://www.modupay.com"
}
```

## Database

The project uses SQLite for simplicity and portability. The database file is stored at `.tmp/data.db`.

### Backup Database
```bash
cp .tmp/data.db .tmp/data.db.backup
```

### Reset Database
```bash
rm .tmp/data.db
npm run develop
```

## Seeder Script

The seeder script (`scripts/seed.js`) populates the database with realistic ModuPay content:

```bash
npm run seed
```

### What the Seeder Does

1. **Creates Admin User**: Sets up a superuser account for CMS access
2. **Populates Sections**: Adds all 10 home page sections with content
3. **Sets SEO Data**: Configures meta tags and Open Graph data
4. **Creates Media References**: Links to placeholder images and assets

## Environment Variables

Create a `.env` file in the project root:

```env
DATABASE_FILENAME=.tmp/data.db
HOST=0.0.0.0
PORT=1337
ADMIN_JWT_SECRET=your-secret-key-here
API_TOKEN_SALT=your-salt-here
TRANSFER_TOKEN_SALT=your-transfer-salt
```

## Accessing the Admin Panel

1. Start the development server: `npm run develop`
2. Navigate to: http://localhost:1337/admin
3. Log in with your admin credentials
4. Manage content through the intuitive admin interface

## API Token Generation

To generate an API token for programmatic access:

1. Log in to the admin panel
2. Go to Settings → API Tokens
3. Create a new API token
4. Use the token in API requests:

```bash
curl -H "Authorization: Bearer YOUR_API_TOKEN" \
  http://localhost:1337/api/home-pages?populate=*
```

## Troubleshooting

### Port Already in Use
If port 1337 is already in use, change it in the `.env` file:
```env
PORT=3000
```

### Database Errors
If you encounter database errors, reset the database:
```bash
rm -rf .tmp/
npm run develop
```

### Admin Panel Not Loading
Clear your browser cache and try again. If the issue persists, check the console for errors.

## Next Steps

1. **Customize Content**: Edit sections in the admin panel
2. **Add Media**: Upload images for hero, logos, and other sections
3. **Configure API**: Set up API tokens for frontend integration
4. **Deploy**: Deploy to production using your preferred hosting

## Support

For Strapi documentation, visit: https://docs.strapi.io/
For ModuPay CMS support, refer to the project documentation.

## License

ISC
