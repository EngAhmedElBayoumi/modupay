module.exports = ({ env }) => ({
  auth: {
    secret: env('ADMIN_JWT_SECRET', 'test-secret-key-change-in-production'),
  },
  apiToken: {
    salt: env('API_TOKEN_SALT', 'test-salt-change-in-production'),
  },
  transfer: {
    token: {
      salt: env('TRANSFER_TOKEN_SALT', 'test-transfer-salt'),
    },
  },
});
