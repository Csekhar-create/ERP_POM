# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: example2.spec.ts >> Basic login
- Location: tests\example2.spec.ts:3:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForTimeout: Test timeout of 30000ms exceeded.
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - navigation [ref=e3]:
    - heading [level=3] [ref=e5]:
      - link "QA Practice" [ref=e6] [cursor=pointer]:
        - /url: /
    - list [ref=e7]:
      - listitem [ref=e8]:
        - link "Ecommerce - Login, Add to Cart, Submit order, Logout" [ref=e9] [cursor=pointer]:
          - /url: auth_ecommerce.html
      - listitem [ref=e10]:
        - link "Spot the BUGS CHALLENGE" [ref=e11] [cursor=pointer]:
          - /url: bugs-form.html
      - listitem [ref=e12]:
        - link "GraphQL Testing" [ref=e13] [cursor=pointer]:
          - /url: graphql-testing.html
      - listitem [ref=e14]:
        - link "API Testing" [ref=e15] [cursor=pointer]:
          - /url: api-testing.html
      - listitem [ref=e16]:
        - link "Products List - Shop" [ref=e17] [cursor=pointer]:
          - /url: products_list.html
      - listitem [ref=e18]:
        - link "Intercept API Request" [ref=e19] [cursor=pointer]:
          - /url: fetch-api.html
      - listitem [ref=e20]:
        - link "Visual Testing - GIF Page" [ref=e21] [cursor=pointer]:
          - /url: visual.html
      - listitem [ref=e22]:
        - link "Forms" [ref=e23] [cursor=pointer]:
          - /url: "#homeSubmenu"
      - listitem [ref=e24]:
        - link "Buttons" [ref=e25] [cursor=pointer]:
          - /url: "#pageSubmenu"
      - listitem [ref=e26]:
        - link "New Tab / Window" [ref=e27] [cursor=pointer]:
          - /url: "#browserSubmenu"
      - listitem [ref=e28]:
        - link "Actions" [ref=e29] [cursor=pointer]:
          - /url: "#actionsSubmenu"
      - listitem [ref=e30]:
        - link "Dropdowns" [ref=e31] [cursor=pointer]:
          - /url: dropdowns.html
      - listitem [ref=e32]:
        - link "Iframes" [ref=e33] [cursor=pointer]:
          - /url: iframe.html
      - listitem [ref=e34]:
        - link "Alerts" [ref=e35] [cursor=pointer]:
          - /url: alerts.html
      - listitem [ref=e36]:
        - link "File Upload" [ref=e37] [cursor=pointer]:
          - /url: file-upload.html
      - listitem [ref=e38]:
        - link "Tables" [ref=e39] [cursor=pointer]:
          - /url: web-table.html
      - listitem [ref=e40]:
        - link "Date Pickers" [ref=e41] [cursor=pointer]:
          - /url: calendar.html
      - listitem [ref=e42]:
        - link "Loader" [ref=e43] [cursor=pointer]:
          - /url: loader.html
      - listitem [ref=e44]:
        - link "Pagination" [ref=e45] [cursor=pointer]:
          - /url: pagination.html
    - list [ref=e46]:
      - listitem [ref=e47]:
        - link "RV - Website" [ref=e48] [cursor=pointer]:
          - /url: https://razvanvancea.ro/
      - listitem [ref=e49]:
        - link "Let's connect - LinkedIn" [ref=e50] [cursor=pointer]:
          - /url: https://www.linkedin.com/in/razvanvancea/
      - listitem [ref=e51]:
        - link "Learn with RV - YouTube" [ref=e52] [cursor=pointer]:
          - /url: https://youtube.com/learnwithrv
  - generic [ref=e53]:
    - navigation [ref=e54]:
      - generic [ref=e55]:
        - button [ref=e56] [cursor=pointer]
        - list [ref=e61]:
          - listitem [ref=e62]:
            - link "Home" [ref=e63] [cursor=pointer]:
              - /url: index.html
          - listitem [ref=e64]:
            - link "Contact" [ref=e65] [cursor=pointer]:
              - /url: contact-us.html
          - listitem
    - generic [ref=e66]:
      - heading "Login - Shop" [level=2] [ref=e67]
      - generic [ref=e68]:
        - generic [ref=e69]:
          - generic [ref=e70]: "Please use credentials Email: admin@admin.com Password: admin123"
          - generic [ref=e71]: Email
          - textbox "Email" [ref=e72]:
            - /placeholder: Enter email - insert admin@admin.com
            - text: admin@admin.com
        - generic [ref=e73]:
          - generic [ref=e74]: Password
          - textbox "Password" [active] [ref=e75]:
            - /placeholder: Enter Password - insert admin123
            - text: admin123
        - button "Submit" [ref=e76] [cursor=pointer]
```

# Test source

```ts
  1  | import test from "@playwright/test";
  2  | 
  3  | test('Basic login',async({page})=>{
  4  | await page.goto('https://qa-practice.razvanvancea.ro/auth_ecommerce.html')
  5  | //suspend tool using hard time 
  6  | await page.waitForTimeout(5000) 
  7  | await page.locator('input#email').fill('admin@admin.com')
  8  | await page.waitForTimeout(5000) 
  9  | await page.locator('input.form-control').nth(1).fill('admin123')
> 10 | await page.waitForTimeout(5000) 
     |            ^ Error: page.waitForTimeout: Test timeout of 30000ms exceeded.
  11 | await page.locator("button[type='submit']").first().click({force:true})
  12 | })
  13 | 
  14 | test('Basic login invalid',async({page})=>{
  15 | await page.goto('https://qa-practice.razvanvancea.ro/auth_ecommerce.html')
  16 | //suspend tool using hard time 
  17 | await page.waitForTimeout(5000) 
  18 | await page.locator('input#email').fill('admin@admin.com')
  19 | await page.waitForTimeout(5000) 
  20 | await page.locator('input.form-control').nth(1).fill('admin13')
  21 | await page.waitForTimeout(5000) 
  22 | await page.locator("button[type='submit']").first().click({force:true})
  23 | })
```