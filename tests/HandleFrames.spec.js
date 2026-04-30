const{test,expect} = require("@playwright/test")

test("Handle Frames",async function({page}){

    page.goto("https://docs.oracle.com/javase/8/docs/api/")

    const iframe = page.frameLocator("//frame[@name='packageFrame']")


    await iframe.getByRole('link', { name: 'AbstractAnnotationValueVisitor7' }).click();


    await page.pause()

})