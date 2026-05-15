/**
 * @NApiVersion 2.x
 * @NScriptType UserEventScript
 */
define(['N/record', 'N/search', 'N/log'], function (record, search, log) {

    function afterSubmit(context) {
		try{
			
			 log.debug({
            title: "context",
            details: context
        });
        if (context.type === context.UserEventType.CREATE) {
            var custId = context.newRecord.id;

            var loadcust = record.load({
                type: record.Type.CUSTOMER,
                id: custId,
                isDynamic: true
            });
			
			var manualId = loadcust.getValue({
                fieldId: 'custentity_manual_id'
            });
			
			if(manualId == true){
				return;
			}

            var getParentCust = loadcust.getValue({
                fieldId: 'hasparent'
            });

            log.debug({
                title: "getParentCust",
                details: getParentCust
            });

            if (getParentCust == "F") {
                var getCustomerID = loadcust.getValue({
                    fieldId: 'entityid'
                });

                var newCustIDParent = (Number(getCustomerID) ).toString(); 
                log.debug({
                    title: "newCustIDParent before",
                    details: newCustIDParent
                });

                if (newCustIDParent.length === 7) {
                    newCustIDParent = newCustIDParent.slice(0, 6); 
                }

                log.debug({
                    title: "newCustIDParent after",
                    details: newCustIDParent
                });

                var updateCustId  =  loadcust.setValue({
                    fieldId: 'entityid',
                    value: newCustIDParent
                });

                var recordSave = loadcust.save({
                    enableSourcing: true,
                    ignoreMandatoryFields: false
                });
            } else {
                var getParentCustId = loadcust.getValue({
                    fieldId: "parent"
                });

                var loadParentCust = record.load({
                    type: record.Type.CUSTOMER,
                    id: getParentCustId,
                    isDynamic: true
                })
                var getCustIDFromParent = loadParentCust.getValue({
                    fieldId: "entityid"
                });


                var customerSearchObj = search.create({
                    type: "customer",
                    filters:
                        [
      ["parentcustomer.internalidnumber","equalto",getParentCustId], 
      "AND", 
      ["custentity_new_child","is","T"]
   ],
                    columns:
                        [
                            search.createColumn({
                                name: "internalid",
                                join: "subCustomer",
                                label: "Internal ID"
                            })
                        ]
                });
                var searchResultCount = customerSearchObj.run().getRange({
                start: 0,
                end: 1000
            });
                log.debug("customerSearchObj result count", searchResultCount);
                
				
				log.debug('searchResultCount', searchResultCount.length);
				var sequence = searchResultCount.length
				
                var updatedCustId = getCustIDFromParent + "-" + (sequence + 1001);

                log.debug({
                    title: "updatedCustId",
                    details: updatedCustId
                });
				
				var customerSearch = search.create({
                    type: search.Type.CUSTOMER,
                    filters: [
                        ['entityid', 'is', updatedCustId]
                    ],
                    columns: ['internalid']
                });

                var searchResults = customerSearch.run().getRange({ start: 0, end: 1 });
				
				 if (searchResults && searchResults.length > 0) {
					 
					 sequence = sequence + 1;
					 
					 updatedCustId = getCustIDFromParent + "-" + (sequence+  1001);
				 }

                var updateIdField = loadcust.setValue({
                    fieldId: 'entityid',
                    value: updatedCustId,
                });
				
				loadcust.setValue({
                    fieldId: 'custentity_new_child',
                    value: true,
                });
				

                var saveRec = loadcust.save({
                    enableSourcing: true,
                    ignoreMandatoryFields: false
                });

                log.debug({
                    title: "saveRec",
                    details: saveRec
                });
            }
        }

			
		}catch(er){
			log.error('error', er.toString());
			
			
		}
       

    }

    return {
        afterSubmit: afterSubmit
    };
});