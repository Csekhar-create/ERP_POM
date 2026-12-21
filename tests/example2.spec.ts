import test from "@playwright/test";

test('Basic login',async({page})=>{
await page.goto('https://qa-practice.razvanvancea.ro/auth_ecommerce.html')
//suspend tool using hard time 
await page.waitForTimeout(5000) 
await page.locator('input#email').fill('admin@admin.com')
await page.waitForTimeout(5000) 
await page.locator('input.form-control').nth(1).fill('admin123')
await page.waitForTimeout(5000) 
await page.locator("button[type='submit']").first().click({force:true})
})

test('Basic login invalid',async({page})=>{
await page.goto('https://qa-practice.razvanvancea.ro/auth_ecommerce.html')
//suspend tool using hard time 
await page.waitForTimeout(5000) 
await page.locator('input#email').fill('admin@admin.com')
await page.waitForTimeout(5000) 
await page.locator('input.form-control').nth(1).fill('admin13')
await page.waitForTimeout(5000) 
await page.locator("button[type='submit']").first().click({force:true})
})