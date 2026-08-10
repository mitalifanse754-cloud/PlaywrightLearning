import { Page,Locator } from "@playwright/test"

export class DashboardPage {

    page:Page
    allproducts :Locator
    itemcards :Locator
    cartButton:Locator

    constructor(page:Page) {
        this.page = page
        this.allproducts = page.locator('.card-body')
        this.itemcards = page.locator('.card-body b')
        this.cartButton = page.locator("[routerlink*=cart]")
    }

    async searchProducttoAddToCart(productName:string) {

        const products = await this.allproducts;
        await this.itemcards.first().waitFor();
        const titles = await this.itemcards.allTextContents();
        const total_products = await products.count();
        //console.log(total_products);
        for (let i = 0; i < total_products; ++i) {
            //check if product name match in cart
            //console.log(await products.nth(i).locator("b").textContent() );
            if ((await products.nth(i).locator('b').textContent()) === productName) {
                //add to cart
                await products.nth(i).locator("text=Add To Cart").click();
                break;
            }
        }
        await this.cartButton.click();
    }
}
//module.exports = { DashboardPage };