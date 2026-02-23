# ModuPay API Endpoints Documentation

This document provides a comprehensive list of all API endpoints available for the ModuPay project at [https://modupay.coderash.online](https://modupay.coderash.online).

## Base URL
The base URL for all API requests is:
`https://modupay.coderash.online/api`

---

## 1. Page Endpoints (Single Types)
These endpoints return the content for specific pages. Since they are Single Types, they return a single data object.

### Standard Query for Pages
To fetch all content including images and components in Strapi 5, we use explicit population for the Dynamic Zone (`content`) and SEO. 

**Base Populate Query Part:**
`?populate[seo][populate]=*&populate[content][on][shared.hero][populate]=*&populate[content][on][sections.grid][populate][items][populate]=*&populate[content][on][sections.timeline][populate][items][populate]=*&populate[content][on][shared.footer-cta][populate]=*&populate[content][on][sections.partner-logos][populate]=*`

| Page Name | Endpoint URL |
| :--- | :--- |
| **Home Page** | [Click here to view](https://modupay.coderash.online/api/home-page?populate[seo][populate]=*&populate[content][on][shared.hero][populate]=*&populate[content][on][sections.grid][populate][items][populate]=*&populate[content][on][sections.timeline][populate][items][populate]=*&populate[content][on][shared.footer-cta][populate]=*&populate[content][on][sections.partner-logos][populate]=*) |
| **About Page** | [Click here to view](https://modupay.coderash.online/api/about-page?populate[seo][populate]=*&populate[content][on][shared.hero][populate]=*&populate[content][on][sections.grid][populate][items][populate]=*&populate[content][on][sections.timeline][populate][items][populate]=*&populate[content][on][shared.footer-cta][populate]=*&populate[content][on][sections.partner-logos][populate]=*) |
| **Product Page** | [Click here to view](https://modupay.coderash.online/api/product-page?populate[seo][populate]=*&populate[content][on][shared.hero][populate]=*&populate[content][on][sections.grid][populate][items][populate]=*&populate[content][on][sections.timeline][populate][items][populate]=*&populate[content][on][shared.footer-cta][populate]=*&populate[content][on][sections.partner-logos][populate]=*) |
| **Solutions Page** | [Click here to view](https://modupay.coderash.online/api/solutions-page?populate[seo][populate]=*&populate[content][on][shared.hero][populate]=*&populate[content][on][sections.grid][populate][items][populate]=*&populate[content][on][sections.timeline][populate][items][populate]=*&populate[content][on][shared.footer-cta][populate]=*&populate[content][on][sections.partner-logos][populate]=*) |
| **Cards Page** | [Click here to view](https://modupay.coderash.online/api/cards-page?populate[seo][populate]=*&populate[content][on][shared.hero][populate]=*&populate[content][on][sections.grid][populate][items][populate]=*&populate[content][on][sections.timeline][populate][items][populate]=*&populate[content][on][shared.footer-cta][populate]=*&populate[content][on][sections.partner-logos][populate]=*) |
| **Mobile App Page** | [Click here to view](https://modupay.coderash.online/api/mobile-app-page?populate[seo][populate]=*&populate[content][on][shared.hero][populate]=*&populate[content][on][sections.grid][populate][items][populate]=*&populate[content][on][sections.timeline][populate][items][populate]=*&populate[content][on][shared.footer-cta][populate]=*&populate[content][on][sections.partner-logos][populate]=*) |
| **Data Analytics Page** | [Click here to view](https://modupay.coderash.online/api/data-analytics-page?populate[seo][populate]=*&populate[content][on][shared.hero][populate]=*&populate[content][on][sections.grid][populate][items][populate]=*&populate[content][on][sections.timeline][populate][items][populate]=*&populate[content][on][shared.footer-cta][populate]=*&populate[content][on][sections.partner-logos][populate]=*) |
| **Careers Page** | [Click here to view](https://modupay.coderash.online/api/careers-page?populate[seo][populate]=*&populate[content][on][shared.hero][populate]=*&populate[content][on][sections.grid][populate][items][populate]=*&populate[content][on][sections.timeline][populate][items][populate]=*&populate[content][on][shared.footer-cta][populate]=*&populate[content][on][sections.partner-logos][populate]=*) |
| **Leadership Page** | [Click here to view](https://modupay.coderash.online/api/leadership-page?populate[seo][populate]=*&populate[content][on][shared.hero][populate]=*&populate[content][on][sections.grid][populate][items][populate]=*&populate[content][on][sections.timeline][populate][items][populate]=*&populate[content][on][shared.footer-cta][populate]=*&populate[content][on][sections.partner-logos][populate]=*) |
| **News Listing Page** | [Click here to view](https://modupay.coderash.online/api/news-page?populate[seo][populate]=*&populate[content][on][shared.hero][populate]=*&populate[content][on][sections.grid][populate][items][populate]=*&populate[content][on][sections.timeline][populate][items][populate]=*&populate[content][on][shared.footer-cta][populate]=*&populate[content][on][sections.partner-logos][populate]=*) |
| **Global Settings** | [Click here to view](https://modupay.coderash.online/api/global-setting?populate[logo]=*&populate[favicon]=*&populate[footerLinks][populate]=*&populate[socialLinks][populate]=*) |

---

## Multi-Language Support (i18n)
All content can be fetched in either English (**en**) or Arabic (**ar**).

- **Default (English):** No parameter needed.
- **Arabic:** Add `&locale=ar` to any endpoint URL.
- **Example:** `https://modupay.coderash.online/api/home-page?locale=ar&populate[seo][populate]=*`

## Advanced SEO & Tracking
We have implemented advanced fields for SEO and marketing automation.

### SEO Component Fields
Every page has an `seo` component with:
- `metaTitle`: Page title.
- `metaDescription`: Page description.
- `keywords`: Meta keywords.
- `metaImage`: Social sharing image.
- **`structuredData`**: JSON-LD schema (e.g., Organization, NewsArticle).
- **`canonicalURL`**: Preferred version of the page.
- **`allowIndexing`**: Boolean to control search engine visibility.

### Global Tracking & Search
Manage global scripts and bot behavior:
- **`googleAnalyticsID`**: Google Tag Manager / GA4 ID.
- **`facebookPixelID`**: Meta Pixel ID.
- **`headerScripts`**: Custom scripts to be placed in `<head>`.
- **`footerScripts`**: Custom scripts to be placed before `</body>`.
- **`robotsTxt`**: Custom robots.txt content.
    - **Robots Endpoint:** `https://modupay.coderash.online/robots.txt` (Public)

---

## 2. Resource Endpoints (Collection Types)
These endpoints return a list of items. You can use filtering, sorting, and pagination.

### a. News Articles
Used to fetch the list of news or a specific article by ID.
- **Get all articles:** [https://modupay.coderash.online/api/news-articles](https://modupay.coderash.online/api/news-articles)
- **Get single article:** `https://modupay.coderash.online/api/news-articles/:id`
- **Recommended populate:** `?populate=*`

### b. Jobs
Used to fetch available job listings.
- **Get all jobs:** [https://modupay.coderash.online/api/jobs](https://modupay.coderash.online/api/jobs)
- **Get single job:** `https://modupay.coderash.online/api/jobs/:id`

---

## Technical Notes

> [!TIP]
> **Authentication:** Most endpoints represent public content. If an endpoint returns 403 Forbidden, ensure "Public" permissions are enabled for the "find" and "findOne" actions in the Strapi Admin Panel (Settings > Roles > Public).

> [!IMPORTANT]
> **Populate Parameter:** By default, Strapi v4 does not include relations or media. Always append `?populate=*` to your requests to see images and component data. For nested components, you may need a deep population plugin or specific path population.

---

## Example Usage (JavaScript Fetch)

```javascript
// Fetch Home Page content with images
fetch('https://modupay.coderash.online/api/home-page?populate=*')
  .then(response => response.json())
  .then(data => console.log(data));

// Fetch all news articles
fetch('https://modupay.coderash.online/api/news-articles?populate=*')
  .then(response => response.json())
  .then(data => console.log(data));
```
