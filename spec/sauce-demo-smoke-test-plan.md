# Sauce Demo Critical Smoke Test Plan

## Application Overview

A critical smoke test plan for the Sauce Demo e-commerce application, based on direct UI exploration of the login, inventory, cart, checkout, confirmation, and menu flows.

## Test Scenarios

### 1. Authentication

**Seed:** `https://www.saucedemo.com`

#### 1.1. Valid login navigates to the inventory page

**File:** `tests/sauce-demo-login.spec.ts`

**Steps:**
  1. Open https://www.saucedemo.com and leave credentials blank.
    - expect: The login form is visible with Username, Password, and Login controls.
    - expect: Accepted usernames and the shared password are visible.
  2. Enter `standard_user` and `secret_sauce`, then click Login.
    - expect: The page navigates to `/inventory.html`.
    - expect: The `Products` heading and a 6-item catalog are visible.
    - expect: The cart is initially empty.

#### 1.2. Blank credentials show required-field validation

**File:** `tests/sauce-demo-login.spec.ts`

**Steps:**
  1. Open https://www.saucedemo.com.
    - expect: The login page is displayed.
  2. Leave both fields blank and click Login.
    - expect: The login remains on the login page.
    - expect: A dismissible error alert is displayed.
    - expect: The error identifies missing credentials.

#### 1.3. Locked-out user cannot access inventory

**File:** `tests/sauce-demo-login.spec.ts`

**Steps:**
  1. Open https://www.saucedemo.com.
    - expect: The login page is displayed.
  2. Enter `locked_out_user` and `secret_sauce`, then click Login.
    - expect: The page remains on the login URL.
    - expect: A dismissible error is shown stating that the user has been locked out.
    - expect: No inventory or cart controls are presented.

#### 1.4. Logout returns to login and prevents stale session access

**File:** `tests/sauce-demo-login.spec.ts`

**Steps:**
  1. Login with `standard_user` / `secret_sauce`.
    - expect: The inventory page is displayed.
  2. Open the menu and click Logout.
    - expect: The page returns to the login screen.
    - expect: Username and Password fields are blank.
    - expect: A fresh login is required to access `/inventory.html`.

### 2. Catalog and Navigation

**Seed:** `https://www.saucedemo.com`

#### 2.1. Inventory catalog and product details are usable

**File:** `tests/sauce-demo-inventory.spec.ts`

**Steps:**
  1. Login with `standard_user` / `secret_sauce`.
    - expect: Six distinct products are listed.
    - expect: Each product shows an image, name, description, price, and Add to cart action.
  2. Open `Sauce Labs Backpack` by its image or name.
    - expect: The product detail page opens.
    - expect: The Backpack name, description, price, and Back to products action are visible.
  3. Click Back to products.
    - expect: The inventory page is restored.

#### 2.2. All catalog sorting options produce ordered results

**File:** `tests/sauce-demo-inventory.spec.ts`

**Steps:**
  1. Login with `standard_user` / `secret_sauce`.
    - expect: The sort control is visible and defaults to `Name (A to Z)`.
  2. Select each option: Name (Z to A), Price (low to high), and Price (high to low).
    - expect: Each selection updates the product order immediately.
    - expect: Z to A is reverse alphabetical order.
    - expect: Low to high uses ascending prices.
    - expect: High to low uses descending prices.

#### 2.3. Menu actions and reset app state behave correctly

**File:** `tests/sauce-demo-inventory.spec.ts`

**Steps:**
  1. Login with `standard_user` / `secret_sauce`, add one product, then open the menu.
    - expect: All Items, Dynamic Catalog, About, Logout, and Reset App State actions are available.
  2. Click Reset App State.
    - expect: Cart items and Remove/Add button state are reset.
    - expect: The inventory remains accessible.
  3. Close the menu and verify All Items navigation.
    - expect: The inventory catalog remains visible and usable.

### 3. Cart

**Seed:** `https://www.saucedemo.com`

#### 3.1. Add, update, and remove cart items

**File:** `tests/sauce-demo-cart.spec.ts`

