const{test,expect} = require("@playwright/test")

test("MouseHover Test",async function({page}){

    page.goto("https://freelance-learn-automation.vercel.app/login")

    await page.getByPlaceholder("Enter Email").fill("admin@email.com")
    await page.getByPlaceholder("Enter Password").fill("admin@123")
    await page.getByRole("button",{name:"Sign in"}).click()

    await page.getByRole("button",{name:"Cart"}).hover()
})