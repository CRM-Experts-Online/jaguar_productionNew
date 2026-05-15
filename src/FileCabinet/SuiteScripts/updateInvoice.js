/**
 * @NApiVersion 2.x
 * @NScriptType MapReduceScript
 */

define(['N/search', 'N/record', 'N/log'], function (search, record, log) {

    function getInputData() {
        var invoiceSearch = search.create({
            type: "invoice",
            filters: [
                ["type", "anyof", "CustInvc"]
            ],
            columns: [
                search.createColumn({ name: "internalid", label: "Internal ID" }),
                search.createColumn({
                    name: "internalid",
                    join: "createdFrom",
                    label: "Created From Internal ID"
                })
            ]
        });

        var searchResult = invoiceSearch.run().getRange({
            start: 0,
            end: 1000 // Adjust the end index based on your requirement
        });

        // Extracting values for return
        var resultValues = searchResult.map(function (result) {
            return {
                id: result.getValue({ name: "internalid", label: "Internal ID" }),
                createdFromInternalId: result.getValue({
                    name: "internalid",
                    join: "createdFrom",
                    label: "Created From Internal ID"
                })
            };
        });

        return resultValues;
    }

    function map(context) {
        var parsedValue = JSON.parse(context.value);
        var invoiceId = parsedValue.id;
        var createdFromInternalId = parsedValue.createdFromInternalId;

        log.debug("Invoice ID", invoiceId);
        log.debug("Created From Internal ID", createdFromInternalId);

        if (createdFromInternalId) {
            try {
                var loadSO = record.load({
                    type: record.Type.SALES_ORDER,
                    id: createdFromInternalId,
                    isDynamic: true,
                });

                if (loadSO) {
                    log.debug({
                        title: "loadSO",
                        details: loadSO
                    });

                    var getVendor = loadSO.getValue({ fieldId: 'custbody_vendor' });
                    log.debug({
                        title: "getVendor",
                        details: getVendor
                    });

                    var invID = record.load({
                        type: record.Type.INVOICE,
                        id: invoiceId,
                        isDynamic: true
                    });
                    log.debug({
                        title: "invID",
                        details: invID
                    });

                    // Set the entity value in a custom field on the invoice
                    invID.setValue({
                        fieldId: 'custbody88',
                        value: getVendor
                    });

                    var saveInvID = invID.save();
                    log.debug({
                        title: 'saveInvID',
                        details: saveInvID
                    });
                } else {
                    log.error('Error', 'Failed to load Sales Order with id: ' + createdFromInternalId);
                }
            } catch (e) {
                log.error('Error', 'Error loading records: ' + e.message);
            }
        } else {
            log.error('Error', 'Created From Internal ID is null or empty');
        }
    }

    // Exported functions for Map/Reduce script
    return {
        getInputData: getInputData,
        map: map
    };
});
