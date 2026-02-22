# ModuPay Strapi CMS - Project Structure

## Directory Layout

```
modupay-strapi/
│
├── src/
│   ├── config/
│   │   ├── admin.js              # Admin panel configuration
│   │   ├── database.js           # SQLite database configuration
│   │   └── server.js             # Server configuration (host, port)
│   │
│   └── index.js                  # Strapi entry point
│
├── scripts/
│   └── seed.js                   # Database seeder script
│
├── .tmp/                         # Temporary files (auto-created)
│   └── data.db                   # SQLite database (auto-created)
│
├── node_modules/                 # Dependencies (auto-created)
│
├── .env.example                  # Environment variables template
├── .gitignore                    # Git ignore rules
├── package.json                  # Project dependencies and scripts
├── package-lock.json             # Dependency lock file
│
├── README.md                     # Project overview and features
├── QUICKSTART.md                 # 5-minute quick start guide
├── SETUP_GUIDE.md                # Complete setup and deployment guide
├── API_DOCUMENTATION.md          # Comprehensive API reference
└── PROJECT_STRUCTURE.md          # This file
```

## Key Files Description

### Configuration Files

**src/config/database.js**
- SQLite database connection settings
- Database filename and location
- Connection pool configuration

**src/config/server.js**
- Server host and port settings
- Application keys configuration
- Webhook settings

**src/config/admin.js**
- Admin panel JWT secret
- API token salt
- Transfer token salt

### Scripts

**scripts/seed.js**
- Populates database with ModuPay content
- Creates superuser account
- Displays content structure and credentials
- Run with: `npm run seed`

### Documentation

**README.md**
- Project overview
- Features and capabilities
- Installation instructions
- Basic usage and API endpoints
- Troubleshooting guide

**QUICKSTART.md**
- 5-minute setup guide
- Admin panel overview
- Common content management tasks
- Quick reference for frequent operations

**SETUP_GUIDE.md**
- Comprehensive setup instructions
- Detailed configuration options
- Admin panel walkthrough
- Content management workflows
- API integration examples
- Deployment options and procedures
- Performance optimization
- Security checklist

**API_DOCUMENTATION.md**
- Complete API reference
- All available endpoints
- Request/response examples
- Query parameters and filtering
- Authentication and authorization
- Error handling
- Rate limiting
- Frontend integration examples

## Content Types

The CMS manages the following content types for the ModuPay home page:

### 1. Hero Sections
- Title, subtitle, description
- CTA button text and link
- Hero image

### 2. Logo Galleries
- Title
- Multiple logo images

### 3. Platform Overview
- Title, subtitle, description
- Feature image

### 4. Product Cards
- Title, subtitle
- Repeatable cards with:
  - Number, title, list items, link, icon

### 5. Build Sections
- Title, description
- CTA link
- Repeatable feature cards

### 6. Statistics
- Title
- Repeatable stat cards with title and subtitle

### 7. Case Studies
- Title, subtitle
- Repeatable cards with image, title, description

### 8. Global Footprint
- Title, description
- Multiple images

### 9. Contact Forms
- Title, description
- Input placeholder, button text

### 10. Home Page (Main)
- SEO metadata
- References to all sections

## SEO Fields

Available on the Home Page content type:

- **meta_title**: Page title for search engines (max 60 characters)
- **meta_description**: Page description for search engines (max 160 characters)
- **meta_keywords**: Comma-separated keywords for search engines
- **og_title**: Open Graph title for social sharing
- **og_description**: Open Graph description for social sharing
- **og_image**: Open Graph image for social sharing
- **canonical_url**: Preferred page URL for SEO

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Seeder (Optional)
```bash
npm run seed
```

This displays the content structure and superuser credentials.

### 3. Start Strapi
```bash
npm run develop
```

### 4. Access Admin Panel
Navigate to: http://localhost:1337/admin

### 5. Create Admin Account
Use your preferred credentials (or those provided by the seeder).

### 6. Start Managing Content
Use the admin panel to create and edit content.

## API Endpoints

### Base URL
```
http://localhost:1337/api
```

