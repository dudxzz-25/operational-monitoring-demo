# Operational Monitoring — executive and operational intelligence

[Open interactive demo](https://dudxzz-25.github.io/operational-monitoring-demo/)

![Operational monitoring dashboard](docs/cover.jpg)

## Screenshots

### Order progress
![Order progress](docs/screenshots/orders.jpg)

### Data explorer
![Data explorer](docs/screenshots/explorer.jpg)

A public portfolio edition of the original Portuguese monitoring dashboard, retaining its dark navy interface, luminous cyan and gold outlines, retractable sidebar, executive KPI tiles, grouped operational sections and analytical views. All records and values are independently generated for demonstration.

## Features

- Executive overview with configurable sector visibility and screenshot/print mode.
- Cadastro e fiscal, Compras e recebimento, Comercial e expedição, Andamento de pedidos, Financeiro, Explorar dados and Auditoria e critérios pages.
- Snapshot and period selection, operational charts and historical comparisons.
- Interactive KPI drill-down, source explorer, field search, sorting, pagination, related records and CSV export.

## Architecture

`index.html` — original visual structure with neutral identification  
`ui-original.css` — original layout, responsive styles and palette  
`ui-original.js` — dashboard navigation, rendering and interactions  
`data-original.js` — local synthetic snapshots, records and browser-only endpoints  
`test.cjs` — synthetic data checks

Open `index.html` or start `python -m http.server 8000` and visit http://localhost:8000. No external dependencies or services are required.

## Data and limitations

The demonstration uses 60 fictional daily snapshots, generic identifiers and synthetic BRL values. No internal source data, production connection, ERP-specific query, credentials or operational validation is exposed. Metric counts and illustrative criteria are intended to demonstrate the interface and its interactions. Refresh reloads the fixed demo snapshot, not live operational data; cross-indicator figures do not model a real organization.

Run `node test.cjs` to check synthetic snapshots, detail pagination, and period aggregation.
