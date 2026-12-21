import { AdminLoginPage } from "../pages/AdminLoginPage";
import { SuppliersPage} from "../pages/SuppliersPage";
import { CustomerPage } from "../pages/CustomerPage";
import { AdminLogoutPage } from "../pages/AdminLogoutPage";
import stockData from "../TestData/ERPData.json"
import test from "@playwright/test";
//console.log(stockData)
let login:AdminLoginPage
let sup:SuppliersPage
let cus: CustomerPage
let logout:AdminLogoutPage
test.beforeEach(async({page})=>{
    login = new AdminLoginPage(page)
    await login.Launch_Url(process.env.BASE_URL!)
    await login.ERP_Login(process.env.BASE_USER!,process.env.BASE_PASS!)
})
test.describe('ERP Maodule Management',()=>{
    for (const data of stockData.Suppliers) {
        test(`Multiple Data Suppliers ${data.Suppliername}`,async({page})=>{
            sup = new SuppliersPage(page)
             await sup.fillSupplierDeatils(
                data.Suppliername,
                data.Address,
                data.City,
                data.Country,
                data.ContactPerson,
                data.PhoneNumber,
                data.Email,
                data.MobileNumber,
                data.Notes
            )

        })
    }
})
