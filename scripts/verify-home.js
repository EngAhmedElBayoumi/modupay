'use strict';

const { createStrapi, compileStrapi } = require('@strapi/strapi');

async function main() {
    const appContext = await compileStrapi();
    const app = await createStrapi(appContext).load();

    try {
        const homePage = await strapi.documents('api::home-page.home-page').findFirst({
            status: 'published',
            populate: ['content']
        });

        if (homePage) {
            console.log(`🏠 Home Page Found!`);
            console.log(`Document ID: ${homePage.documentId}`);
            console.log(`SEO Title: ${homePage.seo?.metaTitle || 'N/A'}`);
            console.log(`Number of sections in "content": ${homePage.content?.length || 0}`);

            if (homePage.content) {
                homePage.content.forEach((section, index) => {
                    console.log(`  [${index + 1}] Component: ${section.__component}`);
                });
            }
        } else {
            console.log('❌ Home Page not found.');
        }
    } catch (error) {
        console.error('❌ Verification failed:', error);
    } finally {
        await app.destroy();
        process.exit(0);
    }
}

main().catch((error) => {
    console.error(error);
    process.exit(1);
});
