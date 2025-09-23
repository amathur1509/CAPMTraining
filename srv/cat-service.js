const { default: cds } = require("@sap/cds");
const { request, response } = require("express");
const { uuid } = cds.utils;

module.exports = cds.service.impl(async function () {
    const { EmployeeDetails, PoDetails } = this.entities;
    this.before('UPDATE', EmployeeDetails, (request, response) => {
        console.log("---- SalaryAmount------" + request.data.salaryAmount);
        if (parseFloat(request.data.salaryAmount) >= 150000) {
            request.error('Salary cannot be more than 150K');

        }
    });


    this.on('increasePrice', async (request, response) => {
        try {
            // Get ID from params
            const ID = request.params[0];

            //transaction compoent
            const transaction = cds.tx(request);

            //update price
            await transaction.update(PoDetails).with({
                GROSS_AMOUNT: { "+=": 2200 },
                NET_AMOUNT: { "+=": 2000 },
                TAX_AMOUNT: { "+=": 200 }
            }).where(ID);
            // get response
            //response = await transaction.run(SELECT.from(PoDetails).where(ID));
            // return
            return response;
        } catch (error) {
            return 'Error :' + error.toString();
        }
    }
    );
// function des
    this.on('largestOrder', async (request, response) => {
        try {
            //transaction compoent
            const transaction = cds.tx(request);

            response = await transaction.run(SELECT.from(PoDetails).orderBy({
                GROSS_AMOUNT: "desc"
            }).limit(1));
            return response;
        } catch (error) {
            return 'Error :' + error.toString();
        }
    })
    this.on('createEmployee', async (request, resopnse) => {
        try {
            const employeeData = {
                nameFirst,
                nameMiddle,
                nameLast,
                nameInitials,
                gender,
                language,
                phone,
                email,
                loginName,
                salaryAmount,
                accountNumber,
                bankId,
                bankName
            } = request.data, id = uuid();
            // let or var - to declare a variable
            let finalResponse = undefined;
            let entryToBeCreated = {
                ID: id,
                nameFirst: employeeData.nameFirst,
                nameMiddle: nameMiddle,
                nameLast: nameLast,
                nameInitials: nameInitials,
                gender: gender,
                language: language,
                phone: phone,
                email: email,
                loginName: loginName,
                salaryAmount: salaryAmount,
                accountNumber: accountNumber,
                bankId: bankId,
                bankName: bankName
            }

            let insertedData = await cds.run(INSERT.into('POCAP_DB_MASTER_EMPLOYEES').entries([entryToBeCreated]));

            let createdData = await cds.run(SELECT.from('POCAP_DB_MASTER_EMPLOYEES').where({ ID: { '=': id } }));

            finalResponse = {
                statusCode: '200',
                message: 'Employee record has been created',
                data: createdData
            };

            return finalResponse;
        } catch (error) {
            return "Error " + error.toString();
        }
    });
    this.on('getProducts', async (request, response) => {
        try {
            let tempCode = request.req.params[0];
            console.log(tempCode);
            tempCode = tempCode.split("'")[1];
            console.log(tempCode);
            let finalResponse = undefined;
            finalResponse = await cds.run(SELECT.from('POCAP_DB_MASTER_PRODUCT').columns('PRODUCT_ID', 'TYPE_CODE', 'CATEGORY', 'DESCRIPTION', 'PRICE', 'CURRENCY_CODE').where({ CURRENCY_CODE: { '=': tempCode } }));
            return {
                response: finalResponse
            };

        } catch (error) {
            return 'Error :' + error.toString();
        }
    })
})

