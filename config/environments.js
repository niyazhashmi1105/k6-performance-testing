// Base URLs and settings per environment.
// Select with: k6 run -e ENV=staging tests/...
const environments = {
  local: {
    baseUrl: 'http://localhost:3333',
  },
  demo: {
    baseUrl: 'https://quickpizza.grafana.com',
  },
};

const envName = __ENV.ENV || 'demo';

if (!environments[envName]) {
  throw new Error(`Unknown ENV "${envName}". Valid: ${Object.keys(environments).join(', ')}`);
}

export const env = { name: envName, ...environments[envName] };
