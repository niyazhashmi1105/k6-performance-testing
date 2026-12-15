import { sleep } from 'k6';
import { api, expectStatus } from '../lib/http.js';
import { buildOptions } from '../config/profiles.js';
import { buildSummary } from '../lib/summary.js';

export const options = buildOptions();

export default function () {
  const res = api.get('/', 'homepage');
  expectStatus(res, 200, 'homepage');
  sleep(1); // think time
}

export const handleSummary = buildSummary('homepage');
