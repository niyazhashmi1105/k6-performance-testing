// Reusable load profiles. Select with: k6 run -e PROFILE=load tests/...
const profiles = {
  smoke: {
    vus: 1,
    duration: '30s',
  },
  load: {
    stages: [
      { duration: '1m', target: 10 },
      { duration: '3m', target: 10 },
      { duration: '1m', target: 0 },
    ],
  },
  stress: {
    stages: [
      { duration: '2m', target: 20 },
      { duration: '3m', target: 50 },
      { duration: '2m', target: 0 },
    ],
  },
  spike: {
    stages: [
      { duration: '10s', target: 5 },
      { duration: '10s', target: 100 },
      { duration: '30s', target: 100 },
      { duration: '10s', target: 0 },
    ],
  },
};

// Default pass/fail criteria. Tests can override or extend.
export const defaultThresholds = {
  http_req_failed: ['rate<0.01'],   // under 1% errors
  http_req_duration: ['p(95)<500'], // 95% of requests under 500 ms
  checks: ['rate>0.99'],
};

export function buildOptions(extraThresholds = {}) {
  const name = __ENV.PROFILE || 'smoke';
  const profile = profiles[name];
  if (!profile) {
    throw new Error(`Unknown PROFILE "${name}". Valid: ${Object.keys(profiles).join(', ')}`);
  }
  return {
    ...profile,
    thresholds: { ...defaultThresholds, ...extraThresholds },
    tags: { profile: name },
  };
}
