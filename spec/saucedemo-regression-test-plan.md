# Sauce Demo Comprehensive Regression Test Plan

## Application Overview

Exploration-based regression coverage for the SauceDemo Swag Labs e-commerce demo across login, inventory, product details, cart, checkout, navigation, reset behavior, and special-user edge cases. Assumes a fresh browser session for each scenario unless otherwise stated.

## Test Scenarios

### 1. Login and session management

**Seed:** `tests/seed.spec.ts`

#### 1.1. Valid standard user login

**File:** `tests/login.spec.ts`

**Steps:**
  1. Start from https://www.saucedemo.com/ with a blank fresh session.
    - expect: The Login form is visible with Username and Password fields and an enabled Login button.
    - expect: Accepted usernames and the shared password are displayed.
  2. Enter standard_user and secret_sauce, then click Login.
    - expect: The user is redirected to /inventory.html.
    - expect: The Products heading and six inventory items are displayed.
    - expect: The cart is initially empty.

#### 1.2. Blank username and password

**File:** `tests/login.spec.ts`

**Steps:**
  1. Submit the empty login form.
    - expect: Login fails.
    - expect: The Epic sadface alert reports Username is required.
    - expect: The user remains on the login page.
    - expect: Both fields remain available for correction.

#### 1.3. Missing password

**File:** `tests/login.spec.ts`

**Steps:**
  1. Enter standard_user only and click Login.
    - expect: Login fails with the Password is required message.
    - expect: No inventory page or session is created.
  2. Dismiss the error and verify the Username value is retained.
    - expect: The Username field retains standard_user.
    - expect: The Password field remains empty.
    - expect: The alert can be dismissed.

#### 1.4. Missing username

**File:** `tests/login.spec.ts`

**Steps:**
  1. Enter secret_sauce only and click Login.
    - expect: Login fails with the Username is required message.
    - expect: No authenticated inventory page is shown.

#### 1.5. Invalid credentials

**File:** `tests/login.spec.ts`

**Steps:**
  1. Enter an unknown username and/or an incorrect password and click Login.
    - expect: Login fails with Epic sadface: Username and password do not match any user in this service.
    - expect: No navigation to inventory occurs.
    - expect: Credentials remain editable and the error can be dismissed.

#### 1.6. Locked out user

**File:** `tests/login.spec.ts`

**Steps:**
  1. Enter locked_out_user and secret_sauce and click Login.
    - expect: Login fails.
    - expect: Epic sadface reports Sorry, this user has been locked out.
    - expect: The user remains on the login page and the cart/session state is not created.

#### 1.7. Special-user login matrix

**File:** `tests/login.spec.ts`

**Steps:**
  1. For each problem_user, performance_glitch_user, error_user, and visual_user, enter the username with secret_sauce.
    - expect: Each account accepts credentials and navigates to /inventory.html.
    - expect: The active username session is not exposed in the inventory UI.
    - expect: Document user-specific behavior separately from generic login behavior.

#### 1.8. Logout and back-navigation protection

**File:** `tests/login.spec.ts`

**Steps:**
  1. Log in as standard_user, open the menu, select Logout, then use browser Back.
    - expect: Logout returns to the login page.
    - expect: Using browser Back from the login page does not restore an authenticated inventory session.
    - expect: Inventory/cart/checkout routes require valid session state and cannot be used to bypass login.

#### 1.9. Direct authenticated-route access while logged out

**File:** `tests/login.spec.ts`

**Steps:**
  1. In a fresh logged-out session, directly open /inventory.html, /cart.html, /checkout-step-one.html, /checkout-step-two.html, and /checkout-complete.html.
    - expect: Protected content is not presented as a valid active session.
    - expect: The application redirects or blocks access appropriately, normally returning to the login page.
    - expect: No prior cart or customer data is exposed.

### 2. Inventory catalog

**Seed:** `tests/seed.spec.ts`

#### 2.1. Catalog initial state and product completeness

**File:** `tests/inventory.spec.ts`

