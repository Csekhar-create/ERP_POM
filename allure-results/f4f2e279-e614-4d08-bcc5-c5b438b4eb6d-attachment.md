# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ERPSingleData.spec.ts >> ERP Invntory Module >> Customer with single Data
- Location: tests\ERPSingleData.spec.ts:23:9

# Error details

```
Error: page.goto: url: expected string, got undefined
```

```
Error: locator.waitFor: Target page, context or browser has been closed
Call log:
  - waiting for locator('#mi_logout') to be visible

```

# Test source

```ts
  1  | import { Locator, Page } from "@playwright/test";
  2  | 
  3  | export class AdminLogoutPage{
  4  |     page :Page
  5  |     readonly logout : Locator
  6  | 
  7  |     constructor(page:Page)
  8  |     {
  9  |         this.page = page
  10 |         this.logout = page.locator('#mi_logout')
  11 |     }
  12 |     //method for logout
  13 |     async ERP_Logout()
  14 |     {
> 15 |         await this.logout.waitFor()
     |                           ^ Error: locator.waitFor: Target page, context or browser has been closed
  16 |         await this.logout.click()
  17 |     }
  18 | }
```