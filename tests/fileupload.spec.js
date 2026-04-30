const{test,expect} = require("@playwright/test")

test("File upload",async function({page}){
    await page.goto("https://the-internet.herokuapp.com/upload")

    await page.wai

    await page.locator("#file-upload").setInputFiles("/Users/shilpigoel7720/Documents/PMP/Bottom\ Up\ Estimating.pdf ")

    await page.locator("#file-submit").click()

    expect(await page.locator("//h3")).toHaveText("File Uploaded!")
})