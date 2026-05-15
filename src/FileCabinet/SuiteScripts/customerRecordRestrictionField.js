/**
 *@NApiVersion 2.x
 *@NScriptType UserEventScript
 */
define(['N/record', 'N/runtime', 'N/ui/serverWidget'], function (record, runtime, serverWidget) {

    function beforeLoad(context) {
        try {
            var formObj = context.form;
            var getParentCust = context.request.parameters.parent;

            // Disable fields based on user role
            var userObj = runtime.getCurrentUser();
            if (userObj.role != 1374 && userObj.role != 1375 && userObj.role != 1365 && userObj.role != 1363 && userObj.role != 1361 && userObj.role != 1400 && userObj.role != 3) {
                disableFields(formObj);
            }

            if (getParentCust) {
                var parentCustomer = record.load({
                    type: record.Type.CUSTOMER,
                    id: getParentCust
                });

                var isChild = parentCustomer.getValue({
                    fieldId: 'isperson'
                });

                // Check if it's a child customer
                if (isChild) {
                    // Populate fields for child customer
                    populateFields(formObj, parentCustomer);
                } else {
                    // Populate fields for parent customer
                    populateFields(formObj, parentCustomer);
                }
            }
        } catch (e) {
            log.error({
                title: 'Error loading customer',
                details: e
            });
        }
    }

    // Function to populate fields based on customer type
    function populateFields(formObj, customerRecord) {
        var parentCreditLimit = customerRecord.getValue({
            fieldId: 'creditlimit'
        });

        var parentTerms = customerRecord.getValue({
            fieldId: 'terms'
        });

        var getChildCredit = customerRecord.getValue({
            fieldId: 'custentity_jaguar_children_credit'
        });

        var getCreditIns = customerRecord.getValue({
            fieldId: 'custentity_credit_insurance_amt'
        });

        var getHoldVal = customerRecord.getValue({
            fieldId: 'creditholdoverride'
        });

        // Populate fields on the form
        formObj.getField({ id: 'creditlimit' }).defaultValue = parentCreditLimit;
        formObj.getField({ id: 'terms' }).defaultValue = parentTerms;
        formObj.getField({ id: 'custentity_jaguar_children_credit' }).defaultValue = getChildCredit;
        formObj.getField({ id: 'custentity_credit_insurance_amt' }).defaultValue = getCreditIns;
        formObj.getField({ id: 'creditholdoverride' }).defaultValue = getHoldVal;
    }

    // Function to disable fields
    function disableFields(formObj) {
        formObj.getField({ id: 'creditlimit' }).updateDisplayType({ displayType: serverWidget.FieldDisplayType.DISABLED });
        formObj.getField({ id: 'creditholdoverride' }).updateDisplayType({ displayType: serverWidget.FieldDisplayType.DISABLED });
        formObj.getField({ id: 'custentity_jaguar_children_credit' }).updateDisplayType({ displayType: serverWidget.FieldDisplayType.DISABLED });
        formObj.getField({ id: 'custentity_credit_insurance_amt' }).updateDisplayType({ displayType: serverWidget.FieldDisplayType.DISABLED });
        formObj.getField({ id: 'terms' }).updateDisplayType({ displayType: serverWidget.FieldDisplayType.DISABLED });
    }

    return {
        beforeLoad: beforeLoad
    };
});
