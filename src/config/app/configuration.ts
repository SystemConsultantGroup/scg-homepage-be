export default () => ({
  app: {
    env: process.env.APP_ENV,
    port: parseInt(process.env.APP_PORT),
    domain: process.env.APP_DOMAIN,
  },
  database: {
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    name: process.env.DB_NAME,
  },
  sentry: {
    dsn: process.env.SENTRY_DSN,
  },
  contributions: {
    scgOrganizationId: Number(process.env.SCG_ORGANIZATION_ID),
  },
});
