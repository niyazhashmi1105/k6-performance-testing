import { textSummary } from 'https://jslib.k6.io/k6-summary/0.1.0/index.js';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/2.4.0/dist/bundle.js';

// Writes console summary plus JSON and HTML reports into reports/.
export function buildSummary(testName) {
  return function handleSummary(data) {
    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    const base = `reports/${testName}-${stamp}`;
    return {
      stdout: textSummary(data, { indent: ' ', enableColors: true }),
      [`${base}.json`]: JSON.stringify(data, null, 2),
      [`${base}.html`]: htmlReport(data),
    };
  };
}
