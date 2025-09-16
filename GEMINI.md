# Project Overview

This is a Playwright test automation project for the CP-DSS application. It uses TypeScript and Playwright to automate browser interactions and test the functionality of the application.

The project is structured to separate authentication from the tests. An authentication setup script (`tests/auth.setup.ts`) logs into the application and saves the authentication state. The main test file (`tests/cpdss.spec.ts`) then uses this authentication state to run tests.

## Building and Running

To run the tests, use the following command:

```bash
npx playwright test
```

This will run all the tests in the `tests` directory.

To view the HTML report of the test results, open the `playwright-report/index.html` file in your browser.

## Development Conventions

*   Tests are written in TypeScript.
*   Tests are located in the `tests` directory.
*   Authentication is handled by a separate setup script.
*   The base URL for the application is configured in `playwright.config.ts`.
*   The project uses the default Playwright configuration for reporters and other settings.
