# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: MultipleDataJson.spec.ts >> ERP Maodule Management >> Customer Validation undefined
- Location: tests\MultipleDataJson.spec.ts:37:13

# Error details

```
Error: locator.fill: value: expected string, got undefined
```

# Page snapshot

```yaml
- generic [ref=f3e2]:
  - generic [ref=f3e3]:
    - link "Stock Accounting" [ref=f3e6] [cursor=pointer]:
      - /url: .
    - strong [ref=f3e9]: Stock Accounting
    - generic [ref=f3e12]:
      - text: "User Name:"
      - strong [ref=f3e13]: Administrator
      - text: "|"
      - link "Logout" [ref=f3e14] [cursor=pointer]:
        - /url: javascript:void(0);
  - text:                             
  - generic [ref=f3e17]:
    - list [ref=f3e18]:
      - listitem [ref=f3e19]:
        - link "Dashboard" [ref=f3e20] [cursor=pointer]:
          - /url: dashboard.php
      - listitem [ref=f3e21]:
        - link "Stock Items" [ref=f3e22] [cursor=pointer]:
          - /url: a_stock_itemslist.php?cmd=resetall
      - listitem [ref=f3e24]:
        - link "Suppliers" [ref=f3e25] [cursor=pointer]:
          - /url: a_supplierslist.php
      - listitem [ref=f3e26]:
        - link "Purchases" [ref=f3e27] [cursor=pointer]:
          - /url: a_purchaseslist.php?cmd=resetall
      - listitem [ref=f3e28]:
        - link "Customers" [ref=f3e29] [cursor=pointer]:
          - /url: a_customerslist.php
      - listitem [ref=f3e30]:
        - link "Sales" [ref=f3e31] [cursor=pointer]:
          - /url: a_saleslist.php?cmd=resetall
      - listitem [ref=f3e32]:
        - link "Outstandings" [ref=f3e33] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=f3e35]:
        - link "Administrator" [ref=f3e36] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=f3e38]:
        - link " Help (Categories)" [ref=f3e39] [cursor=pointer]:
          - /url: help_categorieslist.php
          - generic [ref=f3e40]: 
          - text: Help (Categories)
        - text:   
      - listitem [ref=f3e42]:
        - link " Settings" [ref=f3e43] [cursor=pointer]:
          - /url: "#"
          - generic [ref=f3e44]: 
          - text: Settings
        - text:          
      - listitem [ref=f3e46]:
        - link " Logout" [ref=f3e47] [cursor=pointer]:
          - /url: logout.php
          - generic [ref=f3e48]: 
          - text: Logout
    - list
  - generic [ref=f3e51]:
    - generic [ref=f3e52]:
      - list [ref=f3e53]:
        - listitem [ref=f3e54]:
          - link "" [ref=f3e55] [cursor=pointer]:
            - /url: index.php
        - listitem [ref=f3e57]:
          - text: /
          - link "Customers" [ref=f3e58] [cursor=pointer]:
            - /url: a_customerslist.php
        - listitem [ref=f3e59]: / Add
        - link "" [ref=f3e60] [cursor=pointer]:
          - /url: javascript:void(0);
      - generic [ref=f3e63]:
        - generic [ref=f3e64] [cursor=pointer]:
          - radio "en" [checked]
          - text: en
        - generic [ref=f3e65] [cursor=pointer]:
          - radio "id"
          - text: id
    - generic [ref=f3e67]:
      - generic [ref=f3e68]:
        - generic [ref=f3e69]:
          - generic [ref=f3e70]: Customer Number *
          - textbox "Customer Number *" [active] [ref=f3e74]:
            - /placeholder: ""
            - text: Customer-00000002028
        - generic [ref=f3e75]:
          - generic [ref=f3e76]: Customer Name *
          - textbox "Customer Name *" [ref=f3e80]:
            - /placeholder: Customer Name
        - generic [ref=f3e81]:
          - generic [ref=f3e82]: Address *
          - textbox "Address *" [ref=f3e86]:
            - /placeholder: Address
        - generic [ref=f3e87]:
          - generic [ref=f3e88]: City *
          - textbox "City *" [ref=f3e92]:
            - /placeholder: City
        - generic [ref=f3e93]:
          - generic [ref=f3e94]: Country *
          - textbox "Country *" [ref=f3e98]:
            - /placeholder: Country
        - generic [ref=f3e99]:
          - generic [ref=f3e100]: Contact Person *
          - textbox "Contact Person *" [ref=f3e104]:
            - /placeholder: Contact Person
        - generic [ref=f3e105]:
          - generic [ref=f3e106]: Phone Number *
          - textbox "Phone Number *" [ref=f3e110]:
            - /placeholder: Phone Number
        - generic [ref=f3e111]:
          - generic [ref=f3e112]: Email *
          - textbox "Email *" [ref=f3e116]:
            - /placeholder: Email
        - generic [ref=f3e117]:
          - generic [ref=f3e118]: Mobile Number *
          - textbox "Mobile Number *" [ref=f3e122]:
            - /placeholder: Mobile Number
        - generic [ref=f3e123]:
          - generic [ref=f3e124]: Notes *
          - textbox "Notes *" [ref=f3e128]:
            - /placeholder: Notes
      - generic [ref=f3e130]:
        - button "Add" [ref=f3e131] [cursor=pointer]
        - button "Cancel" [ref=f3e132] [cursor=pointer]
  - generic [ref=f3e134]:
    - text: ©2015
    - link "Masino Sinaga" [ref=f3e135] [cursor=pointer]:
      - /url: http://www.ilovephpmaker.com
    - text: . All rights reserved. |
    - link "Terms and Conditions" [ref=f3e136] [cursor=pointer]:
      - /url: javascript:void(0);
    - text: "|"
    - link "About Us" [ref=f3e137] [cursor=pointer]:
      - /url: javascript:void(0);
    - text: "|"
    - link "Back to Top" [ref=f3e138] [cursor=pointer]:
      - /url: javascript:void(0);
```

