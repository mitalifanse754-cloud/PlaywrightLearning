import { expect, Page, Locator } from "@playwright/test"

export class OrderHistoryPage {

  page: Page
  myorderpagebutton: Locator
  ordertable: Locator
  tablerows: Locator
  vieworderbutton: Locator

  constructor(page:Page) {

    this.page = page
    this.myorderpagebutton = page.locator('button[routerlink*="myorders"]')
    this.ordertable = page.locator("tbody")
    this.tablerows = page.locator("tbody tr")
    this.vieworderbutton = page.locator(".col-text")
  }

  async validateorderplace(takenOrderID:any) {
    await this.myorderpagebutton.click();
    await this.ordertable.waitFor();
    const totalrows = await this.tablerows;
    //console.log(await totalrows.count());

    for (let i = 0; i < await totalrows.count(); ++i) {

      const oderid:any = await totalrows.nth(i).locator("th").textContent();
      // console.log(oderid);
      if (takenOrderID.includes(oderid)) {
        // console.log(oderid);
        await totalrows.nth(i).locator("button").first().click();
        break;
      }
    }
    //verify the orderID in viewOrder section 
    const orderDetails:any = await this.vieworderbutton.textContent();
    await expect(takenOrderID.includes(orderDetails)).toBeTruthy();
  }
}
//module.exports = { OrderHistoryPage }