**Steps:**
  1. Log in as standard_user and inspect the Products page.
    - expect: Exactly six products are shown by default.
    - expect: Each product has a name, image, description, price, and Add to cart action.
    - expect: The default sort is Name (A to Z).
    - expect: Header, cart control, menu, and footer are visible.

#### 2.2. Name ascending sort

**File:** `tests/inventory.spec.ts`

**Steps:**
  1. Select Name (A to Z) from Sort products.
    - expect: Products are ordered alphabetically from Sauce Labs Backpack through Test.allTheThings() T-Shirt (Red).
    - expect: Exactly six unique products remain.

#### 2.3. Name descending sort

**File:** `tests/inventory.spec.ts`

**Steps:**
  1. Select Name (Z to A).
    - expect: Products are in exact reverse alphabetical-name order.
    - expect: No item is duplicated or omitted.

#### 2.4. Price ascending sort

**File:** `tests/inventory.spec.ts`

**Steps:**
  1. Select Price (low to high).
    - expect: Displayed prices progress in ascending numeric order: 7.99, 9.99, 15.99, 15.99, 29.99, 49.99.
    - expect: Sorting does not alter product descriptions or cart state.

#### 2.5. Price descending sort

**File:** `tests/inventory.spec.ts`

**Steps:**
  1. Select Price (high to low).
    - expect: Displayed prices progress in descending numeric order: 49.99, 29.99, 15.99, 15.99, 9.99, 7.99.
    - expect: The full catalog remains present.

#### 2.6. Sort state preserved during cart operations

**File:** `tests/inventory.spec.ts`

**Steps:**
  1. Choose Price (high to low), add one product, open the cart, continue shopping, and return.
    - expect: The selected sort option remains Price (high to low).
    - expect: Items remain sorted correctly and cart badge/count is retained.

#### 2.7. Footer social links

**File:** `tests/inventory.spec.ts`

**Steps:**
  1. Exercise the X, Facebook, and LinkedIn footer links.
    - expect: Each link opens or navigates to the corresponding Sauce Labs social destination.
    - expect: The application session remains intact for same-tab navigation and browser Back restores the inventory page.

#### 2.8. Problem-user catalog behavior

**File:** `tests/inventory.spec.ts`

**Steps:**
  1. Log in as problem_user and inspect product images, names, sort controls, and add/remove actions.
    - expect: Capture each known defect rather than assuming the standard-user behavior.
    - expect: No application crash or blank page occurs.
    - expect: Actual behavior is logged as a defect if it differs from the standard-user baseline.

#### 2.9. Performance-glitch-user timing behavior

**File:** `tests/inventory.spec.ts`

**Steps:**
  1. Log in as performance_glitch_user and measure page navigation and control response under normal test waits.
    - expect: The site eventually reaches each expected state.
    - expect: No control remains perpetually disabled or unresponsive.
    - expect: Document excessive latency as a regression only against the agreed performance threshold.

#### 2.10. Visual-user visual regression

**File:** `tests/inventory.spec.ts`

**Steps:**
  1. Log in as visual_user and compare inventory layout, spacing, colors, images, badges, and responsive rendering with standard_user.
    - expect: Capture visual discrepancies for QA review.
    - expect: No overlap, clipping, missing text, or inaccessible control should occur.
    - expect: At desktop and mobile viewports, core inventory actions remain usable.

#### 2.11. Error-user behavior matrix

**File:** `tests/inventory.spec.ts`

**Steps:**
  1. Log in as error_user and exercise add/remove, cart, menu, and checkout actions.
    - expect: Record actual failures by action.
    - expect: The application should not show misleading success or corrupt cart state.
    - expect: Retry behavior and recovery are documented.

### 3. Product details

**Seed:** `tests/seed.spec.ts`

#### 3.1. Open a product from inventory name

**File:** `tests/product-details.spec.ts`

**Steps:**
  1. Click the Sauce Labs Backpack name.
    - expect: The URL becomes /inventory-item.html?id=4.
    - expect: The detail page shows the correct image, name, description, and $29.99 price.
    - expect: Back to products and Add to cart are visible.

#### 3.2. Open a product from inventory image

