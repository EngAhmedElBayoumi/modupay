'use strict';

const fs = require('fs-extra');
const path = require('path');
const { createStrapi, compileStrapi } = require('@strapi/strapi');

async function main() {
    const appContext = await compileStrapi();
    const app = await createStrapi(appContext).load();

    app.log.level = 'info';

    try {
        const dataPath = path.join(__dirname, '..', 'data', 'modupay-data.json');
        if (!fs.existsSync(dataPath)) {
            throw new Error(`Data file not found at ${dataPath}`);
        }
        const data = await fs.readJson(dataPath);

        console.log('🌱 Starting ModuPay Seeder...');

        for (const [uid, content] of Object.entries(data)) {
            const apiUid = `api::${uid}.${uid}`;
            console.log(`📝 Seeding ${apiUid}...`);

            try {
                // In Strapi 5, we use the documents service
                const existingEntries = await strapi.documents(apiUid).findMany({
                    limit: 1,
                    status: 'draft' // Check both draft and published
                });

                // Try published if draft not found
                let existingDoc = existingEntries[0];
                if (!existingDoc) {
                    const pubEntries = await strapi.documents(apiUid).findMany({
                        limit: 1,
                        status: 'published'
                    });
                    existingDoc = pubEntries[0];
                }

                if (existingDoc) {
                    console.log(`Updating existing entry for ${apiUid} (DocID: ${existingDoc.documentId})`);
                    await strapi.documents(apiUid).update({
                        documentId: existingDoc.documentId,
                        data: content,
                        status: 'published' // Auto-publish for the user
                    });
                } else {
                    console.log(`Creating new entry for ${apiUid}`);
                    await strapi.documents(apiUid).create({
                        data: {
                            ...content,
                            publishedAt: new Date()
                        },
                        status: 'published'
                    });
                }

            } catch (err) {
                console.error(`❌ Failed to seed ${apiUid}:`, err.message);
            }
        }

        console.log('\n✅ Seeding process finished for 10 pages!');
    } catch (error) {
        console.error('❌ Seeding failed:', error);
    } finally {
        console.log('Stopping Strapi...');
        await app.destroy();
        process.exit(0);
    }
}

main().catch((error) => {
    console.error(error);
    process.exit(1);
});
