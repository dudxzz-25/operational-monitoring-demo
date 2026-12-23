![OpsMonitor — portfolio cover](docs/cover.jpg)

# OpsMonitor — operational intelligence and data quality

**[Open the interactive live demo](https://dudxzz-25.github.io/operational-monitoring-demo/)** · [View screenshots](#screenshots) · No installation required


A portfolio demonstration for monitoring ingestion volume, daily source coverage, exceptions and operational trends across fictional business domains. HTML/CSS/JavaScript dashboard and a dependency-free Python/SQLite ETL fixture generator.

**100% synthetic data.** This is an independently implemented demonstration. It does not contain actual business records, an employer's code, production system identifiers, network paths, credentials or real ERP queries.

## Quick start

Download or clone the repository and open `index.html` in a modern browser. The checked-in `demo-data.js` fixture enables an offline demo.

Rebuild the exact fixture locally using Python 3:

```bash
python generate_demo.py
python -m http.server 8000
```

Open http://localhost:8000. The generator creates a local `demo.sqlite` database (ignored by Git) and refreshes the synthetic fixture. No packages or network access are needed.

## What it demonstrates

- 240 reproducible daily snapshots: 30 days × 8 fictional data sources across four domains.
- Overview KPIs, daily ingestion, latest source health and domain breakdown.
- Date/domain/source filters, dependent source selector and comparable previous interval.
- Data-quality exception queue, search, audit criteria and filtered CSV exports.
- Explicit distinction between unavailable comparison data and zero volume.
- SQLite composite primary key, non-negative count constraints, reconciliation checks and idempotent upserts.

## Data flow

`generate_demo.py` (seeded fictional records) → validation → local SQLite → deterministic query → `demo-data.js` → `app.js` KPI aggregation and browser UI.

A snapshot is one fictional day/source pair. Received = accepted + rejected; acceptance rate = accepted ÷ received (undefined for zero received). An exception is a source-day with a reject rate greater than 5% or runtime greater than 120 seconds. All thresholds are fictional. There are no external feeds: the dashboard is a fixed demonstration of historical batch snapshots, not live monitoring.

## Repository layout

- `index.html`, `styles.css`, `app.js`: responsive analytical interface.
- `generate_demo.py`: fixture generator, SQLite schema, validation and export.
- `demo-data.js`: generated synthetic data only.
- `.gitignore`: prevents committing local databases and environment files.

## Validation

The generator checks uniqueness, reconciliation and non-negative quantities and confirms 240 snapshots. Run `node test.cjs` for deterministic fixture, reconciliation, filters, exception search, comparison coverage and empty-result assertions using a lightweight DOM test harness. Manual browser validation is recommended before production use.


## Screenshots

Captured from the running GitHub Pages application. All displayed data is generated for demonstration purposes.

### Operational intelligence overview

![OpsMonitor dashboard showing ingestion, acceptance, and source health](docs/screenshots/overview.jpg)

### Data quality and audit

![Exception queue and data quality review status](docs/screenshots/audit.jpg)

### Business domain comparison

![Business domain comparison with current and preceding equal-length interval](docs/screenshots/domains.jpg)

Browser validation: the initial 15-day window rendered 120 synthetic source snapshots; the audit queue displayed 31 exceptions. Domain comparison rendered current and prior periods. All figures are synthetic.
