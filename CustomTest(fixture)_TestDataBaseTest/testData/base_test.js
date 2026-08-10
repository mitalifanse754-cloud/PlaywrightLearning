const { test:base } = require('@playwright/test');

//export new test in which basetest extended testobject by defining fixture/ options which are used in test
exports.test = base.extend({

    ordertestdata: {

        productName: "ZARA COAT 3",
        useremail: "comsecmatrix10@gmail.com",
        password: "Matrix@123"

    }
})
