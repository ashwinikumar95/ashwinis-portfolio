# Playwright Execution Summary

## Scope
- Automation Demo app (`http://127.0.0.1:3000`)
- Support Desk app (`http://127.0.0.1:3100`)
- Real browser automation with existing framework assertions

## Smoke Suite Results

### Automation Demo
- Command: `pnpm demo:test:smoke`
- Result: **8 passed, 0 failed, 0 skipped, 0 flaky**
- Duration: **17.0s**
- Log: `reports/automation-demo-smoke.log`

### Support Desk
- Command: `pnpm support-desk:test:smoke`
- Result: **7 passed, 0 failed, 0 skipped, 0 flaky**
- Duration: **13.5s**
- Log: `reports/support-desk-smoke.log`

## Client Demo Walkthrough Runs

### Automation Demo Walkthrough
- Command: `playwright test tests/e2e/client-demo/automation-client-demo.spec.ts -c playwright.client-demo.config.ts --project=user1`
- Result: **1 passed**
- Duration: **3.9s**
- Video: `automation-demo/videos/automation-demo-full-walkthrough.webm`

### Support Desk Walkthrough
- Command: `playwright test tests/e2e/client-demo/support-desk-client-demo.spec.ts -c playwright.client-demo.config.ts --project=agent`
- Result: **1 passed**
- Duration: **5.7s**
- Video: `support-desk/videos/support-desk-full-walkthrough.webm`

## Aggregate Counts (Smoke Suites)
- Total: **15**
- Passed: **15**
- Failed: **0**
- Skipped: **0**
- Flaky: **0**

## Reporting Artifacts
- Playwright HTML reports:
  - `reports/playwright-html-report/automation-demo/index.html`
  - `reports/playwright-html-report/support-desk/index.html`
- Allure reports:
  - `reports/allure-report/automation-demo/index.html`
  - `reports/allure-report/support-desk/index.html`

## Environment
- OS: Windows 10.0.26300
- Node.js: `v22.17.0`
- pnpm: `9.15.0`
- Playwright: `1.62.0`
- Java: OpenJDK `17.0.21.1`

## Availability and Logs
- Automation Demo startup log: `logs/automation-demo-startup.log`
- Support Desk startup log: `logs/support-desk-startup.log`
- Both applications returned HTTP-ready responses before test execution.
