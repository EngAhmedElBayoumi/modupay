# Strapi CMS Structure: News Page (news.php)

**Type:** Single Type
**Name:** `news-page`

## Sections & Content

### 1. Hero Section
- **Title (Text):** "News"
- **Featured News (Relation):** Link to top 3 `news-articles`.

### 2. Latest News (Collection Type Reference)
- **Title (Text):** "Latest News"
- **Articles (Relation):** Link to `news-articles` collection type.

### 3. News Article Collection Type (Collection Type)
- **Name:** `news-article`
- **Fields:**
  - **Title (Text):** Article headline.
  - **Date (Date):** Publication date.
  - **Summary (Rich Text):** Short description for the listing page.
  - **Content (Rich Text):** Full article content.
  - **Featured Image (Media):** Main image for the article.
  - **Category (Enumeration):** e.g., "Partnership", "Award", "Product Launch".

### 4. Footer CTA
- **Title (Text):** "Start expanding your financial frontier"
- **Description (Text):** "Get in touch to discover limitless payment possibilities with Modupay"
- **CTA Button (Component: Link):** "Let's Talk"