**File:** `tests/product-details.spec.ts`

**Steps:**
  1. Return to inventory and click a product image.
    - expect: The matching product detail page opens.
    - expect: URL and displayed product data correspond to the selected product.
    - expect: No cart item is added until Add to cart is clicked.

#### 3.3. Detail-to-cart add and remove

**File:** `tests/product-details.spec.ts`

**Steps:**
  1. Open a product detail page and click Add to cart, then verify the button changes and cart badge increments.
    - expect: The action changes to Remove.
    - expect: The header cart badge increments by one.
    - expect: A second click removes the item and restores the Add to cart label.

#### 3.4. Back to products preserves inventory state

**File:** `tests/product-details.spec.ts`

**Steps:**
  1. Set a sort order, add a product, open its detail page, and click Back to products.
    - expect: The selected sort remains.
    - expect: Existing cart count remains.
    - expect: The product detail state does not duplicate the cart item.

#### 3.5. Invalid product detail ID

**File:** `tests/product-details.spec.ts`

**Steps:**
  1. Directly open /inventory-item.html?id=999 and variants with missing, empty, negative, text, or encoded IDs.
    - expect: The application does not expose an unrelated product or application error page.
    - expect: Invalid or missing IDs are handled safely with a redirect or clear fallback.

### 4. Cart

**Seed:** `tests/seed.spec.ts`

#### 4.1. Add and remove one item

**File:** `tests/cart.spec.ts`

**Steps:**
  1. On inventory, add the Backpack once and open the cart.
    - expect: Cart badge shows 1.
    - expect: Cart contains one Backpack row with quantity 1 and $29.99.
    - expect: Remove and checkout controls are present.
  2. Click Remove.
    - expect: The row disappears.
    - expect: The cart badge becomes empty or 0.
    - expect: Checkout can remain available only if no invalid empty-cart behavior is configured.

#### 4.2. Add multiple distinct items

**File:** `tests/cart.spec.ts`

**Steps:**
  1. Add the Backpack and Bike Light, then open the cart.
    - expect: Cart badge shows 2.
    - expect: Each item appears once with quantity 1.
    - expect: Descriptions and prices match the inventory values.

#### 4.3. Repeated add and duplicate prevention

**File:** `tests/cart.spec.ts`

**Steps:**
  1. Try to add the same item repeatedly from inventory and/or its detail page.
    - expect: The item is not added as duplicate rows.
    - expect: The cart quantity remains 1 for each distinct product.
    - expect: The available action changes to Remove.

#### 4.4. Remove item from cart

**File:** `tests/cart.spec.ts`

**Steps:**
  1. Add two items, open cart, remove one, then continue and re-open the cart.
    - expect: Only the remaining item is retained.
    - expect: The badge updates to the remaining quantity.
    - expect: Re-adding the removed item creates a valid one-quantity row.

#### 4.5. Empty cart

**File:** `tests/cart.spec.ts`

**Steps:**
  1. Open the cart with no items.
    - expect: A clear empty-cart page is shown.
    - expect: No phantom rows or quantity appear.
    - expect: Continue Shopping returns to inventory.
    - expect: Checkout behavior is safe and cannot show a false order total.

#### 4.6. Continue shopping

**File:** `tests/cart.spec.ts`

**Steps:**
  1. Open the cart, click Continue Shopping, then modify the catalog and return.
    - expect: The user returns to /inventory.html.
    - expect: Existing cart contents and badge remain unchanged.
    - expect: The selected sort state remains when implemented.

#### 4.7. Cart browser Back and refresh

**File:** `tests/cart.spec.ts`

**Steps:**
  1. Modify the cart, open it, refresh the cart page, and use browser Back/Forward.
    - expect: Cart state remains consistent after refresh where in-session state is preserved.
    - expect: No duplicate or lost items occur.
    - expect: Navigation returns to valid application states.

#### 4.8. Cart item detail link

**File:** `tests/cart.spec.ts`

**Steps:**
  1. Click a product name in the cart.
    - expect: The matching inventory detail page opens.
    - expect: No cart data is lost.
    - expect: Back to products or Continue Shopping behavior remains consistent.

