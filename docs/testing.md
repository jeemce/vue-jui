# Testing & Debugging Guide

## Overview

vue-jui uses two test types:
1. **Unit & Integration Test** — Vitest + Happy DOM
2. **Browser/E2E Test** — Playwright (system-installed browsers)

## Setup

```bash
npm install
```

For Playwright, no browser download is needed — it uses system-installed browsers.

---

## Unit & Integration Test

### Structure
- `tests/unit/` — Individual component tests
- `tests/integration/` — Component interaction tests

### Commands

```bash
# Run all tests once
npm test -- --run

# Watch mode
npm test

# Vitest UI
npm run test:ui

# Specific file
npm test -- tests/unit/jui_button.test.js

# Pattern match
npm test -- -t "should render"
```

### Vitest Config
File: `vitest.config.js`
- Environment: happy-dom
- Setup: `tests/setup.js`
- Exclude: `tests/browser/` (avoid Playwright conflicts)

---

## Browser Test (Playwright)

### Structure
- `tests/browser/` — E2E tests

### Commands

```bash
# Run all browser tests
npm run test:browser

# Playwright UI
npm run test:browser:ui

# Specific test
npm run test:browser -- tests/browser/browser.test.js

# Named test
npm run test:browser -- -g "should render"
```

### Browser Config
File: `playwright.config.js` — Uses system Chrome and Firefox Nightly.

### Browser Paths
File: `.env.example` (copy to `.env` and customize):
```env
# Chrome (Windows example)
CHROME_EXECUTABLE_PATH=C:\Program Files\Google\Chrome\Application\chrome.exe

# Firefox Nightly (disabled by default)
# FIREFOX_EXECUTABLE_PATH=C:\Program Files\Firefox Nightly\firefox.exe
```

---

## Debugging

### 1. Unit & Integration Test

```js
// console.log in test
test("example", () => {
  const wrapper = mount(JuiButton);
  console.log("Wrapper:", wrapper);
  // ...
});
```

Visual UI: `npm run test:ui`

Breakpoint: add `debugger;` in test code, run:
```bash
npm run test -- --inspect
```

### 2. Browser Test

Non-headless mode in `playwright.config.js`:
```js
use: {
  headless: false,
}
```

Playwright UI: `npm run test:browser:ui` — Real-time debugging, step-by-step, network/logs.

Console.log from browser:
```js
test("debug", async ({ page }) => {
  await page.setContent(html);
  const value = await page.evaluate(() => window.someValue);
  console.log("Value:", value);
});
```

---

## Best Practices

1. Run tests regularly after code changes.
2. Use real jQuery/jQuery UI dependencies — do not mock.
3. Write descriptive test names.
4. Group related tests with `describe`.
5. Add explanation comments for complex tests.
