import { Page,expect,Locator} from "@playwright/test" 

export class PlaceOrderpage {
    page:Page
    country:Locator
    email: Locator  
    submitButton: Locator
    cnfrmMsg: Locator
    orderID: any
    countrydd: any
   

    constructor(page:Page) {
        this.page = page
        this.country = page.getByPlaceholder("Select Country")
        this.countrydd = page.locator('.ta-results')
        this.email = page.locator('.user__name [type="text"]')
        this.submitButton = page.locator('.action__submit ')
        this.cnfrmMsg = page.locator('.hero-primary')
        this.orderID=page.locator('.em-spacer-1 .ng-star-inserted')
    }

    async orderplace(useremail:string) {

        await this.country.click();
        await this.country.pressSequentially("ind", { delay: 150 });
        const DDOption = await this.countrydd;
        await DDOption.first().waitFor();//wait for the option load first then take count of options Loaded

        const DDcount = await DDOption.locator('[type="button"]').count();
        console.log(DDcount);

        for (let i = 0; i < DDcount; ++i) {
            console.log(await DDOption.locator("button").nth(i).textContent());

            if (await DDOption.locator("button").nth(i).textContent() === " India") {

                await DDOption.locator("button").nth(i).click();
                break;
            }
        }
        await expect(this.email.first()).toHaveText(useremail);
        await this.submitButton.click();
        await expect(this.cnfrmMsg).toHaveText(' Thankyou for the order. ');
        const takeOrderID :any = (await this.orderID.textContent());
        return takeOrderID

    }

}

//module.exports = { PlaceOrderpage }


