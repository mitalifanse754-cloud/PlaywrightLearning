
import { LoginPage } from './LoginPage';
import { DashboardPage } from './DashboardPage'
import { MyCartPage } from './MyCartPage';
import { PlaceOrderpage } from './PlaceorderPage';
import { OrderHistoryPage } from './OrderHistoryPage.';
import { Page } from '@playwright/test';

export class POManager {
    page: Page
    loginpage: LoginPage
    dashboardpage: DashboardPage
    myCartPage: MyCartPage
    orderplacedpage: PlaceOrderpage
    orderHistoryPage: OrderHistoryPage

    constructor(page:Page, productname:string) {
        this.page = page
        this.loginpage = new LoginPage(this.page)
        this.dashboardpage = new DashboardPage(this.page)
        this.myCartPage = new MyCartPage(this.page, productname)
        this.orderplacedpage = new PlaceOrderpage(this.page)
        this.orderHistoryPage = new OrderHistoryPage(this.page)
    }

    getLoginPage() {
        return this.loginpage
    }

    getDashboardpage() {
        return this.dashboardpage
    }

    getmycartpage() {
        return this.myCartPage
    }

    getorderplacedpage() {
        return this.orderplacedpage
    }

    getOrderdetails() {
        return this.orderHistoryPage
    }

}
//module.exports = { POManager }