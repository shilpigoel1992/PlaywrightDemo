const{test,expect}=require("@playwright/test")

test("Keyboard Events",async function({page}){

    await page.goto("http://google.com")

    await page.locator("//textarea[@name='q']").focus()

    await page.keyboard.type("Mukesh otwani")

    await page.keyboard.press("ArrowDown")

    await page.keyboard.down("Enter")
})