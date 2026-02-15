# PageSpeed Insights Automation

This folder contains a standalone Python automation that crawls Zalaris sitemaps, checks URL status, and runs PageSpeed Insights (PSI) for mobile and desktop. Results are stored in-repo under `automation-scripts/results/`.

## Local setup

1. Ensure `PAGESPEED_API_KEY` is defined in `.env.local`.
2. Install dependencies:

```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r automation-scripts/requirements.txt
```

3. Run the crawler:

```bash
python automation-scripts/run_pagespeed.py
```

Optional flags:

- `--sitemaps https://zalaris.com/sitemap.xml https://zalaris.de/sitemap.xml`
- `--out-dir automation-scripts/results`
- `--max-urls-total 1500`
- `--max-urls-per-domain 1500`
- `--status-workers 20`
- `--psi-workers 4`
- `--force`
- `--dry-run`
- `--verbose`
- `--period 2026-01`

## GitHub Actions

Add the repository secret `PAGESPEED_API_KEY`. The workflow uses it as an environment variable and does **not** read `.env.local` in CI.

## Configuration (env vars)

- `PAGESPEED_API_KEY` (required)
- `SITEMAPS` (comma-separated override list)
- `OUT_DIR` (default `automation-scripts/results`)
- `MAX_URLS_TOTAL` (default `1500`)
- `MAX_URLS_PER_DOMAIN` (default `1500`)
- `MAX_SITEMAPS_PER_DOMAIN` (default `50`, or `0`/`unlimited` for no limit)
- `STATUS_WORKERS` (default `20`)
- `PSI_WORKERS` (default `4`)
- `REQUEST_TIMEOUT_SECONDS` (default `30`)
- `MAX_RETRIES` (default `5`)
- `PSI_DELAY_SECONDS` (default `1.0`)
- `PSI_DELAY_JITTER_SECONDS` (default `0.5`)
- `PSI_CATEGORIES` (comma-separated, default `performance,accessibility,best-practices,seo`)
- `PSI_STRATEGIES` (comma-separated, default `mobile,desktop`)
- `DENY_EXTENSIONS` (comma-separated)
- `SKIP_PATH_PREFIXES` (comma-separated, optional manual skips)
- `PROCESSING_PERIOD` (override period, e.g. `2026-01`)

## Output structure

```
automation-scripts/
  results/
    2026-01/
      manifest.json
      run-2026-01-08T03-15-00Z/
        summary.json
        zalaris.com/
          mobile/
            <slug-hash>.json
          desktop/
            <slug-hash>.json
```

Each result JSON contains:

- `testedUrl`
- `finalUrl`
- `domain`
- `strategy`
- `timestamp`
- `httpStatusChecked`
- `psiResponse` (raw PSI payload)

`summary.json` includes counts, skipped URLs with reasons, PSI failures, and top-level metrics (scores + LCP/CLS/INP).

## Troubleshooting

- **Quota or 429 responses**: increase `PSI_DELAY_SECONDS`, lower `PSI_WORKERS`, or reduce `MAX_URLS_TOTAL`.
- **Timeouts**: increase `REQUEST_TIMEOUT_SECONDS`.
- **Re-run all URLs**: use `--force` to bypass the manifest for the period.