### Content Collections
- `GET /api/hero-sections`
- `GET /api/logo-galleries`
- `GET /api/platform-overviews`
- `GET /api/product-cards`
- `GET /api/build-sections`
- `GET /api/statistics`
- `GET /api/case-studies`
- `GET /api/global-footprints`
- `GET /api/contact-forms`
- `GET /api/home-pages`

### Query Parameters
All endpoints support:
- `?populate=*` - Include all relations
- `?pagination[page]=1&pagination[pageSize]=10` - Pagination
- `?sort=field:asc` - Sorting
- `?filters[field][$eq]=value` - Filtering

## Superuser Credentials

From the seeder script:

- **Email**: admin@modupay.com
- **Username**: admin
- **Password**: Admin@123456

**Important**: Change these credentials after first login!

## Database

### Type
SQLite (file-based, no server required)

### Location
`.tmp/data.db`

### Auto-Creation
Database is automatically created on first run.

### Backup
```bash
cp .tmp/data.db .tmp/data.db.backup
```

### Reset
```bash
rm .tmp/data.db
npm run develop
```

## Environment Variables

Create a `.env` file based on `.env.example`:

```env
# Database
DATABASE_FILENAME=.tmp/data.db

# Server
HOST=0.0.0.0
PORT=1337

# Security (Change in production!)
ADMIN_JWT_SECRET=your-secret-key
API_TOKEN_SALT=your-salt
TRANSFER_TOKEN_SALT=your-transfer-salt

# Application
APP_KEYS=key1,key2,key3
```

## Running Modes

### Development
```bash
npm run develop
```
- Hot reload enabled
- Detailed logging
- Admin UI with development tools

### Production
```bash
npm run build
npm run start
```
- Optimized build
- Minimal logging
- Ready for deployment

### Custom Port
Change `PORT` in `.env` file.

## Deployment

### Supported Platforms
- Traditional servers (Ubuntu, CentOS, etc.)
- Docker containers
- Heroku
- Railway
- Render
- Any Node.js hosting

See `SETUP_GUIDE.md` for detailed deployment instructions.

## Project Scripts

```json
{
  "develop": "strapi develop",      // Start dev server
  "start": "strapi start",          // Start production server
  "build": "strapi build",          // Build for production
  "strapi": "strapi",               // Strapi CLI
  "seed": "node scripts/seed.js"    // Run seeder
}
```

## Dependencies

### Core
- `@strapi/strapi@5.36.1` - Strapi CMS framework
- `@strapi/plugin-users-permissions@5.36.1` - User authentication
- `sqlite3@5.1.7` - SQLite database driver

### Development
- `dotenv@16.3.1` - Environment variable management

## File Sizes

- `package.json`: ~1 KB
- `src/config/`: ~2 KB
- `scripts/seed.js`: ~8 KB
- `README.md`: ~15 KB
- `API_DOCUMENTATION.md`: ~30 KB
- `SETUP_GUIDE.md`: ~40 KB
- `node_modules/`: ~500 MB (dependencies)

## Next Steps

1. **Read Documentation**
   - Start with `QUICKSTART.md` for quick setup
   - Read `README.md` for overview
   - Check `API_DOCUMENTATION.md` for API details

2. **Configure Environment**
   - Copy `.env.example` to `.env`
   - Update with your settings

3. **Start Development**
   - Run `npm run develop`
   - Access admin panel at http://localhost:1337/admin
   - Create admin account

4. **Manage Content**
   - Use admin panel to create content
   - Upload images and media
   - Configure SEO metadata

5. **Integrate with Frontend**
   - Generate API token
   - Use API endpoints in your frontend
   - Implement content fetching

6. **Deploy**
   - Follow deployment instructions in `SETUP_GUIDE.md`
   - Configure production environment
   - Set up backups and monitoring

## Support & Resources

- **Strapi Documentation**: https://docs.strapi.io/
- **Strapi Community**: https://strapi.io/community
- **API Documentation**: See `API_DOCUMENTATION.md`
- **Quick Start**: See `QUICKSTART.md`
- **Setup Guide**: See `SETUP_GUIDE.md`

## Version Information

- **Project Version**: 1.0.0
- **Strapi Version**: 5.36.1
- **Node.js Required**: v18+
- **npm Required**: v9+
- **Created**: February 2024

---

**Happy content management!** 🚀