### 5. Checkout

**Seed:** `tests/seed.spec.ts`

#### 5.1. Checkout required fields

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. With at least one item in the cart, open Checkout and click Continue without entering data.
    - expect: The form stays on /checkout-step-one.html.
    - expect: Epic sadface reports First Name is required.
    - expect: No overview or order completion occurs.

#### 5.2. Missing last name

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Enter a first name, leave Last Name empty, enter a postal code, and continue.
    - expect: The form reports Last Name is required.
    - expect: Previously entered first name and postal code are retained.
    - expect: No order is created.

#### 5.3. Missing postal code

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Enter first and last names, leave Postal Code empty, and continue.
    - expect: The form reports Postal/Postal Code is required.
    - expect: No overview or order completion occurs.
    - expect: Customer fields remain editable.

#### 5.4. Cancel checkout from information step

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Enter partial data and click Cancel.
    - expect: The user returns to the cart.
    - expect: The cart contents and badge remain unchanged.
    - expect: Partial customer data is cleared or is not reused without consent.

#### 5.5. Valid checkout information

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Enter Ada in First Name, Lovelace in Last Name, and 90210 in Postal Code, then Continue.
    - expect: The user reaches /checkout-step-two.html.
    - expect: The overview title is Checkout: Overview.
    - expect: The cart items and quantities match the cart.

#### 5.6. Checkout field edge values

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Repeat validation with one-character names, Unicode names, leading/trailing spaces, numeric-looking names, and a 10-character postal code.
    - expect: The form accepts sensible boundary values or rejects them with clear validation.
    - expect: No layout break or script/error occurs.
    - expect: Whitespace-only required fields are not accepted.

#### 5.7. Overview totals calculation

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Use a mix of products and verify Item total, Tax, and Total on the overview.
    - expect: Item total equals the sum of item prices multiplied by quantities.
    - expect: Tax equals the displayed percentage applied to the item total within the demo's rounding rules.
    - expect: Total equals item total plus tax.
    - expect: Payment and Free Pony Express Delivery information are shown.

#### 5.8. Cancel checkout from overview

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Reach Checkout: Overview and click Cancel.
    - expect: The user returns to /inventory.html.
    - expect: Cart contents remain available.
    - expect: No order completion or false confirmation occurs.

#### 5.9. Successful finish and confirmation

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Complete valid customer information, verify the overview, and click Finish.
    - expect: The URL becomes /checkout-complete.html.
    - expect: Thank you for your order! is displayed.
    - expect: The dispatch message and Pony Express image are shown.
    - expect: Cart becomes empty.
    - expect: Back Home is available.

#### 5.10. Generate PDF order

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. On the complete page, click Generate PDF order.
    - expect: A PDF generation action begins or a valid printable/downloadable document is produced.
    - expect: The document does not expose unrelated customer or other-session data.
    - expect: If unavailable or blocked, the failure is explicit and recoverable.

#### 5.11. Back Home after completion

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. On the completed order page, click Back Home.
    - expect: The inventory page opens.
    - expect: The cart badge is empty.
    - expect: The completed items cannot remain in the active cart.

#### 5.12. Browser Back after finish

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. After Finish, use browser Back repeatedly.
    - expect: The application does not allow a duplicate order submission.
    - expect: Overview or customer-data pages are safely cleared or invalidated.
    - expect: Refreshing the completion page does not create an additional order.

#### 5.13. Direct overview access

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Open /checkout-step-two.html with an empty cart or without completed step-one fields.
    - expect: The app does not allow a false $0 or stale-cart order.
    - expect: It redirects to a valid state or shows an actionable error.
    - expect: No Finish can produce an order for missing data.

#### 5.14. Checkout with all catalog items

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Add all six products and complete a valid checkout.
    - expect: All quantities and prices are retained in overview.
    - expect: Totals are mathematically correct.
    - expect: Finish succeeds once and cart clears completely.

#### 5.15. Checkout maximum practical cart

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Use repeated add/remove and add all unique items, then refresh the cart and checkout.
    - expect: The cart remains synchronized at six unique items.
    - expect: Badge, rows, and totals match.
    - expect: No overflow or layout distortion occurs.

