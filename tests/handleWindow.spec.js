const{test,expect}=require("@playwright/test")
const { promises } = require("node:dns")
const { normalize } = require("node:path")

test('Handle windows',async function({browser}){

       const context = await browser.newContext()

        const page = await context.newPage()

        await page.goto("https://freelance-learn-automation.vercel.app/login")

        const [newPage] = await Promise.all([
            context.waitForEvent("page"),
            page.locator("//*[@id='login_container']/div/div/a[4]").click()

        ])


       await  newPage.waitForTimeout(3000)

        await newPage.locator("//input[@name='email'](2)").fill("shilpigoel1992@gmail.com")

        await newPage.waitForTimeout(3000)

        await newPage.close()


        await page.locator('#email1').fill("admin@gmail.com")

        await page.waitForTimeout(3000)

})