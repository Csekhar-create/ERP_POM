# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ERPSingleData.spec.ts >> ERP Invntory Modules >> Supplier With Single data
- Location: tests\ERPSingleData.spec.ts:24:21

# Error details

```
TypeError: login.Launch_url is not a function
```

```
Test timeout of 30000ms exceeded while running "afterEach" hook.
```

# Test source

```ts
  1  | import { AdminLoginPage } from "../pages/AdminLoginPage";
  2  | import { SuppliersPage } from "../pages/SuppliersPage";
  3  | import { CustomerPage } from "../pages/CustomerPage";
  4  | import { AdminLogoutPage } from "../pages/AdminLogoutPage";
  5  | import test from "@playwright/test";
  6  | let login:AdminLoginPage
  7  | let logout:AdminLogoutPage
  8  | let sup :SuppliersPage
  9  | let cus:CustomerPage
  10 | test.beforeEach(async({page})=>{
  11 |     login = new AdminLoginPage(page)
  12 |     //call for launch url
  13 |     await login.Launch_url  (process.env.BASE_URL!)
  14 |     //call for login method
  15 |     await login.ERP_Login(process.env.BASE_USER!,process.env.BASE_PASS!)
  16 | })
  17 | test.describe('ERP Invntory Modules',()=>{
  18 |     //first test supplier
  19 |     test('Supplier With Single data',async({page})=>{
  20 |         sup = new SuppliersPage(page)
  21 |         await sup.fillSupplierDeatils('John','USA','London','USA','Qedge','98765','John@gmail.com','8767564','New Supplier')
  22 |     })
  23 |     test('Customer with Single Data',async({page})=>{
  24 |         cus = new CustomerPage(page)
  25 |         await cus.fillCustomerDetails('Ramu','Ameerpet','Hyderabad','India','Ranga','876543','Test@gmail.com','654321','Iam New Customer')
  26 |     })
  27 | 
  28 | })
  29 | test.afterEach(async({page})=>{
  30 |     logout = new AdminLogoutPage(page)
  31 |     await logout.ERP_Logout()
  32 | })
     |               ^ Test timeout of 30000ms exceeded while running "afterEach" hook.
```