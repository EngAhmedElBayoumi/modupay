import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::global-setting.global-setting' as any, ({ strapi }) => ({
    async robots(ctx) {
        const globalSetting = await strapi.documents('api::global-setting.global-setting' as any).findFirst();

        ctx.type = 'text/plain';
        ctx.body = globalSetting?.robotsTxt || 'User-agent: *\nAllow: /';
    },
}));
