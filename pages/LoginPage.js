const{expect}=require("@playwright/test")
class LoginPage{


    constructor(page){
            this.page=page
            this.username="//*[@placeholder='Username']"
            this.password="//*[@placeholder='Password']"
            this.submit="//button[text()=' Login ']"
            this.footerhead="//p[text()='OrangeHRM OS 5.8']"
    }


    async verifyHeader(){

        await expect(this.page.locate(this.footerhead).toBeVisible())

    }

    async loginToApplication(user,pass){

        await this.page.fill(this.username,user)
        await this.page.fill(this.password,pass)
        await this.page.click(this.submit)
        await this.page.pause()
    }

    }

    module.exports=LoginPage
