# k6 Performance Testing Framework

Small, convention-based framework on top of [k6](https://k6.io).

## Layout

```
config/
  environments.js   base URLs per environment (ENV)
  profiles.js       load profiles + default thresholds (PROFILE)
lib/
  http.js           API client wrapper: base URL, headers, metric tags, status checks
  summary.js        console + JSON + HTML report per run
data/               test data (loaded with SharedArray)
tests/              one *.test.js file per scenario
reports/            generated reports (git-ignored)
run.sh              runner script
```

## Install k6

```
brew install k6
```

## Run

```
./run.sh homepage                 # smoke profile, demo env
./run.sh pizza-api load           # load profile
./run.sh pizza-api stress demo    # stress profile, demo env
```

Or call k6 directly:

```
k6 run -e PROFILE=spike -e ENV=demo tests/pizza-api.test.js
```

Profiles: `smoke`, `load`, `stress`, `spike`. Environments: `demo`, `local`.

## Add a test

1. Create `tests/<name>.test.js`.
2. Use `api.get/post/put/del` from `lib/http.js` and `expectStatus` for checks.
3. Export `options = buildOptions({...extra thresholds})`.
4. Export `handleSummary = buildSummary('<name>')`.
5. Run `./run.sh <name> <profile>`.

## Add an environment or profile

Add one entry to `config/environments.js` or `config/profiles.js`. No other changes needed.

## Pass/fail

Default thresholds (in `config/profiles.js`): error rate < 1%, p95 < 500 ms, checks > 99%.
k6 exits non-zero when a threshold fails, so CI pipelines fail automatically.
