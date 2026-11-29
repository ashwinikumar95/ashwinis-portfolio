# Client Demo Evidence - Playwright Framework

## Project Overview
This evidence bundle demonstrates the enterprise Playwright framework against both maintained demo applications using real browser execution, original assertions, and generated reports.

## Applications Demonstrated
- Automation Demo: `http://127.0.0.1:3000`
- Support Desk: `http://127.0.0.1:3100`

## Test Scenarios Executed
- Full smoke suites for both applications
- Dedicated assertion-backed walkthrough specs for client-ready media capture

## Test Execution Results
- Automation Demo smoke: **8 passed / 0 failed / 0 skipped / 0 flaky** (`17.0s`)
- Support Desk smoke: **7 passed / 0 failed / 0 skipped / 0 flaky** (`13.5s`)
- Aggregate smoke total: **15 passed / 0 failed / 0 skipped / 0 flaky**
- Detailed run summary: `reports/execution-summary.md`

## Video Evidence
- Automation Demo walkthrough: `automation-demo/videos/automation-demo-full-walkthrough.webm`
- Support Desk walkthrough: `support-desk/videos/support-desk-full-walkthrough.webm`

## Screenshot Evidence

### Automation Demo
- `automation-demo/screenshots/automation-demo-home.png`
- `automation-demo/screenshots/automation-demo-workflow.png`
- `automation-demo/screenshots/automation-demo-completed-state.png`

### Support Desk
- `support-desk/screenshots/support-desk-home.png`
- `support-desk/screenshots/support-desk-ticket-list.png`
- `support-desk/screenshots/support-desk-ticket-details.png`
- `support-desk/screenshots/support-desk-completed-workflow.png`

## Report Locations
- Playwright HTML reports:
  - `reports/playwright-html-report/automation-demo/index.html`
  - `reports/playwright-html-report/support-desk/index.html`
- Allure reports:
  - `reports/allure-report/automation-demo/index.html`
  - `reports/allure-report/support-desk/index.html`

## Startup and Execution Logs
- Automation Demo startup log: `logs/automation-demo-startup.log`
- Support Desk startup log: `logs/support-desk-startup.log`
- Command logs:
  - `reports/automation-demo-smoke.log`
  - `reports/support-desk-smoke.log`
  - `reports/automation-demo-walkthrough.log`
  - `reports/support-desk-walkthrough.log`

## Environment and Browser Information
- OS: Windows 10.0.26300
- Node.js: `v22.17.0`
- pnpm: `9.15.0`
- Playwright: `1.62.0`
- Java: OpenJDK `17.0.21.1`
- Browser used: Chromium (Playwright Desktop Chrome configuration)
- Demo capture viewport: `1440x900`

## Known Limitations / Notes
- Framework-level artifact defaults keep screenshot/video capture off for normal smoke runs; dedicated `@clientdemo` specs and temporary demo configs were used to produce polished media without altering production app behavior.
- Warnings about `NO_COLOR`/`FORCE_COLOR` were emitted by the environment and did not impact test outcomes.
