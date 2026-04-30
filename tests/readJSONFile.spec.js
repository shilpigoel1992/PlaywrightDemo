const{test,expect} = require("@playwright/test")

//const testData = JSON.parse(JSON.stringify(require("../testdata.json")))
//const testData = require("../testdata.json")

//const testData = JSON.parse(JSON.stringify(require("../testLogin.json")))

// test("DataRead",async function({page}){

// await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

// await page.getByPlaceholder("Username").fill(testData.username)

// await page.getByPlaceholder("Password").fill(testData.password)

// await page.waitForTimeout(3000)
// console.log(testData.username)

// console.log(testData.address.city)

//})


const testData = require("../testLogin.json")


test.describe("Data Driven Login Test",function(){

    for(const data of testData){

        test.describe(`Login with user ${data.id}`,function(){

                test("Data Driven Test",async function({page}){

                // await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

                // await page.getByPlaceholder("Username").fill(data.username)

                // await page.getByPlaceholder("Password").fill(data.password)
                        console.log(data.username)
                        console.log(data.password)

})

        })
    }

})


