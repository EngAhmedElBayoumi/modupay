# Modupay Strapi CMS Schema Guide

This document provides a high-level overview of the Strapi CMS structure for the Modupay website.

## 1. Single Types (Pages)
Each page on the website is represented as a **Single Type** in Strapi:
- `home-page`
- `product-page`
- `cards-page`
- `mobile-app-page`
- `data-analytics-page`
- `solutions-page`
- `about-page`
- `careers-page`
- `leadership-page`
- `news-page`

## 2. Collection Types (Dynamic Content)
Content that repeats or has multiple entries should be **Collection Types**:
- `news-articles`: For all news posts.
- `jobs`: For career openings.
- `partners`: For partner logos and info.
- `team-members`: For leadership and executive profiles.

## 3. Shared Components
To maintain consistency, use **Components** for recurring UI elements:

### `shared.link`
- **Text (String)**
- **URL (String)**
- **isExternal (Boolean)**

### `shared.hero`
- **Title (String)**
- **Subtitle (String)**
- **Description (Rich Text)**
- **CTA (Component: shared.link)**
- **BackgroundImage (Media)**
- **HeroImage (Media)**

### `shared.stat-item`
- **Value (String)**: e.g., "10m+"
- **Label (String)**: e.g., "Cards Hosted"

### `shared.feature-item`
- **Title (String)**
- **Description (Text)**
- **Icon (Media)**

### `shared.footer-cta`
- **Title (String)**
- **Description (Text)**
- **CTA (Component: shared.link)**

## 4. Global Settings (Single Type)
- `global-settings`:
  - **Site Name (String)**
  - **Logo (Media)**
  - **Favicon (Media)**
  - **Footer Links (Repeatable Component)**
  - **Social Media Links (Repeatable Component)**

## 5. Implementation Strategy
1. **Define Components first**: Create the shared UI elements.
2. **Create Collection Types**: Populate dynamic data like news and team members.
3. **Create Single Types**: Build the pages using the defined components and relations to collection types.
4. **API Access**: Use the Strapi REST or GraphQL API to fetch the structured data for the frontend.