**Steps:**
  1. Login with `standard_user` / `secret_sauce`.
    - expect: The cart badge is empty.
  2. Click Add to cart for `Sauce Labs Backpack`.
    - expect: The cart badge changes to 1.
    - expect: The Backpack action changes to Remove.
  3. Open the cart.
    - expect: The cart header and one line item are visible.
    - expect: Quantity is 1 and the Backpack price is $29.99.
    - expect: Continue Shopping and Checkout actions are visible.
  4. Click Remove on the cart line item.
    - expect: The Backpack is removed.
    - expect: The cart is empty.
    - expect: The cart badge is removed or reset to empty.

#### 3.2. Continue shopping preserves cart contents

**File:** `tests/sauce-demo-cart.spec.ts`

**Steps:**
  1. Login, add `Sauce Labs Bike Light`, and open the cart.
    - expect: The cart contains the Bike Light with quantity 1.
  2. Click Continue Shopping.
    - expect: The inventory page is displayed.
    - expect: The Bike Light action remains Remove.
    - expect: The cart badge remains 1.

### 4. Checkout

**Seed:** `https://www.saucedemo.com`

#### 4.1. Required checkout information is validated

**File:** `tests/sauce-demo-checkout.spec.ts`

**Steps:**
  1. Login, add `Sauce Labs Backpack`, open the cart, and click Checkout.
    - expect: The Checkout: Your Information page is shown.
    - expect: First Name, Last Name, and Zip/Postal Code fields and Continue/Cancel actions are visible.
  2. Leave all fields blank and click Continue.
    - expect: The form remains visible.
    - expect: A dismissible error states `Error: First Name is required`.
  3. Enter values for all three fields and click Continue.
    - expect: The page advances to Checkout: Overview.

#### 4.2. Complete checkout and verify totals and confirmation

**File:** `tests/sauce-demo-checkout.spec.ts`

**Steps:**
  1. Login, add `Sauce Labs Backpack`, open the cart, and proceed through checkout.
    - expect: Checkout information fields are available.
  2. Enter `Alex`, `Tester`, and `10001`, then continue.
    - expect: Overview shows the Backpack, quantity 1, and price $29.99.
    - expect: Payment, shipping, item total, tax, and total are displayed.
    - expect: For this item, Item total is $29.99, Tax is $2.40, and Total is $32.39.
  3. Click Finish.
    - expect: Checkout: Complete! is displayed.
    - expect: A thank-you heading and dispatch confirmation are visible.
    - expect: The cart is empty.
    - expect: Back Home and Generate PDF order actions are available.
  4. Click Back Home.
    - expect: The inventory page is displayed.
    - expect: No checked-out item remains in the cart.

#### 4.3. Cancel checkout returns to a safe previous page

**File:** `tests/sauce-demo-checkout.spec.ts`

**Steps:**
  1. Login, add a product, open the cart, and click Checkout.
    - expect: Checkout information is displayed.
  2. Click Cancel on the information page.
    - expect: The user returns to the cart page.
    - expect: The cart item is still present.
  3. Open Checkout again and proceed to overview.
    - expect: Overview is displayed.
  4. Click Cancel on the overview page.
    - expect: The user returns to the inventory page.
    - expect: The cart item is preserved.

### 5. Session and Negative Coverage

**Seed:** `https://www.saucedemo.com`

#### 5.1. Invalid credentials are rejected

**File:** `tests/sauce-demo-negative.spec.ts`

**Steps:**
  1. Open the login page.
    - expect: The login form is visible.
  2. Enter `invalid_user` and `invalid_password`, then click Login.
    - expect: The user remains on the login page.
    - expect: A dismissible error states that username and password do not match any user.
    - expect: No inventory or cart content is displayed.

#### 5.2. Direct inventory navigation requires authentication

**File:** `tests/sauce-demo-negative.spec.ts`

**Steps:**
  1. Log out or start a fresh browser session.
    - expect: No authenticated session exists.
  2. Navigate directly to `/inventory.html`.
    - expect: The application redirects to the login page or denies inventory access.
    - expect: No product data is exposed before login.
