import type { Core } from '@strapi/strapi';

export default {
  register(/* { strapi }: { strapi: Core.Strapi } */) { },

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    console.log('🚀 Starting ModuPay CMS Bootstrap (Complete Seed with SEO Fix)...');

    const seedSingle = async (uid: any, data: any) => {
      try {
        const existing = await strapi.documents(uid).findFirst();
        if (!existing) {
          console.log(`🌱 Seeding ${uid}...`);
          await strapi.documents(uid).create({ data, status: 'published' });
        }
      } catch (err) {
        console.error(`Error seeding ${uid}:`, err);
      }
    };

    // 1. Home Page
    await seedSingle('api::home-page.home-page', {
      seo: { metaTitle: 'ModuPay - Home', metaDescription: 'Endless embedded experiences empowering Fintechs.' },
      content: [
        { __component: 'shared.hero', title: 'ONE PLATFORM: Endless embedded experiences', description: [{ type: 'paragraph', children: [{ type: 'text', text: 'Create customized experiences with Modupay.' }] }], cta: { text: 'Let\'s Talk', url: '/contact' } },
        { __component: 'sections.partner-logos', title: 'Leading Banks & Fintechs choose Modupay' }
      ]
    });

    // 2. About Page
    await seedSingle('api::about-page.about-page', {
      seo: { metaTitle: 'About ModuPay', metaDescription: 'Learn about our mission and history in payments.' },
      content: [
        { __component: 'shared.hero', title: 'The Future of Payments, Today.' },
        { __component: 'sections.grid', title: 'Our Values', items: [{ title: 'AGILITY' }, { title: 'INNOVATION' }] }
      ]
    });

    // 3. Product Page
    await seedSingle('api::product-page.product-page', {
      seo: { metaTitle: 'ModuPay Prism', metaDescription: 'Discover our wide range of digital payment solutions.' },
      content: [
        { __component: 'shared.hero', title: 'Elevate your business.', subtitle: 'Modupay Prism' }
      ]
    });

    // 4. Cards Page
    await seedSingle('api::cards-page.cards-page', {
      seo: { metaTitle: 'Card Issuing', metaDescription: 'Turnkey Card-as-a-Service solutions.' },
      content: [
        { __component: 'shared.hero', title: 'A Digital-First Card Experience' }
      ]
    });

    // 5. Mobile App Page
    await seedSingle('api::mobile-app-page.mobile-app-page', {
      seo: { metaTitle: 'White-Label Mobile App', metaDescription: 'Customizable mobile app for banks and fintechs.' },
      content: [
        { __component: 'shared.hero', title: 'Unlock new opportunities for growth' }
      ]
    });

    // 6. Data Analytics Page
    await seedSingle('api::data-analytics-page.data-analytics-page', {
      seo: { metaTitle: 'Data Analytics', metaDescription: 'Unlock deeper Transaction Insights.' },
      content: [
        { __component: 'shared.hero', title: 'Unlock deeper Transaction Insights' }
      ]
    });

    // 7. Solutions Page
    await seedSingle('api::solutions-page.solutions-page', {
      seo: { metaTitle: 'Payment Solutions', metaDescription: 'Seamless. Scalable. Secure. Payment Solutions.' },
      content: [
        { __component: 'shared.hero', title: 'Seamless. Scalable. Secure. Payment Solutions' }
      ]
    });

    // 8. Leadership Page
    await seedSingle('api::leadership-page.leadership-page', {
      seo: { metaTitle: 'Our Leadership', metaDescription: 'Meet the team behind ModuPay.' },
      content: [
        { __component: 'shared.hero', title: 'Company', subtitle: 'Our Executive Team' }
      ]
    });

    // 9. News Page
    await seedSingle('api::news-page.news-page', {
      seo: { metaTitle: 'News & Updates', metaDescription: 'Stay updated with the latest from ModuPay.' },
      content: [
        { __component: 'shared.hero', title: 'News' }
      ]
    });

    // 10. Careers Page
    await seedSingle('api::careers-page.careers-page', {
      seo: { metaTitle: 'Careers', metaDescription: 'Join our team and advance your career.' },
      content: [
        { __component: 'shared.hero', title: 'Ready to Advance Your Career' }
      ]
    });

    // 11. Global Setting
    await seedSingle('api::global-setting.global-setting', {
      siteName: 'ModuPay',
      footerLinks: [{ text: 'Home', url: '/' }]
    });

    console.log('✅ ModuPay CMS Seeded Successfully!');
  }
};
