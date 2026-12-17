# Sauce Demo Core User Operations Test Plan

## Application Overview

Six independent end-user scenarios for the Sauce Demo ecommerce application (https://www.saucedemo.com/), covering authentication, catalog browsing, cart management, checkout information validation, order placement, and logout. Start every scenario in a fresh browser session with no authenticated user or cart state. The public login screen lists standard_user and the shared password secret_sauce; use these demo credentials only.

## Test Scenarios

### 1. Core shopping operations

**Seed:** `tests/seed.spec.ts`

#### 1.1. Sign in and handle invalid credentials

**File:** `tests/saucedemo/login.spec.ts`

**Steps:**
  1. Start in a fresh browser session and navigate to https://www.saucedemo.com/.
    - expect: The Swag Labs login form is displayed with Username, Password, and Login controls.
  2. Enter an unrecognized username and the displayed demo password secret_sauce, then select Login.
    - expect: Authentication is rejected and an actionable login error is displayed; the user remains on the login screen.
  3. Replace the credentials with standard_user and secret_sauce, then select Login.
    - expect: The user is authenticated and the Products catalog is displayed.
    - expect: The cart is initially empty.

#### 1.2. Browse products, sort the catalog, and inspect an item

**File:** `tests/saucedemo/browse-products.spec.ts`

**Steps:**
  1. Start in a fresh browser session, sign in with standard_user / secret_sauce, and open the Sort products control.
    - expect: The catalog shows six products and sorting choices for name ascending/descending and price ascending/descending.
  2. Choose Price (low to high).
    - expect: Products are ordered by ascending price, beginning with Sauce Labs Onesie ($7.99), Sauce Labs Bike Light ($9.99), and the $15.99 shirts.
  3. Open the Sauce Labs Backpack product details.
    - expect: The detail page shows Sauce Labs Backpack, its product description, and the $29.99 price.
    - expect: An Add to cart action and a Back to products action are available.
  4. Select Back to products.
    - expect: The product catalog is shown again and remains usable.

#### 1.3. Add, review, and remove products in the cart

**File:** `tests/saucedemo/cart-management.spec.ts`

**Steps:**
  1. Start in a fresh browser session, sign in with standard_user / secret_sauce, and add Sauce Labs Backpack from the catalog.
    - expect: The cart badge shows one item and the product action changes to Remove.
  2. Add Sauce Labs Bike Light and open the cart.
    - expect: The cart badge shows two items.
    - expect: The cart lists the Backpack and Bike Light with quantity 1 each.
  3. Use Continue Shopping, then remove the Backpack from the catalog.
    - expect: The Backpack action changes back to Add to cart.
    - expect: The cart badge reflects one remaining item.
  4. Open the cart again.
    - expect: Only Sauce Labs Bike Light remains in the cart with quantity 1.
    - expect: Continue Shopping and Checkout actions are available.

#### 1.4. Validate required checkout information and review the order

**File:** `tests/saucedemo/checkout-validation.spec.ts`

**Steps:**
  1. Start in a fresh browser session, sign in with standard_user / secret_sauce, add Sauce Labs Backpack, open the cart, and select Checkout.
    - expect: The Checkout: Your Information form displays First Name, Last Name, and Zip/Postal Code fields.
  2. Leave all fields blank and select Continue.
    - expect: Checkout does not advance and an error indicates that First Name is required.
  3. Enter Alex as First Name, Tester as Last Name, and 10001 as Zip/Postal Code, then select Continue.
    - expect: The Checkout: Overview page is displayed with the Backpack listed at $29.99.
    - expect: Payment Information, shipping information, item total, tax, and total are displayed.
    - expect: For this single-item order, item total is $29.99, tax is $2.40, and total is $32.39.

#### 1.5. Place an order and verify confirmation

**File:** `tests/saucedemo/place-order.spec.ts`

**Steps:**
  1. Start in a fresh browser session, sign in with standard_user / secret_sauce, add Sauce Labs Backpack, and proceed through checkout using Alex Tester and postal code 10001.
    - expect: The order overview lists the Backpack and shows the calculated order totals.
  2. Select Finish.
    - expect: The Checkout: Complete! page displays Thank you for your order! and the dispatch confirmation message.
    - expect: The cart is empty.
    - expect: A Back Home action is available.
  3. Select Back Home.
    - expect: The Products catalog is displayed and no prior cart items are present.

#### 1.6. Log out and block access to authenticated pages

**File:** `tests/saucedemo/logout.spec.ts`

**Steps:**
  1. Start in a fresh browser session, navigate to https://www.saucedemo.com/, and sign in with standard_user / secret_sauce.
    - expect: The Products catalog is displayed and the user is authenticated.
  2. Open the navigation menu and select Logout.
    - expect: The user is returned to the Swag Labs login page.
    - expect: The Username and Password fields are available and blank.
  3. Navigate directly to https://www.saucedemo.com/inventory.html after logout.
    - expect: The user is redirected to the login page instead of seeing the product catalog.
