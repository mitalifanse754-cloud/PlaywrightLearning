const { test } = require('@playwright/test');
const { expect } = require('@playwright/test');
const { log } = require('node:console');
const { waitForDebugger } = require('node:inspector');
const { text, json } = require('node:stream/consumers');
const { POManager } = require('../PageObjects/PoManager');
const { config } = require('node:process');
const dataset = JSON.parse(JSON.stringify((require('../testData/PackageTestdata.json')))); //Impot JSOn file for Testdata and Data Parsing using JSON function 
const {test:customtest}  = require('../testData/base_test') //import testdata file and use as customtest

//JSON file parameter data parsing , we need to first convert in string , then in to Object
//json -> String -> JS Object

test.describe.configure({mode:'serial'}); // To run Playwright test in serial Order if tests are interdependent


for (const data of dataset) {
  test(`Add to cart item ${data.productName} `, async ({ page }) => { // test will run in parallel so add mode to run serial and data parameterisation is done for Productname

    const poManager = new POManager(page, data.productName) // Create object for the POManager to avoid to create mulitple object and call method with the single object
    const loginpage = poManager.getLoginPage(data.useremail, data.password)

    await loginpage.navigateTo() //navigate to url
    await loginpage.loginUser(data.useremail, data.password)//login with user
    //----Wait for the Page Load and network Idle as there is so many items/Images 

    //--Wait for the First Item gets Loaded so that can be async with the next action 
    const dashboardpage = poManager.getDashboardpage() //call method from POManager and on dashboard page 
    await dashboardpage.searchProducttoAddToCart(data.productName)//serarch for the desired product and add to cart and navigate to view cart page

    const mycartpage = poManager.getmycartpage() // after adding product verify added correct product and click checkout
    await mycartpage.checkoutitem()

    const getorderplacePage = poManager.getorderplacedpage() // after adding product verify added correct product and click checkout
    // To compare coorect order placed take OrderID and validate from the ordered items
    //Take OrderId
    const takenOrderID = await getorderplacePage.orderplace(data.useremail)
    //console.log(takenOrderID);
    const orderhistorypage = poManager.getOrderdetails() // after adding product verify added correct product and click checkout
    await orderhistorypage.validateorderplace(takenOrderID)

  }

  );
}

customtest('Add to cart item productName ', async ({ page,ordertestdata }) => { 

    const poManager = new POManager(page, ordertestdata.productName) // Create object for the POManager to avoid to create mulitple object and call method with the single object
    const loginpage = poManager.getLoginPage(ordertestdata.useremail, ordertestdata.password)

    await loginpage.navigateTo() //navigate to url
    await loginpage.loginUser(ordertestdata.useremail, ordertestdata.password)//login with user
    //----Wait for the Page Load and network Idle as there is so many items/Images 

    //--Wait for the First Item gets Loaded so that can be async with the next action 
    const dashboardpage = poManager.getDashboardpage() //call method from POManager and on dashboard page 
    await dashboardpage.searchProducttoAddToCart(ordertestdata.productName)//serarch for the desired product and add to cart and navigate to view cart page

    const mycartpage = poManager.getmycartpage() // after adding product verify added correct product and click checkout
    await mycartpage.checkoutitem()

    const getorderplacePage = poManager.getorderplacedpage() // after adding product verify added correct product and click checkout
    // To compare coorect order placed take OrderID and validate from the ordered items
    //Take OrderId
    const takenOrderID = await getorderplacePage.orderplace(ordertestdata.useremail)
    //console.log(takenOrderID);
    const orderhistorypage = poManager.getOrderdetails() // after adding product verify added correct product and click checkout
    await orderhistorypage.validateorderplace(takenOrderID)

  }

  );