### 6. Menu, session, and reset behavior

**Seed:** `tests/seed.spec.ts`

#### 6.1. Menu open close and All Items

**File:** `tests/navigation.spec.ts`

**Steps:**
  1. Open the menu from an inventory or cart page, close it if needed, and select All Items.
    - expect: All Items navigates to /inventory.html.
    - expect: The menu closes.
    - expect: The active cart state remains intact.

#### 6.2. Dynamic Catalog link

**File:** `tests/navigation.spec.ts`

**Steps:**
  1. Open the menu and select Dynamic Catalog.
    - expect: The action navigates to the dynamic catalog area or is handled safely if it is reserved/external behavior.
    - expect: No unintended logout or cart loss occurs.

#### 6.3. About link

**File:** `tests/navigation.spec.ts`

**Steps:**
  1. Open the menu and select About.
    - expect: The browser navigates to the Sauce Labs About destination.
    - expect: Logout/session state is not unexpectedly modified.
    - expect: Browser Back returns to the prior valid page.

#### 6.4. Reset App State

**File:** `tests/navigation.spec.ts`

**Steps:**
  1. Add several items, open the menu, select Reset App State, then inspect inventory, cart, and menu state.
    - expect: Cart contents and badge are cleared.
    - expect: Inventory add/remove buttons return to Add to cart.
    - expect: The active login session remains valid unless the reset action intentionally logs the user out.
    - expect: Reset is not undone by browser Back.

#### 6.5. Logout

**File:** `tests/navigation.spec.ts`

**Steps:**
  1. Add an item, open menu, and select Logout.
    - expect: The login page is shown.
    - expect: Input fields are available.
    - expect: Any session/cart state is cleared or invalidated.
    - expect: Protected routes require login again.

#### 6.6. Menu keyboard and focus behavior

**File:** `tests/navigation.spec.ts`

**Steps:**
  1. Use Tab, Enter, Escape, and Shift+Tab to open, navigate, and close the menu.
    - expect: Open/close controls are keyboard reachable.
    - expect: Focus is placed visibly and trapped appropriately in the open menu.
    - expect: Escape closes the menu and restores a logical focus point.
    - expect: No keyboard shortcut triggers unintended logout or reset.

### 7. Responsive and accessibility regression

**Seed:** `tests/seed.spec.ts`

#### 7.1. Desktop layout baseline

**File:** `tests/ui.spec.ts`

**Steps:**
  1. Set viewport to 1920x1080 and exercise login, inventory, cart, checkout, and completion.
    - expect: Core controls fit within the viewport.
    - expect: No horizontal scrolling or overlapping elements occur.
    - expect: Text and footer remain readable.

#### 7.2. Common tablet and mobile layouts

**File:** `tests/ui.spec.ts`

**Steps:**
  1. Repeat core flows at 1280x720, 768x1024, and 375x812.
    - expect: Responsive layout does not hide required actions.
    - expect: Cart rows, form fields, sort control, menu, and buttons are usable.
    - expect: No text, image, or control is clipped.

#### 7.3. Keyboard-only happy path

**File:** `tests/ui.spec.ts`

**Steps:**
  1. Complete login, add a product, cart review, checkout information, overview, and finish using keyboard navigation only.
    - expect: Every interactive control has a visible focus indicator.
    - expect: Tab order follows visual and task order.
    - expect: No mouse-only interaction is required.
    - expect: Validation alerts are perceivable to keyboard and assistive technology.

#### 7.4. Screen reader names and semantics

**File:** `tests/ui.spec.ts`

**Steps:**
  1. Use accessibility inspection to verify page title, landmarks, headings, form labels, buttons, images, alerts, sort combobox, and cart badge.
    - expect: Fields are named by visible labels.
    - expect: Buttons communicate action and product context.
    - expect: Images have appropriate alternative text.
    - expect: Alert text is announced.
    - expect: No duplicate or misleading accessible names are present.

#### 7.5. Zoom and text scaling

