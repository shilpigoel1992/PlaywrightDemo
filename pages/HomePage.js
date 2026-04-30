class HomePage{

    constructor(page){
        this.page=page
        this.menu="//img[@class='oxd-userdropdown-img']"
        this.logout="//a[text()='Logout']"
    }

    async LogoutApplication(page){
        
        await this.page.click(this.menu)
        await this.page.click(this.logout)
    }
}



module.exports=HomePage