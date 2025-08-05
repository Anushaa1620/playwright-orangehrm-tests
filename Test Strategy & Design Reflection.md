## Test Strategy & Design Reflection

### Architecture & Folder Layout
- **pages/** contains Page Object Model classes.
- **tests/** holds all the Playwright test specs.
- **utils/** includes shared helpers and utilities.
- Config is centralized in `playwright.config.ts` and `.env`.

### Selector Strategy
- Used stable attributes like name, id, and text.
- Avoided brittle CSS or XPaths when possible.

### Test Data Handling
- Login credentials managed via `.env`.
- Tests use clean, isolated steps per case.

### Flaky Handling
- Built-in `retries: 1` in config.
- Added `await expect(...).toBeVisible()` where necessary.

### Scalability
- Easy to extend test coverage by adding new specs and page objects.
- POM pattern keeps code maintainable.

### Issues
- Some selectors in OrangeHRM use dynamic IDs — used robust text-based locators instead.