**File:** `tests/ui.spec.ts`

**Steps:**
  1. Set browser zoom to 200 percent and 400 percent and repeat primary workflows.
    - expect: No controls become unreachable.
    - expect: Text may reflow but does not overlap.
    - expect: Horizontal and vertical scrolling remain controlled.
    - expect: Form labels remain associated with fields.

### 8. Network, console, and security edge checks

**Seed:** `tests/seed.spec.ts`

#### 8.1. Refresh and session stability

**File:** `tests/reliability.spec.ts`

**Steps:**
  1. Refresh inventory, cart, checkout step one, and checkout overview at relevant states.
    - expect: Valid in-session state remains consistent.
    - expect: No duplicate cart items or orders are created.
    - expect: Unauthenticated state is handled safely.

#### 8.2. Direct URL and route tampering

**File:** `tests/reliability.spec.ts`

**Steps:**
  1. Access route URLs with extra path segments, query parameters, malformed IDs, empty IDs, and stale step pages.
    - expect: The app returns a valid state or clear fallback.
    - expect: No unhandled exception or backend-style stack trace is exposed.
    - expect: No cross-session cart or user data is shown.

#### 8.3. Console and network health

**File:** `tests/reliability.spec.ts`

**Steps:**
  1. Exercise login, sorting, cart, checkout, menu, and logout while recording console and network activity.
    - expect: No uncaught JavaScript exceptions occur on the standard-user happy path.
    - expect: No failed expected application resources are left unresolved.
    - expect: The demo may expose third-party/analytics noise, which should be categorized separately from application failures.

#### 8.4. Credential and customer-data handling

**File:** `tests/reliability.spec.ts`

**Steps:**
  1. Submit credential and customer fields, then navigate through logout and fresh login.
    - expect: Passwords and postal/customer values are not displayed in logs or clear textual UI after dismissal where not intended.
    - expect: No cross-user cart or checkout customer data persists.
    - expect: Sensitive values are not placed in URLs.

#### 8.5. Browser navigation race cases

**File:** `tests/reliability.spec.ts`

**Steps:**
  1. Rapidly click Continue, Finish, Back, and browser Forward/Back during each checkout step.
    - expect: Only one order confirmation can be reached.
    - expect: Cart and step state do not become inconsistent.
    - expect: No duplicate rows or duplicate orders occur.

### 9. Cross-browser and end-to-end smoke

**Seed:** `tests/seed.spec.ts`

#### 9.1. Standard-user purchase end to end

**File:** `tests/e2e.spec.ts`

**Steps:**
  1. Log in, apply any sort, add two distinct items, open cart, remove one, continue checkout, enter valid customer data, verify overview totals, finish, and return home.
    - expect: The entire flow completes with one remaining item purchased.
    - expect: Confirmation is shown.
    - expect: The cart clears after completion.
    - expect: The final inventory state is usable for the next session.

#### 9.2. Cart-to-detail-to-cart end to end

**File:** `tests/e2e.spec.ts`

**Steps:**
  1. Open product details, add the item, open cart, remove it, continue shopping, re-add it, and complete checkout.
    - expect: Cart state remains synchronized at every step.
    - expect: No stale Remove/Add labels or badge counts remain.
    - expect: Checkout totals match the final cart.

#### 9.3. Cross-browser inventory and purchase smoke

**File:** `tests/e2e.spec.ts`

**Steps:**
  1. Run the standard-user purchase smoke in Chromium, Firefox, and WebKit.
    - expect: All functional steps produce the same inventory, totals, and confirmation.
    - expect: No browser-specific UI, event, or navigation failure occurs.
    - expect: Social links and PDF action behavior are separately recorded if browser download policy differs.

#### 9.4. New-session isolation

**File:** `tests/e2e.spec.ts`

**Steps:**
  1. Complete a purchase in one browser context, then open a second fresh context or clear cookies/storage and log in as standard_user.
    - expect: The second context has no prior cart items or checkout data.
    - expect: It starts from a logged-out login page or an intentionally authenticated demo state.
    - expect: No order data crosses user/session boundaries.
