# Kestrel Freight Ops

An operations console for a regional haulage carrier: the live board a transport planner works from, the dispatch board where unplanned loads meet drivers, the exception log, and the performance page that explains the week.

Seven screens, one design system, no framework and no build step. Every number on the console is computed from `assets/data.js`, so filtering, sorting, assignment and the charts all move together.

## Screens

- `index.html` — live board: loads in motion, exception queue, depot occupancy, driver availability
- `shipments.html` — every load, filtered by status, depot and priority; sortable columns; CSV export
- `shipment.html?id=KF-8412` — one load: route progress, scan history, exceptions, driver assignment, load sheet
- `dispatch.html` — unplanned work bucketed by collection window; assign a driver or auto-assign the free ones
- `fleet.html` — drivers with hours-of-service remaining, vehicles and service dates, depot capacity
- `incidents.html` — exception log with severity, owner and ageing; acknowledge and resolve
- `reports.html` — on-time delivery by depot over fourteen days, lane reliability, exceptions by type

## Running it

Open `index.html`, or serve the folder: `python3 -m http.server 8000`.

## Notes

Vanilla HTML, CSS and JavaScript. IBM Plex Sans and IBM Plex Mono are self-hosted from the SIL Open Font License release. Driver assignments and exception states persist in `localStorage`, which is what makes the dispatch board feel live without a backend.

Kestrel Freight is a fictional carrier: every customer, driver, plate and figure here is invented demo data.
