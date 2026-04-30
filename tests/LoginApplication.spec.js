const{test,expect}=require("@playwright/test")
const LoginPage=require("../pages/LoginPage")
const HomePage = require("../pages/HomePage")


test("Login Application",async function({page}) {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    const Lg =new LoginPage(page)

   await Lg.loginToApplication("Admin","admin123")

   //await Lg.verifyHeader()

   const hm = new HomePage(page)

   await hm.LogoutApplication()    





})