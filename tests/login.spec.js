const{test,expect}=require("@playwright/test")

test("My first script for ORangeHRM",async function({page}){

    //---Testing login of application from Azure Pull request-----------

    await page .goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await page.getByPlaceholder("username").fill("Admin")
    await page.getByPlaceholder("password").fill("admin123")
    await page.locator("//button[@type='submit']").click()

    await expect(page).toHaveURL(/dashboard/)

    await page.getByAltText("profile picture").first().click()

    await page.getByText("Logout").click()
   
})