class LoginPage {
    constructor(page) {
        this.page = page
        this.userid = page.locator('[id="userEmail"]')
        this.password = page.locator('[id="userPassword"]')
        this.loginbutton = page.locator('[id="login"]')
    }
    // Create the Login User method in the class 
    async loginUser(useremail, password) {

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
module.exports = { LoginPage };