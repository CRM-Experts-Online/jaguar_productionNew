/**
 * @NApiVersion 2.x
 * @NScriptType UserEventScript
 */
define(['N/record', 'N/log', 'N/search'], function(record, log, search) {

    function afterSubmit(context) {
        try {
            // Check if the context type is create or edit

          // && context.type !== context.UserEventType.EDIT
          
            if (context.type !== context.UserEventType.CREATE ) {
                return;
            }

            var poID = context.newRecord.id;
            log.debug({
                title: "poID",
                details: poID
            });

            var loadrec = record.load({
                type: record.Type.PURCHASE_ORDER,
                id: poID,
                isDynamic: true
            });

            var getVendorID = loadrec.getValue({
                fieldId: 'entity'
            });
            log.debug({
                title: 'getVendorID',
                details: getVendorID
            });

            if (!getVendorID) {
                log.error({
                    title: "Vendor ID is missing",
                    details: "The Vendor ID is not set on the Purchase Order."
                });
                return;
            }

            var loadVend = record.load({
                type: record.Type.VENDOR,
                id: getVendorID,
                isDynamic: true
            });

            var getAddr1 = loadVend.getValue({ fieldId: 'shipaddr1' }) || '';
            var getAddr2 = loadVend.getValue({ fieldId: 'shipaddr2' }) || '';
            var getCity = loadVend.getValue({ fieldId: 'shipcity' }) || '';
            var getCountry = loadVend.getValue({ fieldId: 'shipcountry' }) || '';
            var getState = loadVend.getValue({ fieldId: 'shipstate' }) || '';
            var getZip = loadVend.getValue({ fieldId: 'shipzip' }) || '';

            log.debug({
                title: "Address Details",
                details: getAddr1 + " " + getAddr2 + " " + getCity + " " + getCountry + " " + getZip
            });

            // Update shipping address fields
            loadrec.setValue({ fieldId: 'shipaddr1', value: getAddr1 });
            loadrec.setValue({ fieldId: 'shipaddr2', value: getAddr2 });
            loadrec.setValue({ fieldId: 'shipcity', value: getCity });
            loadrec.setValue({ fieldId: 'shipstate', value: getState });
            loadrec.setValue({ fieldId: 'shipzip', value: getZip });
            loadrec.setValue({ fieldId: 'shipcountry', value: getCountry });

            // Composite shipping address field, if needed
            var fullShipAddress = (getAddr1 ? getAddr1 + "\n" : "") + 
                                  (getAddr2 ? getAddr2 + "\n" : "") + 
                                  (getCity ? getCity + ", " : "") + 
                                  (getState ? getState + " " : "") + 
                                  (getZip ? getZip + "\n" : "") + 
                                  (getCountry ? getCountry : "");

            loadrec.setValue({ fieldId: 'shipaddress', value: fullShipAddress });

            // Update billing address fields
            loadrec.setValue({ fieldId: 'billaddr1', value: getAddr1 });
            loadrec.setValue({ fieldId: 'billaddr2', value: getAddr2 });
            loadrec.setValue({ fieldId: 'billcity', value: getCity });
            loadrec.setValue({ fieldId: 'billstate', value: getState });
            loadrec.setValue({ fieldId: 'billzip', value: getZip });
            loadrec.setValue({ fieldId: 'billcountry', value: getCountry });

            // Composite billing address field, if needed
            var fullBillAddress = (getAddr1 ? getAddr1 + "\n" : "") + 
                                  (getAddr2 ? getAddr2 + "\n" : "") + 
                                  (getCity ? getCity + ", " : "") + 
                                  (getState ? getState + " " : "") + 
                                  (getZip ? getZip + "\n" : "") + 
                                  (getCountry ? getCountry : "");

            loadrec.setValue({ fieldId: 'billaddress', value: fullBillAddress });

            // Set temporary values for mandatory fields
           loadrec.setValue({ fieldId: 'custbody_delivery_date', value: new Date() });
            loadrec.setValue({ fieldId: 'custbody_delivery_time', value: '09:00 AM' });

            log.debug({
                title: "Update Address Details",
                details: "Shipping Address: " + fullShipAddress + "\nBilling Address: " + fullBillAddress
            });

            loadrec.save({
                enableSourcing: true,
                ignoreMandatoryFields: true
            });

        } catch (e) {
            log.error({
                title: "Error in afterSubmit",
                details: e.toString()
            });
        }
    }

    return {
        afterSubmit: afterSubmit
    };
});
