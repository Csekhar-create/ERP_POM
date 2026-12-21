# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ERPSingleData.spec.ts >> ERP Invntory Module >> supplier with Single data
- Location: tests\ERPSingleData.spec.ts:19:9

# Error details

```
Error: page.goto: url: expected string, got undefined
```

```
Test timeout of 30000ms exceeded while running "afterEach" hook.
```

# Test source

```ts
  1  | import { AdminLoginPage } from "../pages/AdminLoginPage";
  2  | import { SupplierPage } from "../pages/SuppliersPage";
  3  | import { CustomerPage } from "../pages/CustomerPage";
  4  | import { AdminLogoutPage } from "../pages/AdminLogoutPage";
  5  | import test from "@playwright/test";
  6  | let login:AdminLoginPage
  7  | let logout:AdminLogoutPage
  8  | let sup:SupplierPage
  9  | let cus:CustomerPage
  10 | test.beforeEach(async({page})=>{
  11 |     login = new AdminLoginPage(page)
  12 |     //call for launch url
  13 |     await login.Launch_url(process.env.BASE_URL!)
  14 |     // call for login method 
  15 |     await login.ERP_Login(process.env.BASE_USER!,process.env.BASE_PASS!)
  16 | })
  17 | test.describe('ERP Invntory Module',()=>{
  18 |     //first test supplier
  19 |     test('supplier with Single data',async({page})=>{
  20 |         sup = new SupplierPage(page)
  21 |         await sup.fillSupplierDetails('John','USA','London','USA','Qedge','843933','John@gmail.com','986643433','New Supplier')
  22 |     })
  23 |     test('Customer with single Data',async({page})=>{
  24 |         cus = new CustomerPage(page)
  25 |         await cus.fillCustomerDetails('Ramu','Ameerpet','Hyderabad','India','Ranga','876543','Test@gmail.com','654321','Iam New Customer')
  26 |     })
  27 | })
> 28 | test.afterEach(async({page})=>{
     |      ^ Test timeout of 30000ms exceeded while running "afterEach" hook.
  29 |     logout = new AdminLogoutPage(page)
  30 |     await logout.ERP_Logout()
  31 | })
```