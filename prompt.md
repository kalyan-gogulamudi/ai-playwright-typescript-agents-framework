## Test Planner

Explore the user interface of the web application at https://www.saucedemo.com.

Based on your exploration, create a test plan covering the five core user operations that a typical end user would perform on this e-commerce demo site.

### Smoke Test
Explore the user interface of the web application at https://www.saucedemo.com.

Based on your exploration, create a test plan covering the critical smoke test scenarios on this e-commerce demo site.

### Sanity Test
Explore the user interface of the web application at https://www.saucedemo.com.

Based on your exploration, create a sanity test plan verifying targeted functional areas and recent changes (such as login validation, product sorting, cart updates, and checkout form checks) on this e-commerce demo site.

### Regression Test
Explore the user interface of the web application at https://www.saucedemo.com.

Based on your exploration, create a comprehensive regression test plan covering all functional modules, positive and negative scenarios, edge cases, and end-to-end user workflows on this e-commerce demo site.

### API test
Explore the API documentation and endpoints at https://fakestoreapi.com/docs.

Based on your exploration, create a comprehensive test plan covering the critical smoke, sanity, and regression test scenarios for this API. 

## Test Generator

Generate Playwright tests for all the test scenarios provided in the test plan.

### Requirements

- Use TypeScript.
- Follow the Page Object Model (POM) design pattern.
- Create a separate Page Object class for each application page.
- Keep page locators and reusable page actions inside the Page Object classes.
- Keep test assertions and business scenarios inside the test (`.spec.ts`) files.
- Use Playwright's built-in locators (`getByRole`, `getByLabel`, `getByText`, `getByPlaceholder`, etc.) whenever possible.
- Avoid XPath unless absolutely necessary.
- Write clean, readable, and maintainable code.
- Organize generated files using the following structure:

  ```text
  pages/
    LoginPage.ts
  tests/
    login.spec.ts
  ```

- Reuse Page Object methods across multiple tests.
- Generate meaningful method names and comments where appropriate.
- Follow Playwright and TypeScript best practices.

## Test Healer

Run all the tests until every test passes.