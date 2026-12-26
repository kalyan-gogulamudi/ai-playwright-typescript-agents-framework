# Sauce Demo Core User Operations Test Plan

## Application Overview

A comprehensive functional test plan for the five core end-user operations on the Sauce Demo e-commerce application, based on exploration from a fresh browser state.

## Test Scenarios

### 1. 1. Authentication: Login and Logout

**Seed:** `https://www.saucedemo.com`

#### 1.1. Valid login and logout

**File:** `tests/authentication.spec.ts`

**Steps:**
  1. Start from https://www.saucedemo.com in a fresh browser session.
    - expect: The login page shows Username, Password, and Login controls.
    - expect: Accepted usernames and the shared password are displayed.
  2. Enter standard_user in Username and secret_sauce in Password, then click Login.
    - expect: The browser opens /inventory.html.
    - expect: The Products heading and six inventory items are visible.
    - expect: The cart badge is empty.
  3. Open the menu and click Logout.
    - expect: The browser returns to the login page.
    - expect: Both login fields and the Login button are visible.

#### 1.2. Invalid login validation

**File:** `tests/authentication.spec.ts`

**Steps:**
  1. On a fresh login page, leave Username and Password empty and click Login.
    - expect: An error alert indicates that Username is required.
    - expect: The session remains on the login page.
  2. Enter standard_user with an incorrect password and click Login.
    - expect: An error alert indicates the username and password do not match.
    - expect: No inventory page or authenticated session is created.
  3. Enter locked_out_user with secret_sauce and click Login.
    - expect: An error alert indicates that the locked-out user is not allowed.
    - expect: The inventory page remains inaccessible.

### 2. 2. Catalog Browse and Sort

**Seed:** `https://www.saucedemo.com`

#### 2.1. Browse inventory and open product details

**File:** `tests/catalog.spec.ts`

**Steps:**
  1. Log in with standard_user and secret_sauce, then open the inventory page.
    - expect: Six products are listed with names, descriptions, prices, images, and Add to cart buttons.
    - expect: The default sort control shows Name (A to Z).
  2. Click Sauce Labs Backpack in the product name or image.
    - expect: The product detail page opens.
    - expect: The backpack name, description, price, image, Add to cart, and Back to products controls are visible.
  3. Click Back to products.
    - expect: The inventory page is restored.
    - expect: The same authenticated session and catalog state remain active.

#### 2.2. Verify all product sorting modes

**File:** `tests/catalog.spec.ts`

**Steps:**
  1. Log in and open the inventory page.
    - expect: The inventory list is in Name (A to Z) order.
  2. Select Name (Z to A), Price (low to high), and Price (high to low) from the Sort products dropdown one at a time.
    - expect: Name (Z to A) reverses the product-name order.
    - expect: Price (low to high) places the Onesie first and Fleece Jacket last.
    - expect: Price (high to low) places the Fleece Jacket first and Onesie last.

### 3. 3. Shopping Cart Management

**Seed:** `https://www.saucedemo.com`

#### 3.1. Add a product and review it in the cart

**File:** `tests/cart.spec.ts`

**Steps:**
  1. Log in with standard_user and secret_sauce.
    - expect: The inventory page is displayed with an empty cart.
  2. Click Add to cart for Sauce Labs Backpack.
    - expect: The button changes to Remove.
    - expect: The cart badge changes from empty to 1 item.
  3. Open the cart.
    - expect: The cart page shows one Sauce Labs Backpack.
    - expect: Quantity is 1 and price is $29.99.
    - expect: Checkout and Continue Shopping buttons are available.

#### 3.2. Remove a product from the cart

**File:** `tests/cart.spec.ts`

**Steps:**
  1. Add Sauce Labs Backpack from inventory and open the cart.
    - expect: One backpack is displayed in the cart.
  2. Click Remove on the cart line item.
    - expect: The backpack is removed from the cart.
    - expect: The cart becomes empty and the cart badge updates.
  3. Return to inventory.
    - expect: Sauce Labs Backpack has an Add to cart button again.
    - expect: Its removal is reflected consistently in both inventory and cart.

### 4. 4. Checkout Information and Validation

**Seed:** `https://www.saucedemo.com`

#### 4.1. Checkout form required-field validation

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Add Sauce Labs Backpack to the cart, open the cart, and click Checkout.
    - expect: Checkout: Your Information is displayed.
    - expect: First Name, Last Name, and Zip/Postal Code fields are visible.
  2. Click Continue without entering information.
    - expect: An Error: First Name is required alert is displayed.
    - expect: The user remains on checkout-step-one.html.
  3. Enter Test in First Name and leave Last Name and Postal Code empty, then click Continue.
    - expect: An Error: Last Name is required alert is displayed.
    - expect: Only missing required fields are reported.
  4. Complete Last Name and Postal Code with User and 12345, then click Continue.
    - expect: The browser opens Checkout: Overview.
    - expect: The entered checkout stage can proceed.

#### 4.2. Cancel checkout and preserve cart

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Add a product, open the cart, start checkout, and click Cancel.
    - expect: The user returns to the cart page.
    - expect: The cart still contains the previously added product.
    - expect: Checkout can be restarted.

### 5. 5. Order Review, Completion, and Session State

**Seed:** `https://www.saucedemo.com`

#### 5.1. Complete an order and verify totals

**File:** `tests/order.spec.ts`

**Steps:**
  1. Add Sauce Labs Backpack to the cart and proceed through checkout using Test, User, and 12345.
    - expect: The Overview page shows the backpack, quantity 1, and $29.99 item total.
  2. Verify payment, shipping, item total, tax, and final total.
    - expect: Payment Information shows SauceCard #31337.
    - expect: Shipping Information shows Free Pony Express Delivery.
    - expect: Item total is $29.99, tax is $2.40, and Total is $32.39.
  3. Click Finish.
    - expect: The Checkout: Complete! page is displayed.
    - expect: Thank you for your order! and the dispatch confirmation are visible.
    - expect: The cart badge becomes empty.
    - expect: Back Home and Generate PDF order controls are available.
  4. Click Back Home.
    - expect: The inventory page is displayed again.
    - expect: The cart remains empty after successful order completion.

#### 5.2. Prevent protected pages after logout

**File:** `tests/order.spec.ts`

**Steps:**
  1. Log in, open the menu, and click Logout.
    - expect: The login page is displayed.
  2. Use browser navigation to attempt to return to /inventory.html.
    - expect: The application redirects or prevents access to authenticated inventory content.
    - expect: The user must log in again.
  3. Log in again with standard_user and secret_sauce.
    - expect: The inventory page is accessible and the application starts a valid new session.
