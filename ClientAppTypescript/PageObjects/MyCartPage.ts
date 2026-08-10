import { Page,expect,Locator } from "@playwright/test"



export class MyCartPage {
    page : Page
    orderlist:Locator
    selectitem:Locator
    checkoutButton:Locator


    constructor(page:Page, productname:string) {
        this.page=page
        this.orderlist = page.locator("div li")
        this.selectitem = page.locator("h3", { hasText: productname })
        this.checkoutButton = page.locator("text=Checkout")
    }

    async checkoutitem() {
        await this.orderlist.first().waitFor();
        const value = await expect(this.selectitem).toBeVisible();
        await this.checkoutButton.click();

    }
}

//module.exports = { MyCartPage }