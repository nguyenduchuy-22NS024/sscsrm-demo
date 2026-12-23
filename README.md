# SSCSRM Platform Demo

This repository contains a small purchase order application for demonstrating dependency scanning, risk treatment, and risk acceptance in SSCSRM Platform.

To run the sample locally, use Node.js 22.22.2+, 24.15.0+ or 26+:

```sh
npm ci
npm start
```

Open http://127.0.0.1:4173 for the sample table. The same order data is available at `/api/orders` and as a CSV export at `/api/orders.csv`.

Use `npm run check` for the lint, formatting and HTTP checks. Use `npm run dev` to restart the server when the source changes, with human-readable logs.

Runtime packages support the web server and templates, HTTP middleware, environment configuration, logging and request IDs, data validation, ordering, date formatting and CSV export. Development packages support linting, formatting, watch mode and HTTP tests. Commit `package-lock.json` with manifest updates so scanners and `npm ci` use the same dependency graph.

## Historical revisions for scan rehearsal

| Revision | Locked lodash version | Role in the walkthrough |
| --- | --- | --- |
| `8261c46` | `4.17.20` | Baseline scan |
| `4b08fec` | `4.17.21` | Follow-up scan after the dependency update |
| `a70c9e2` | `4.18.1` | Optional scan to see whether either selected finding is still reported after the later update |

With the Grype database snapshot built on 2026-12-17, the baseline reported four findings. The follow-up scan stopped reporting `GHSA-35jh-r3h4-6jhm` and `GHSA-29mw-wpgm-hmr9`, while still reporting `GHSA-xxjr-mmjv-4gpg` and `GHSA-r5fr-rjxr-66jc`. The later update reported no findings in that run. Recheck these observations with the scanner and database used for the live demo.

## Walkthrough

Use a dedicated demo branch and a fresh project. The initial and follow-up scans must target the same Git reference. For a rehearsal with the purchase order source, keep the application code and the additional package versions the same across both commits. Update lodash and the corresponding lockfile entry in the treatment PR. Recheck the selected findings in the expanded dependency graph and save the commit SHA from each scan.

1. **Project Manager** — Scan the baseline. Open `GHSA-35jh-r3h4-6jhm` for treatment and `GHSA-xxjr-mmjv-4gpg` for the acceptance scenario. Complete and document the impact assessment for both. Assign a treatment plan for the first risk to the Developer.
2. **Developer** — Open the plan in My Work. Submit a pull request applying the dependency change represented by `4b08fec`. After merge, attach the actual PR URL and describe the version change in the plan before marking it Completed.
3. **Project Manager** — Scan the same branch again. Review the follow-up evidence for the treated risk, verify mitigation, and close it once the platform's conditions are met.
4. **Project Manager** — Confirm the second finding remains in the follow-up scan. Submit an acceptance request with the reason for deferral and a review date.
5. **Administrator** — Review and approve the request. Confirm that the risk shows Accepted and that the review date is recorded.

The historical revisions produced a three-component SBOM during rehearsal. Measure the component count again from a scan of the expanded repository before using it for the filtering, pagination, and comparison evaluation.
