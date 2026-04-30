const{test,expect}=require("@playwright/test")

test.skip("Handle Alert",async function({page}){

await page.goto("https://the-internet.herokuapp.com/javascript_alerts")

page.on('dialog',async(d)=>{

    expect(d.type()).toContain("alert")

    expect(d.message()).toContain("I am a JS Alert")

    await d.accept()
})

await page.locator("//button[text()='Click for JS Alert']").click()
})



test("Handle Confirm Box",async function({page}){

await page.goto("https://the-internet.herokuapp.com/javascript_alerts")

page.on('dialog',async(dialogConfirm)=>{

    expect(dialogConfirm.type()).toContain("confirm")

    expect(dialogConfirm.message()).toContain("I am a JS Confirm")

    await dialogConfirm.dismiss()
})

await page.locator("//button[text()='Click for JS Confirm']").click()
})



test("Handle Prompt Box",async function({page}){

await page.goto("https://the-internet.herokuapp.com/javascript_alerts")

page.on('dialog',async(pro)=>{

    expect(pro.type()).toContain("prompt")

    expect(pro.message()).toContain("I am a JS prompt")

    await pro.accept("Hello Shilpi")

})

await page.locator("//button[text()='Click for JS Prompt']").click()

await page.waitForTimeout(2000)

await expect(page.locator('#result')).toContainText('Shilpi')
})