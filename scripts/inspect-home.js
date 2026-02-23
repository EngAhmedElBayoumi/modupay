'use strict';

const { createStrapi, compileStrapi } = require('@strapi/strapi');

async function main() {
    const appContext = await compileStrapi();
    const app = await createStrapi(appContext).load();

    try {
        console.log('--- Database Deep Inspection (api::home-page.home-page) ---');

        // Using lower level db service to see raw rows if possible, 
        // but documents service with all params first.
        const statuses = ['draft', 'published'];

        for (const status of statuses) {
            const entries = await strapi.documents('api::home-page.home-page').findMany({
                status,
                populate: ['content']
            });

            console.log(`\nStatus: ${status} (Found ${entries.length} entries)`);
            entries.forEach((e, i) => {
                console.log(`  [${i}] DocumentID: ${e.documentId} | ID: ${e.id} | Locale: ${e.locale} | Sections: ${e.content?.length || 0}`);
                if (e.content) {
                    e.content.forEach((s, j) => {
                        console.log(`    - Section ${j + 1}: ${s.__component}`);
                    });
                }
            });
        }

    } catch (error) {
        console.error('❌ Inspection failed:', error);
    } finally {
        await app.destroy();
        process.exit(0);
    }
}

main().catch((error) => {
    console.error(error);
    process.exit(1);
});
