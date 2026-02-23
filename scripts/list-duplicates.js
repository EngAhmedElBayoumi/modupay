'use strict';

const { createStrapi, compileStrapi } = require('@strapi/strapi');

async function main() {
    const appContext = await compileStrapi();
    const app = await createStrapi(appContext).load();

    const models = [
        'api::home-page.home-page',
        'api::about-page.about-page',
        'api::product-page.product-page',
        'api::solutions-page.solutions-page',
        'api::cards-page.cards-page',
        'api::careers-page.careers-page',
        'api::data-analytics-page.data-analytics-page',
        'api::leadership-page.leadership-page',
        'api::news-page.news-page',
        'api::mobile-app-page.mobile-app-page',
        'api::global-setting.global-setting'
    ];

    try {
        for (const uid of models) {
            console.log(`\n🔍 Checking ${uid}...`);
            // Find ALL documents (no status filter to see everything)
            // In Strapi 5, we might need to use the database layer or multiple findMany
            const all = await strapi.documents(uid).findMany({
                status: 'draft'
            });
            const allPub = await strapi.documents(uid).findMany({
                status: 'published'
            });

            const uniqueDraftIds = [...new Set(all.map(e => e.documentId))];
            const uniquePubIds = [...new Set(allPub.map(e => e.documentId))];
            const allIds = [...new Set([...uniqueDraftIds, ...uniquePubIds])];

            console.log(`Found ${allIds.length} unique Document IDs: ${allIds.join(', ')}`);

            for (const docId of allIds) {
                const doc = await strapi.documents(uid).findOne({ documentId: docId, status: 'draft' }) ||
                    await strapi.documents(uid).findOne({ documentId: docId, status: 'published' });
                console.log(`  - DocID: ${docId} | Sections: ${doc?.content?.length || 0} | Locale: ${doc?.locale || 'N/A'}`);
            }
        }
    } catch (error) {
        console.error('❌ Listing failed:', error);
    } finally {
        await app.destroy();
        process.exit(0);
    }
}

main().catch((error) => {
    console.error(error);
    process.exit(1);
});
