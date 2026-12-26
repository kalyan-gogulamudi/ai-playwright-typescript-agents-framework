# Playwright Agents - SauceDemo Test Automation

**Project owner:** Gogulamudi Kalyan Kumar

This repository contains a Playwright Test Automation project for [SauceDemo](https://www.saucedemo.com/). It uses TypeScript, the Page Object Model (POM), reusable browser configurations, and custom Copilot agents for planning, generating, and healing Playwright tests.

The suite covers login, catalog sorting, product details, cart behavior, checkout, navigation, responsive UI, accessibility, session security, reliability, and end-to-end purchase flows.

## Latest Validation

The Chromium suite was most recently run with 74 discovered tests:

- **69 passed**
- **5 fixme/skipped**
- **0 failed**

The skipped tests represent verified SauceDemo behaviors that differ from the original expectations: direct overview access, sort-state reset between pages, reset-app cart button state, and menu Escape-key behavior.

## Technology Stack

- [Playwright Test](https://playwright.dev/) 1.66.1
- TypeScript
- Node.js
- npm
- Chromium, Firefox, and WebKit Playwright projects
- SauceDemo public test application

## Project Structure

```text
Playwright_Agents/
├── .github/
│   ├── agents/                     # Copilot agent definitions
│   └── workflows/
│       └── copilot-setup-steps.yml
├── .vscode/
│   └── mcp.json                    # Playwright Test MCP server configuration
├── pages/                          # Page Object Model classes
├── spec/                           # Generated test plans
├── specs/
│   └── README.md                   # Test-plan directory notes
├── tests/                          # Playwright test specifications
├── playwright.config.ts            # Projects, workers, retries, and reporting
├── package.json
├── package-lock.json
└── README.md
```

## Page Objects

Reusable locators and actions are kept in `pages/`:

| Page Object | Responsibility |
| --- | --- |
| `LoginPage` | Login fields, login button, errors, navigation, and authentication actions |
| `InventoryPage` | Catalog items, sorting, cart, menu, reset state, and logout |
| `ProductDetailPage` | Product name, description, price, add/remove cart actions, and Back to products |
| `CartPage` | Cart items, removal, continue shopping, and checkout navigation |
| `CheckoutInformationPage` | Checkout customer information fields and Continue/Cancel actions |
| `CheckoutOverviewPage` | Checkout totals, payment/shipping details, Finish, and Cancel |
| `CheckoutCompletePage` | Order confirmation and Back Home action |

Tests keep assertions and user scenarios in `tests/*.spec.ts` while Page Objects own locators and reusable interactions.

## Test Coverage

The suite includes:

1. Authentication and session management
2. Inventory catalog and sorting
3. Product details
4. Cart management
5. Checkout validation and totals
6. Menu, reset, logout, and navigation behavior
7. Desktop, tablet, mobile, keyboard, and accessibility behavior
8. Network, console, URL, and session reliability
9. Cross-browser and end-to-end purchase smoke scenarios
10. Negative cases and direct protected-route navigation

Representative test files include:

- `tests/login.spec.ts`
- `tests/inventory.spec.ts`
- `tests/product-details.spec.ts`
- `tests/cart.spec.ts`
- `tests/checkout.spec.ts`
- `tests/navigation.spec.ts`
- `tests/ui.spec.ts`
- `tests/reliability.spec.ts`
- `tests/e2e.spec.ts`
- `tests/regression-coverage.spec.ts`
- `tests/sauce-demo-*.spec.ts`

## Prerequisites

- Node.js LTS
- npm
- Internet access to SauceDemo
- PowerShell or a compatible terminal

No application server is required because tests execute against the public SauceDemo website.

## Setup

Install dependencies:

```powershell
npm ci
```

Install the Playwright browsers:

```powershell
npx playwright install
```

For a Linux CI environment or if system dependencies are missing:

```powershell
npx playwright install --with-deps
```

## Running Tests

Run the complete suite:

```powershell
npx playwright test
```

Run one browser project:

```powershell
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

Run one test file:

```powershell
npx playwright test tests/cart.spec.ts
```

Run tests by name:

```powershell
npx playwright test --grep "Checkout"
```

Run tests serially:

```powershell
npx playwright test --workers=1
```

Run in headed mode:

```powershell
npx playwright test --headed
```

Open the HTML report:

```powershell
npx playwright show-report
```

## Playwright Configuration

The main settings are in `playwright.config.ts`.

| Setting | Current behavior |
| --- | --- |
| `testDir` | `./tests` |
| `fullyParallel` | Tests run in parallel when the runner allows it |
| `workers` | Default worker count locally; 1 worker on CI |
| `retries` | 0 locally; 2 retries on CI |
| `forbidOnly` | Enabled on CI |
| `reporter` | HTML |
| `trace` | Recorded on the first retry |
| Browser projects | Chromium, Firefox, and WebKit |

Device profiles are based on Playwright desktop browser profiles:

- Chromium: Desktop Chrome
- Firefox: Desktop Firefox
- WebKit: Desktop Safari

To enable a local or custom base URL, add `baseURL` under `use` in `playwright.config.ts` and use `page.goto('/')` or `page.goto('')` as appropriate.

To enable a local web server, configure the existing `webServer` section in `playwright.config.ts`.

## Test Credentials

SauceDemo accepts the password `secret_sauce` for supported users.

| Username | Typical use |
| --- | --- |
| `standard_user` | Main positive-flow testing |
| `locked_out_user` | Locked-out authentication behavior |
| `problem_user` | Known application defects |
| `performance_glitch_user` | Delayed rendering and responsiveness |
| `error_user` | Error-prone application actions |
| `visual_user` | Visual/layout behavior |

## Custom Playwright Agents

The `.github/agents/` directory contains three repository-specific Copilot agents. They use the Playwright Test MCP server configured in `.vscode/mcp.json`.

### Agent Installation

The custom agents are repository files, not a separate npm package. They are generated and installed by the Playwright package already listed in `package.json`.

To generate or reinstall the agents for GitHub Copilot / VS Code, run this command from the repository root:

```powershell
npx playwright init-agents --loop=copilot
```

For the legacy VS Code chatmode format, use:

```powershell
npx playwright init-agents --loop=vscode
```

Optional agent initialization flags:

```powershell
npx playwright init-agents --loop=copilot --project=chromium
npx playwright init-agents --loop=copilot --config=playwright.config.ts --prompts
```

The initialization command:

- Creates or refreshes `.github/agents/playwright-test-planner.agent.md`
- Creates or refreshes `.github/agents/playwright-test-generator.agent.md`
- Creates or refreshes `.github/agents/playwright-test-healer.agent.md`
- Adds or updates `.vscode/mcp.json`
- Creates `.github/workflows/copilot-setup-steps.yml` when it does not exist
- Adds the Playwright seed test and supporting setup files when needed

Re-running `init-agents` is safe for setup, but it may overwrite the existing agent definition files. Back up customized instructions before regenerating them.

Manual installation order in VS Code:

1. Install Node.js LTS and npm.
2. Open this repository in VS Code.
3. Install Microsoft GitHub Copilot and GitHub Copilot Chat in VS Code, if they are not already installed.
4. Install the project dependencies:

   ```powershell
   npm ci
   ```

5. Install the Playwright browser binaries:

   ```powershell
   npx playwright install
   ```

6. Verify that `.vscode/mcp.json` contains the Playwright Test MCP server:

   ```json
   {
     "servers": {
       "playwright-test": {
         "type": "stdio",
         "command": "npx",
         "args": [
           "playwright",
           "run-test-mcp-server"
         ]
       }
     },
     "inputs": []
   }
   ```

7. Run `Developer: Reload Window` from the VS Code Command Palette.
8. Open Copilot Chat and confirm that the agents can be selected or invoked by name.

The Playwright Test MCP server can also be started manually:

```powershell
npx playwright run-test-mcp-server
```

VS Code MCP settings are located in `.vscode/mcp.json`. Agent definitions are loaded from:

```text
.github/agents/playwright-test-planner.agent.md
.github/agents/playwright-test-generator.agent.md
.github/agents/playwright-test-healer.agent.md
```

### Agent Installation Summary

| Item | Purpose | Installation or location |
| --- | --- | --- |
| Node.js LTS | Runs npm, Playwright, and MCP commands | Install using the Node.js installer or version manager |
| Playwright Test | Test runner and MCP server | `npm ci` |
| Browser binaries | Chromium, Firefox, and WebKit automation | `npx playwright install` |
| Planner agent | Creates test plans | `.github/agents/playwright-test-planner.agent.md` |
| Generator agent | Generates Playwright tests | `.github/agents/playwright-test-generator.agent.md` |
| Healer agent | Debugs and repairs test failures | `.github/agents/playwright-test-healer.agent.md` |
| MCP configuration | Starts Playwright Test MCP tools | `.vscode/mcp.json` |

### Agent Invocation

Select or mention an agent in Copilot Chat using its name:

```text
@playwright-test-planner
@playwright-test-generator
@playwright-test-healer
```

If agents are not displayed after installation, reload VS Code and verify that MCP servers are enabled in VS Code settings.

### 1. Playwright Test Planner

Agent file:

```text
.github/agents/playwright-test-planner.agent.md
```

Purpose:

- Explore the live application
- Identify user journeys and edge cases
- Create comprehensive test plans
- Include happy paths, negative cases, validation rules, and independent scenarios
- Save plans in Markdown format

Example prompt:

```text
Use the Playwright Test Planner agent.
Explore https://www.saucedemo.com and create a regression test plan in spec/.
```

### 2. Playwright Test Generator

Agent file:

```text
.github/agents/playwright-test-generator.agent.md
```

Purpose:

- Convert test-plan scenarios into executable TypeScript tests
- Manually execute steps through browser tools
- Generate a separate test file for each scenario
- Follow Page Object Model conventions
- Use role, label, text, and other built-in Playwright locators

Example prompt:

```text
Use the Playwright Test Generator agent.
Generate Playwright tests for spec/saucedemo-regression-test-plan.md.
Create Page Objects under pages/ and specs under tests/.
```

### 3. Playwright Test Healer

Agent file:

```text
.github/agents/playwright-test-healer.agent.md
```

Purpose:

- Run the complete Playwright suite
- Debug each failed test
- Inspect browser snapshots and console/network context
- Update brittle locators or assertions
- Retest fixes incrementally
- Add `test.fixme()` with an explanatory comment only when a test is inherently unsupported or deliberately differs from verified application behavior

Example prompt:

```text
Use the Playwright Test Healer agent.
Run all tests, fix every real test failure, and leave clearly documented fixmes for verified application behavior that cannot be expected to pass.
```

## Recommended Agent Workflow

Use the agents in this order for a complete test-automation cycle:

1. **Planner**: explore the application and create a Markdown test plan.
2. **Generator**: turn each plan scenario into a maintainable TypeScript Playwright test.
3. **Healer**: run and repair the suite until failures are resolved or explicitly documented.

This workflow produces:

- Test plans in `spec/`
- Page Objects in `pages/`
- Executable tests in `tests/`
- HTML reports and Playwright traces

## Page Object and Locator Best Practices

- Prefer `getByRole`, `getByLabel`, `getByText`, and `getByPlaceholder`.
- Keep selectors and reusable interactions in Page Objects.
- Keep business assertions in test files.
- Avoid XPath unless no accessible locator exists.
- Scope locators to a product or cart row instead of using global text matches.
- Use assertions rather than `waitForTimeout`.
- Use unique, stable role names and accessible labels.
- Avoid `networkidle` because public/demo sites and analytics requests can make it unreliable.
- Use `test.fixme()` only after a failure is confirmed to be an application behavior or environment limitation.

## Debugging

Run a focused test:

```powershell
npx playwright test tests/product-details.spec.ts --project=chromium --debug
```

List tests:

```powershell
npx playwright test --list
```

View a failed trace:

```powershell
npx playwright show-trace test-results/<test-folder>/trace.zip
```

When a test fails, inspect:

- The test stack trace
- `test-results/` artifacts
- HTML report
- Browser console messages
- Network requests
- Page snapshots
- Playwright trace

## CI Configuration

The setup workflow at `.github/workflows/copilot-setup-steps.yml`:

1. Checks out the repository
2. Sets up the Node.js LTS runtime
3. Runs `npm ci`
4. Installs Playwright browsers and operating-system dependencies

In CI, `playwright.config.ts`:

- Runs with 1 worker
- Retries failed tests twice
- Prevents `test.only`

To run as CI locally on Windows PowerShell:

```powershell
$env:CI="true"
npx playwright test
Remove-Item Env:CI
```

## Troubleshooting

### Browser is missing

```powershell
npx playwright install
```

### Browser system dependencies are missing

```powershell
npx playwright install --with-deps
```

### Website or network request fails

Verify that [https://www.saucedemo.com](https://www.saucedemo.com) is reachable, then rerun the test with tracing enabled.

### Locator is ambiguous or not found

- Inspect the current page snapshot
- Replace a broad locator with a scoped product/cart locator
- Prefer a role and accessible name
- Update the Page Object rather than duplicating selectors in tests

### Old or stale test artifacts

```powershell
Remove-Item -Recurse -Force test-results, playwright-report
```

## Generated and Runtime Artifacts

The following directories may be generated locally:

- `test-results/`
- `playwright-report/`
- `.playwright-mcp/`

Do not treat these as source-of-truth test files. Keep authored tests, Page Objects, test plans, and configuration under version control.
