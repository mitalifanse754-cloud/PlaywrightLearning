import { Locator, Page } from "@playwright/test"

export class LoginPage {
    
    page:Page
    userid:Locator
    password:Locator
    loginbutton:Locator

    constructor(page:Page) {
        this.page = page
        this.userid = page.locator('[id="userEmail"]')
        this.password = page.locator('[id="userPassword"]')
        this.loginbutton = page.locator('[id="login"]')
    }
    // Create the Login User method in the class 
    async loginUser(useremail:string, password:string) {

        await this.userid.fill(useremail);
        await this.password.fill(password);
        await this.loginbutton.click();
        await this.page.waitForLoadState('networkidle');
    }
    // Create the navigateto page method in the class
    async navigateTo() {
        await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    }
}


// Export class to use it globally
//module.exports = { LoginPage };