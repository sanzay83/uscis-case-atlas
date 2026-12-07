# USCIS Case Atlas

An independent, static research dashboard. It is not affiliated with USCIS and does not give legal advice or predict individual approvals.

## Run or publish

Open `index.html` in a browser. No build, packages, backend, credentials, or receipt number needed. Run tests with `node test.cjs`. To host the site on GitHub Pages, use **Settings → Pages → Deploy from a branch → main → /(root)**.

## Data

- [USCIS Immigration and Citizenship Data](https://www.uscis.gov/tools/reports-and-studies/immigration-and-citizenship-data): monthly release files for selected forms, quarterly workbooks, and selected employment-based I-485 inventory snapshots. Import a normalized CSV with `month,form,category,received,approved,denied,pending`. Use YYYY-MM and integers without thousands separators; keep suppressed and unavailable values blank. There are no seeded counts and no data are uploaded. Do not combine overlapping groups or treat month-of-decision counts as month-of-filing cohorts.
- [USCIS historical processing times](https://egov.uscis.gov/processing-times/historic-pt): the app includes pinned FY 2025 national medians for five selected classifications. For a current, case-type-specific benchmark use [USCIS Processing Times](https://egov.uscis.gov/processing-times/check).
- [December 2026 Visa Bulletin](https://travel.state.gov/content/travel/en/legal/visa-law0/visa-bulletin/2027/visa-bulletin-for-december-2026.html): selected Final Action Date rows only. This is a historical snapshot, not a live eligibility check or filing instruction. Use the [USCIS monthly filing charts](https://www.uscis.gov/visabulletininfo) for the filing chart and the relevant bulletin for the actual category and chargeability.
- [USCIS Case Status API](https://developer.uscis.gov/api/case-status): a receipt-based status lookup with a production access process. It is not connected and is not an approvals data feed.

Approval share is approved divided by approved plus denied (among those two outcomes only). To estimate approval within 30 days for a pending case, a validated model would need filing-cohort data linking start dates and outcomes and accounting for pending cases and relevant visa restrictions. Aggregate counts and the historical medians do not support that estimate.
