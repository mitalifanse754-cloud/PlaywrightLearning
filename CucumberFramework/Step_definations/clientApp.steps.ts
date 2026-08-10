import { Given, When, Then } from '@cucumber/cucumber'
import { POManager } from '../PageObjects/PoManager';





Given('Login to the Client App with {string} and {string}', async function (useremail, password) {
    // Write code here that turns the phrase above into concrete actions
    this.pomanager = new POManager(this.page)
    const loginpage = this.pomanager.getLoginPage()

    await loginpage.navigateTo() //navigate to url
    await loginpage.loginUser(useremail, password)//login with user
});

When('Add {string} to the item List', async function (productName) {
    // Write code here that turns the phrase above into concrete actions

    const dashboardpage = this.pomanager.getDashboardpage() //call method from POManager and on dashboard page 
    await dashboardpage.searchProducttoAddToCart(productName)//serarch for the desired product and add to cart and navigate to view cart page

});

Then('Verify the item {string} added to the cart', async function (productName) {
    // Write code here that turns the phrase above into concrete actions

    const mycartpage = this.pomanager.getmycartpage() // after adding product verify added correct product and click checkout
    await mycartpage.checkoutitem(productName)
});

When('Enter the valid details and checkout', async function () {
    // Write code here that turns the phrase above into concrete actions

    this.getorderplacePage = this.pomanager.getorderplacedpage() // after adding product verify added correct product and click checkout
    // To compare coorect order placed take OrderID and validate from the ordered items
    //Take OrderId

});

Then('validate the Order present in orderhistory page', async function (useremail) {
    // Write code here that turns the phrase above into concrete actions
    const pomanager = new POManager(this.page)
    const orderhistorypage = pomanager.getOrderdetails() // after adding product verify added correct product and click checkout
    const takenOrderID = await this.getorderplacePage.orderplace(useremail)
    await orderhistorypage.validateorderplace(takenOrderID)
});