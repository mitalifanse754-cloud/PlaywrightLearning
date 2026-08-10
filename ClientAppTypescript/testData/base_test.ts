import { test as base } from '@playwright/test'

//export new test in which basetest extended testobject by defining fixture/ options which are used in test

interface Ordertestdata {
    productName: string;
    useremail: string;
    password: string;

}// create interface to define data

export const test = base.extend<{ ordertestdata: Ordertestdata }>({

    ordertestdata:
    {

        productName: "ZARA COAT 3",
        useremail: "comsecmatrix10@gmail.com",
        password: "Matrix@123"

    }
})
