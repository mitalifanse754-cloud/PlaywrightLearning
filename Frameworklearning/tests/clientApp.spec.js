const { test, expect } = require('@playwright/test');
const { log } = require('node:console');
const { waitForDebugger } = require('node:inspector');
const { text } = require('node:stream/consumers');
const { POManager } = require('../PageObjects/PoManager')




test("Add to cart item", async ({ page }) => {
  const productName = "ZARA COAT 3";
  const useremail = 'comsecmatrix10@gmail.com';
  const password = 'Matrix@123';


  const poManager = new POManager(page, productName) // Create object for the POManager to avoid to create mulitple object and call method with the single object
  const loginpage = poManager.getLoginPage(useremail, password)

  await loginpage.navigateTo() //navigate to url
  await loginpage.loginUser(useremail, password)//login with user
  //----Wait for the Page Load and network Idle as there is so many items/Images 

  //--Wait for the First Item gets Loaded so that can be async with the next action 
  const dashboardpage = poManager.getDashboardpage() //call method from POManager and on dashboard page 
  await dashboardpage.searchProducttoAddToCart(productName)//serarch for the desired product and add to cart and navigate to view cart page

  const mycartpage = poManager.getmycartpage() // after adding product verify added correct product and click checkout
  await mycartpage.checkoutitem()

  const getorderplacePage = poManager.getorderplacedpage() // after adding product verify added correct product and click checkout
    // To compare coorect order placed take OrderID and validate from the ordered items
  //Take OrderId
  const takenOrderID = await getorderplacePage.orderplace(useremail)
  //console.log(takenOrderID);
  const orderhistorypage = poManager.getOrderdetails() // after adding product verify added correct product and click checkout
  await orderhistorypage.validateorderplace(takenOrderID)

}
);