export default {
    routes: [
        {
            method: 'GET',
            path: '/robots.txt',
            handler: 'api::global-setting.global-setting.robots',
            config: {
                auth: false,
            },
        },
    ],
};
