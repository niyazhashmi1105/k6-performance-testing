import http from 'k6/http';
import { check } from 'k6';
import { env } from '../config/environments.js';

const defaultHeaders = { 'Content-Type': 'application/json' };

function url(path) {
  return `${env.baseUrl}${path}`;
}

function params(name, headers = {}) {
  // `name` groups URLs with dynamic parts under one metric tag.
  return { headers: { ...defaultHeaders, ...headers }, tags: { name } };
}

// Checks status code and logs a short message on failure.
export function expectStatus(res, expected, name) {
  const ok = check(res, { [`${name} status is ${expected}`]: (r) => r.status === expected });
  if (!ok) {
    console.error(`${name} failed: status=${res.status} body=${String(res.body).slice(0, 200)}`);
  }
  return ok;
}

export const api = {
  get: (path, name = path, headers) => http.get(url(path), params(name, headers)),
  post: (path, body, name = path, headers) =>
    http.post(url(path), JSON.stringify(body), params(name, headers)),
  put: (path, body, name = path, headers) =>
    http.put(url(path), JSON.stringify(body), params(name, headers)),
  del: (path, name = path, headers) => http.del(url(path), null, params(name, headers)),
};
