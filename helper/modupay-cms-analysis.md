# ModuPay CMS Content Analysis

## Website Structure Overview
Based on analysis of https://www.modupay.com/, the home page contains the following sections:

### Section 1: Hero Section
- **Title:** "ONE PLATFORM"
- **Subtitle:** "Endless embedded experiences empowering SME's"
- **Description:** "Create customized experiences with Modupay's end-to-end payments infrastructure including Card Issuing, Processing & Cloud-Native Digital Solutions through industry-leading APIs."
- **CTA Button:** "Let's Talk"
- **Image:** Hero image with person holding card

### Section 2: Social Proof / Logo Gallery
- **Title:** "Leading Banks & Fintechs choose Modupay"
- **Content:** Logo carousel (lucky, telda, Contact, KASH NOW, OPay, halan)

### Section 3: Platform Overview
- **Title:** "One Platform"
- **Subtitle:** "Endless solutions"
- **Description:** "Streamline payments and integrations with Modupay's modern API platform, making business growth swift and hassle-free."
- **Image:** Product image (payment terminal)

### Section 4: Product Suite
- **Title:** "Modupay's Product Suite"
- **Subtitle:** "FULLY INTEGRATED END-TO-END PAYMENTS PRODUCTS SUITE"
- **Cards (4 items):**
  1. Cards (Card Production, Card Personalization)
  2. Processing (Issuing, Acquiring)
  3. Digital (Portals & Apps, Transaction Services, Gateways)
  4. VAS (Security & Risk, Analytics)
- **Each card:** Number, title, list items, "learn more" link, icon

### Section 5: Build Section
- **Title:** "It's Time To Build"
- **Description:** "Start, build & empower your business through comprehensive payment solutions."
- **Feature Cards (7 items):**
  - 150+ APIS
  - TOKENIZATION
  - BIN SPONSORSHIP
  - Portals & Apps
  - Fraud & Risk Management
  - Data Insights
  - Card Controls

### Section 6: Statistics / Numbers Section
- **Title:** "Modupay in Numbers"
- **Stats Cards (4 items):**
  1. 10m+ Cards Hosted
  2. 40+ Countries
  3. 10b+ USD Volumes Processed
  4. 3+ Decades

### Section 7: Trust & Features Section
- **Title:** "Launch and scale embedded"
- **Subtitle:** "Payments and financial services"
- **Feature Cards (4 items):**
  1. End-to-end Payments Ecosystem
  2. Digital First
  3. Region-wide Connection
  4. Flexible, scalable & secure solutions

### Section 8: Global Footprint
- **Title:** "Global Footprint"
- **Description:** "With offices in 5+ countries, a growing team of 600+, offering global payment solutions."
- **Content:** Map/image, office locations

### Section 9: CTA Section
- **Title:** "Start expanding your financial frontier"
- **Description:** "Get in touch to discover limitless payment possibilities with Modupay"
- **Button:** "Let's Talk"

## SEO Metadata Fields Required
- `meta_title`: Page title for search engines
- `meta_description`: Page description for search engines
- `meta_keywords`: Comma-separated keywords
- `og_title`: Open Graph title for social sharing
- `og_description`: Open Graph description for social sharing
- `og_image`: Open Graph image URL
- `canonical_url`: Canonical URL for SEO

## CMS Schema Design
Each section will be a separate content type with:
- Common fields: title, subtitle, description
- Section-specific fields (images, cards, links)
- SEO metadata at the page level
