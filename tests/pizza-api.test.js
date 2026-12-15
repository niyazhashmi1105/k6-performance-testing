import { sleep, check } from 'k6';
import { SharedArray } from 'k6/data';
import { api, expectStatus } from '../lib/http.js';
import { buildOptions } from '../config/profiles.js';
import { buildSummary } from '../lib/summary.js';

// Loaded once, shared read-only across all VUs.
const payloads = new SharedArray('pizza requests', () => JSON.parse(open('../data/pizza-requests.json')));

// Test-specific threshold on top of the defaults.
export const options = buildOptions({
  'http_req_duration{name:create pizza}': ['p(95)<800'],
});

// Demo token accepted by QuickPizza. Override with -e API_TOKEN=...
const authHeader = { Authorization: `token ${__ENV.API_TOKEN || 'abcdef0123456789'}` };

export default function () {
  const body = payloads[Math.floor(Math.random() * payloads.length)];
  const res = api.post('/api/pizza', body, 'create pizza', authHeader);

  if (expectStatus(res, 200, 'create pizza')) {
    check(res, { 'pizza has a name': (r) => !!r.json('pizza.name') });
  }
  sleep(1);
}

export const handleSummary = buildSummary('pizza-api');