# Test source

```ts
  1  | import { expect, Locator, Page } from "@playwright/test"
  2  | 
  3  | export class CustomerPage{
  4  |          readonly page:Page
  5  |          readonly ClickCustomer : Locator
  6  |          readonly Click_AddIcon : Locator
  7  |          readonly CaptureCustomerNum :Locator
  8  |          readonly EntercustomerName: Locator
  9  |          readonly EnterAddress :Locator
  10 |          readonly EnterCity :Locator
  11 |          readonly EnterCountry:Locator
  12 |          readonly EnterCperson: Locator
  13 |          readonly EnterPnumber: Locator
  14 |          readonly EnterEmail :Locator
  15 |          readonly EnterMnunber :Locator
  16 |          readonly EnterNotes: Locator
  17 |          readonly ClickAddBtn :Locator
  18 |          readonly ClickConfirmOk : Locator
  19 |          readonly ClickAlertOk :Locator
  20 |          readonly ClickSearchPanel : Locator
  21 |          readonly EnterSearchText :Locator
  22 |          readonly ClickSearchBtn : Locator
  23 |          readonly WebTable :Locator
  24 |          constructor(page:Page)
  25 |          {
  26 |         this.page= page
  27 |         this.ClickCustomer = page.locator('#mi_a_customers')
  28 |         this.Click_AddIcon = page.locator("a[data-caption='Add']").last()
  29 |         this.CaptureCustomerNum = page.locator('#x_Customer_Number')
  30 |         this.EntercustomerName = page.getByPlaceholder('Customer Name')
  31 |         this.EnterAddress = page.getByPlaceholder('Address')
  32 |         this.EnterCity = page.getByPlaceholder('City')
  33 |         this.EnterCountry = page.getByPlaceholder('Country')
  34 |         this.EnterCperson = page.getByPlaceholder('Contact Person')
  35 |         this.EnterPnumber = page.getByPlaceholder('Phone Number')
  36 |         this.EnterEmail = page.getByPlaceholder('Email')
  37 |         this.EnterMnunber = page.getByPlaceholder('Mobile Number')
  38 |         this.EnterNotes = page.getByPlaceholder('Notes')
  39 |         this.ClickAddBtn = page.getByRole('button',{name:'Add'})
  40 |         this.ClickConfirmOk = page.getByText('OK!').last()
  41 |         this.ClickAlertOk = page.locator("button.ajs-button.btn.btn-primary")
  42 |         this.ClickSearchPanel = page.locator("button.btn.btn-default.ewSearchToggle")
  43 |         this.EnterSearchText = page.getByPlaceholder('Search')
  44 |         this.ClickSearchBtn = page.locator('#btnsubmit')
  45 |         this.WebTable = page.locator(".table.ewTable tbody tr:nth-child(1) td:nth-child(5) div span span")
  46 | 
  47 |          }
  48 |          //method for filling cusrtomer form
  49 |          async fillCustomerDetails(cname:string,address:string,city:string,country:string,
  50 |             cperson:string,pnumber:string,email:string,mnumber:string,notes:string)
  51 |          {
  52 |             await this.ClickCustomer.waitFor()
  53 |             await this.ClickCustomer.click()
  54 |             await this.Click_AddIcon.waitFor()
  55 |             await this.Click_AddIcon.click()
  56 |             await this.CaptureCustomerNum.waitFor()
  57 |             //capture customer number
  58 |             const Exp_Num = await this.CaptureCustomerNum.inputValue()
  59 |             await this.EntercustomerName.fill(cname)
  60 |             await this.EnterAddress.fill(address)
  61 |             await this.EnterCity.fill(city)
> 62 |             await this.EnterCountry.fill(country)
     |                                  ^ Error: locator.fill: value: expected string, got undefined
  63 |             await this.EnterCperson.fill(cperson)
  64 |             await this.EnterPnumber.fill(pnumber)
  65 |             await this.EnterEmail.fill(email)
  66 |             await this.EnterMnunber.fill(mnumber)
  67 |             await this.EnterNotes.fill(notes)
  68 |             await this.ClickAddBtn.click()
  69 |             await this.ClickConfirmOk.waitFor()
  70 |             await this.ClickConfirmOk.click()
  71 |             await this.ClickAlertOk.waitFor()
  72 |             await this.ClickAlertOk.click()
  73 |            // await this.EnterSearchText.waitFor()
  74 |             if(!this.EnterSearchText.isVisible())
  75 |                      
  76 |                         //click search panel if it is not visible
  77 |                         await this.ClickSearchPanel.waitFor()
  78 |                         await this.ClickSearchPanel.click()
  79 |                         await this.EnterSearchText.clear()
  80 |                         //enter supplier number which we captured
  81 |                         await this.EnterSearchText.fill(Exp_Num)
  82 |                         await this.ClickSearchBtn.click()
  83 |                      
  84 |                      //capture supplier number from table
  85 |                      const Act_Num = await this.WebTable.textContent()
  86 |                      console.log(`Customer Number Found In Table ${Exp_Num}   ${Act_Num}`)
  87 |                       expect(Act_Num).toContain(Exp_Num)
  88 |             
  89 | 
  90 |          }
  91 | }
  92 | 
```