# ModuPay Strapi CMS - API Documentation

## Overview

This document provides comprehensive API documentation for the ModuPay Strapi CMS. All endpoints return JSON responses and support standard HTTP methods (GET, POST, PUT, DELETE).

## Base URL

```
http://localhost:1337/api
```

## Authentication

### API Token

To access protected endpoints, include an API token in the Authorization header:

```bash
Authorization: Bearer YOUR_API_TOKEN
```

### Generate API Token

1. Log in to the admin panel (http://localhost:1337/admin)
2. Navigate to Settings → API Tokens
3. Click "Create new API token"
4. Configure permissions and copy the token

## Content Endpoints

### Home Page

#### Get Home Page Content
```
GET /api/home-pages?populate=*
```

**Response Example:**
```json
{
  "data": [
    {
      "id": 1,
      "documentId": "home-page-1",
      "meta_title": "ModuPay - One Platform, Endless Embedded Experiences",
      "meta_description": "Create customized payment experiences with ModuPay's end-to-end payments infrastructure...",
      "meta_keywords": "payments, card issuing, processing, fintech, APIs",
      "og_title": "ModuPay - One Platform",
      "og_description": "Endless embedded experiences empowering SME's",
      "og_image": "https://example.com/og-image.jpg",
      "canonical_url": "https://www.modupay.com",
      "createdAt": "2024-02-21T00:00:00.000Z",
      "updatedAt": "2024-02-21T00:00:00.000Z"
    }
  ],
  "meta": {
    "pagination": {
      "page": 1,
      "pageSize": 25,
      "pageCount": 1,
      "total": 1
    }
  }
}
```

### Hero Section

#### Get All Hero Sections
```
GET /api/hero-sections?populate=*
```

#### Get Single Hero Section
```
GET /api/hero-sections/1?populate=*
```

**Response Example:**
```json
{
  "data": {
    "id": 1,
    "documentId": "hero-1",
    "title": "ONE PLATFORM",
    "subtitle": "Endless embedded experiences empowering SME's",
    "description": "Create customized experiences with Modupay's end-to-end payments infrastructure...",
    "ctaButtonText": "Let's Talk",
    "ctaButtonLink": "/contact",
    "heroImage": {
      "id": 1,
      "documentId": "image-1",
      "name": "hero-image.jpg",
      "alternativeText": "Hero section image",
      "caption": null,
      "width": 1200,
      "height": 600,
      "formats": {
        "thumbnail": {
          "name": "thumbnail_hero-image.jpg",
          "hash": "thumbnail_abc123",
          "ext": ".jpg",
          "mime": "image/jpeg",
          "path": null,
          "width": 245,
          "height": 122,
          "size": 12.5,
          "url": "/uploads/thumbnail_abc123.jpg"
        }
      },
      "hash": "abc123",
      "ext": ".jpg",
      "mime": "image/jpeg",
      "size": 150.5,
      "url": "/uploads/abc123.jpg",
      "previewUrl": null,
      "provider": "local",
      "provider_metadata": null,
      "createdAt": "2024-02-21T00:00:00.000Z",
      "updatedAt": "2024-02-21T00:00:00.000Z"
    }
  },
  "meta": {}
}
```

### Logo Gallery

#### Get Logo Galleries
```
GET /api/logo-galleries?populate=*
```

**Response Example:**
```json
{
  "data": [
    {
      "id": 1,
      "documentId": "logo-gallery-1",
      "title": "Leading Banks & Fintechs choose Modupay",
      "logos": [
        {
          "id": 1,
          "name": "lucky-logo.png",
          "url": "/uploads/lucky-logo.png"
        },
        {
          "id": 2,
          "name": "telda-logo.png",
          "url": "/uploads/telda-logo.png"
        }
      ]
    }
  ]
}
```

### Product Cards

#### Get Product Cards
```
GET /api/product-cards?populate=*
```

**Response Example:**
```json
{
  "data": [
    {
      "id": 1,
      "documentId": "product-cards-1",
      "title": "Modupay's Product Suite",
      "subtitle": "FULLY INTEGRATED END-TO-END PAYMENTS PRODUCTS SUITE",
      "cards": [
        {
          "id": 1,
          "number": 1,
          "title": "Cards",
          "listItems": ["Card Production", "Card Personalization"],
          "link": "/products/cards",
          "icon": {
            "id": 1,
            "url": "/uploads/cards-icon.svg"
          }
        },
        {
          "id": 2,
          "number": 2,
          "title": "Processing",
          "listItems": ["Issuing", "Acquiring"],
          "link": "/products/processing",
          "icon": {
            "id": 2,
            "url": "/uploads/processing-icon.svg"
          }
        }
      ]
    }
  ]
}
```

### Build Section

#### Get Build Section
```
GET /api/build-sections?populate=*
```

**Response Example:**
```json
{
  "data": [
    {
      "id": 1,
      "documentId": "build-section-1",
      "title": "It's Time To Build",
      "description": "Start, build & empower your business through comprehensive payment solutions.",
      "ctaLink": "/developers",
      "featureCards": [
        {
          "id": 1,
          "title": "150+ APIS"
        },
        {
          "id": 2,
          "title": "TOKENIZATION"
        }
      ]
    }
  ]
}
```

### Statistics Section

#### Get Statistics
```
GET /api/stats-cards?populate=*
```

**Response Example:**
```json
{
  "data": [
    {
      "id": 1,
      "documentId": "stats-1",
      "title": "Modupay in Numbers",
      "cards": [
        {
          "id": 1,
          "title": "10",
          "subtitle": "m+ Cards Hosted"
        },
        {
          "id": 2,
          "title": "40",
          "subtitle": "+ Countries"
        }
      ]
    }
  ]
}
```

### Case Studies / Trust Section

#### Get Case Studies
```
GET /api/case-studies?populate=*
```

**Response Example:**
```json
{
  "data": [
    {
      "id": 1,
      "documentId": "case-study-1",
      "title": "Launch and scale embedded",
      "subtitle": "Payments and financial services",
      "cards": [
        {
          "id": 1,
          "title": "End-to-end Payments Ecosystem",
          "description": "Modupay's market experience has been built on over 3 decades of trust...",
          "image": {
            "id": 1,
            "url": "/uploads/ecosystem-image.jpg"
          }
        }
      ]
    }
  ]
}
```

### Global Footprint

#### Get Global Footprint
```
GET /api/global-footprints?populate=*
```

**Response Example:**
```json
{
  "data": [
    {
      "id": 1,
      "documentId": "footprint-1",
      "title": "Global Footprint",
      "description": "With offices in 5+ countries, a growing team of 600+...",
      "images": [
        {
          "id": 1,
          "url": "/uploads/office-1.jpg"
        }
      ]
    }
  ]
}
```

### Contact Form

#### Get Contact Form
```
GET /api/contact-forms?populate=*
```

**Response Example:**
```json
{
  "data": [
    {
      "id": 1,
      "documentId": "contact-1",
      "title": "Start expanding your financial frontier",
      "description": "Get in touch to discover limitless payment possibilities with Modupay",
      "inputPlaceholder": "Enter email address",
      "buttonText": "Let's Talk"
    }
  ]
}
```

## Query Parameters

### Populate Relations
Include related data in responses:
```
GET /api/hero-sections?populate=*
GET /api/hero-sections?populate=heroImage
```

### Pagination
```
GET /api/hero-sections?pagination[page]=1&pagination[pageSize]=10
```

### Sorting
```
GET /api/hero-sections?sort=title:asc
GET /api/hero-sections?sort=createdAt:desc
```

### Filtering
```
GET /api/hero-sections?filters[title][$eq]=ONE%20PLATFORM
GET /api/hero-sections?filters[title][$contains]=platform
```

## Creating Content

### Create Hero Section
```
POST /api/hero-sections
Content-Type: application/json
Authorization: Bearer YOUR_API_TOKEN

{
  "data": {
    "title": "ONE PLATFORM",
    "subtitle": "Endless embedded experiences empowering SME's",
    "description": "Create customized experiences...",
    "ctaButtonText": "Let's Talk",
    "ctaButtonLink": "/contact"
  }
}
```

### Create Product Card
```
POST /api/product-cards
Content-Type: application/json
Authorization: Bearer YOUR_API_TOKEN

{
  "data": {
    "title": "Modupay's Product Suite",
    "subtitle": "FULLY INTEGRATED END-TO-END PAYMENTS PRODUCTS SUITE",
    "cards": [
      {
        "number": 1,
        "title": "Cards",
        "listItems": ["Card Production", "Card Personalization"],
        "link": "/products/cards"
      }
    ]
  }
}
```

## Updating Content

### Update Hero Section
```
PUT /api/hero-sections/1
Content-Type: application/json
Authorization: Bearer YOUR_API_TOKEN

{
  "data": {
    "title": "NEW TITLE",
    "subtitle": "Updated subtitle"
  }
}
```

## Deleting Content

### Delete Hero Section
```
DELETE /api/hero-sections/1
Authorization: Bearer YOUR_API_TOKEN
```

## Media Upload

### Upload Image
```
POST /api/upload
Content-Type: multipart/form-data
Authorization: Bearer YOUR_API_TOKEN

files: <binary image data>
ref: api::hero-section.hero-section
refId: 1
field: heroImage
```

## Error Responses

### 400 Bad Request
```json
{
  "data": null,
  "error": {
    "status": 400,
    "name": "ValidationError",
    "message": "Validation failed",
    "details": {
      "errors": [
        {
          "path": ["title"],
          "message": "Title is required",
          "name": "ValidationError"
        }
      ]
    }
  }
}
```

### 401 Unauthorized
```json
{
  "data": null,
  "error": {
    "status": 401,
    "name": "UnauthorizedError",
    "message": "Invalid token"
  }
}
```

### 404 Not Found
```json
{
  "data": null,
  "error": {
    "status": 404,
    "name": "NotFoundError",
    "message": "Resource not found"
  }
}
```

## Rate Limiting

API requests are rate-limited to prevent abuse. Default limits:
- 100 requests per minute for authenticated requests
- 10 requests per minute for unauthenticated requests

## CORS Configuration

The API supports CORS requests. Configure allowed origins in the admin panel:
Settings → CORS

## Webhooks

Set up webhooks to receive notifications when content changes:
1. Go to Settings → Webhooks
2. Create a new webhook
3. Configure the URL and events to listen for

## Best Practices

1. **Use Pagination**: Always paginate large result sets
2. **Populate Selectively**: Only populate relations you need
3. **Cache Responses**: Cache API responses on the client side
4. **Error Handling**: Implement proper error handling for failed requests
5. **API Tokens**: Keep API tokens secure and rotate them regularly
6. **Rate Limiting**: Respect rate limits and implement backoff strategies

## Example Frontend Integration

### JavaScript/Fetch
```javascript
const API_URL = 'http://localhost:1337/api';
const API_TOKEN = 'YOUR_API_TOKEN';

async function getHomePage() {
  const response = await fetch(`${API_URL}/home-pages?populate=*`, {
    headers: {
      'Authorization': `Bearer ${API_TOKEN}`
    }
  });
  
  if (!response.ok) {
    throw new Error('Failed to fetch home page');
  }
  
  return response.json();
}

// Usage
getHomePage().then(data => {
  console.log('Home page content:', data);
}).catch(error => {
  console.error('Error:', error);
});
```

### cURL
```bash
curl -X GET "http://localhost:1337/api/hero-sections?populate=*" \
  -H "Authorization: Bearer YOUR_API_TOKEN" \
  -H "Content-Type: application/json"
```

## Support

For more information, visit the Strapi documentation:
https://docs.strapi.io/developer-docs/latest/getting-started/introduction.html
