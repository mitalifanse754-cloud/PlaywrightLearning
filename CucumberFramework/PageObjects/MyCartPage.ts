import { Page,expect,Locator } from "@playwright/test"



export class MyCartPage {
    page : Page
    orderlist:Locator
    checkoutButton:Locator


    constructor(page:Page) {
        this.page=page
        this.orderlist = page.locator("div li")
        this.checkoutButton = page.locator("text=Checkout")
    }

    getproductLocator(productname:string){
      return this.page.locator("h3", { hasText: productname });
    }
    async checkoutitem(productname:string) {
        await this.orderlist.first().waitFor();
        const value = await expect(this.getproductLocator(productname)).toBeVisible();
        await this.checkoutButton.click();

    }
}

//module.exports = { MyCartPage }