const{test,expect}=require("@playwright/test")

test("INvalid credentional",async function({page}){

        await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

        await page.getByPlaceholder("username").fill("Admin")
        await page.getByPlaceholder("password").fill("Admin")
        await page.locator("//button[@type='submit']").click()

        const message = await page.locator("//p[@class='oxd-text oxd-text--p oxd-alert-content-text']").textContent()
        expect(message.includes("Invalid")).toBeTruthy()
})