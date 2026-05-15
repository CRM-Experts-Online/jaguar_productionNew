/**
 * @NApiVersion 2.x
 * @NScriptType MapReduceScript
 * @NModuleScope SameAccount
 */
define(['N/search', 'N/record', 'N/log'], function (search, record, log) {

    /* ========================
       GET INPUT DATA
    ========================= */
    function getInputData() {
		
		var customrecord_transaction_reportSearchObj = search.create({
   type: "customrecord_transaction_report",
   filters:
   [
      ["custrecord_related_po","anyof","@NONE@"], 
      "AND", 
      ["custrecord_parent_vendor","noneof","@NONE@"]
   ],
   columns:
   [
      search.createColumn({name: "internalid", label: "Internal ID"}),
      search.createColumn({
         name: "custrecord_bought_as_product_id",
         join: "CUSTRECORD_BOL_HEADER",
         label: "Bought As Product ID"
      }),
      search.createColumn({
         name: "custrecord_net_gallons_delivered",
         join: "CUSTRECORD_BOL_HEADER",
         label: "Net Gallons Delivered"
      }),
      search.createColumn({name: "custrecord_parent_vendor", label: "Parent Vendor"}),
	  search.createColumn({name: "custrecord_trans_report_bol_num", label: "BOL Number"}),
      search.createColumn({name: "custrecord_location_id", label: "Location"})


   ]
});
        return customrecord_transaction_reportSearchObj;
    }


    /* ========================
       MAP STAGE
    ========================= */
    function map(context) {
        try {
            var result = JSON.parse(context.value);

            context.write({
                key: result.id,
                value: result.values
            });

        } catch (e) {
            log.error('Map Error', e);
        }
    }


    /* ========================
       REDUCE STAGE
    ========================= */
    function reduce(context) {
var bolId;
        try {
			
			 var actauLlines = [];
			
			 var reduceLen = context.values.length;

                log.debug('reduceLen', reduceLen);
				
				
                if (reduceLen > 0) {
				
					 for (var j = 0; j < reduceLen; j++) {
						 var actauLline = JSON.parse(context.values[j]);
                        log.debug('actauLline', actauLline.originalString);

                        actauLlines.push(actauLline);
				}
				}
				
				log.debug('actauLlines', actauLlines);
				
				if(actauLlines.length > 0){
					
			var vendor = actauLlines[0].custrecord_parent_vendor.value;
			 bolId = actauLlines[0].internalid.value;
			var bolNumber = actauLlines[0].custrecord_trans_report_bol_num;
			var locationId = actauLlines[0].custrecord_location_id.value;
                  log.debug('locationId', locationId);
			
			 var po = record.create({
                type: record.Type.PURCHASE_ORDER,
                isDynamic: true
            });
			po.setValue({ fieldId: 'customform', value: 258});
			po.setValue({ fieldId: 'tranid', value: 'PO'+bolNumber});
			po.setValue({ fieldId: 'entity', value: vendor});
			if(locationId){
				po.setValue({ fieldId: 'location', value: locationId});
			}else{
				po.setValue({ fieldId: 'location', value: 2});
			}
			
			po.setValue({ fieldId: 'class', value: 1});
			
			for(i = 0; i < actauLlines.length; i++){
				var itemId ='';
				var item = actauLlines[i]["custrecord_bought_as_product_id.CUSTRECORD_BOL_HEADER"];
				
				if(item.toLowerCase() == 'clear'){
					itemId = 4050
				}else if(item.toLowerCase() == 'dyed'){
					itemId = 4051
				}else if(item.toLowerCase() == 'mg89 ethanol free'){
					itemId = 4062
				}else if(item.toLowerCase() == 'pg93'){
					itemId = 4056
				}else if(item.toLowerCase() == 'rg87'){
					itemId = 4059
				}else if(item.toLowerCase() == 'rg87 ethanol free'){
					itemId = 4060
				}else{
					continue;
				}
				
            var qty = parseFloat(actauLlines[i]["custrecord_net_gallons_delivered.CUSTRECORD_BOL_HEADER"]);
            var rate = 0;
			po.selectNewLine({ sublistId: 'item' });
            po.setCurrentSublistValue({ sublistId: 'item', fieldId: 'item', value: itemId });
            po.setCurrentSublistValue({ sublistId: 'item', fieldId: 'quantity', value: qty });
            po.setCurrentSublistValue({ sublistId: 'item', fieldId: 'rate', value: rate });
            po.commitLine({ sublistId: 'item' });
			
			}
			
			 var poId = po.save({
  enableSourcing: true,
  ignoreMandatoryFields: true
});
            log.debug('poId', poId);
			
			 record.submitFields({
                type: 'customrecord_transaction_report',
                id: bolId,
                values: {
                    custrecord_related_po: poId
                }
				});
			
					
				}
		

        } catch (e) {
            log.error('Reduce Error for Record ' + context.key, e.toString());
			if(bolId){
				record.submitFields({
                type: 'customrecord_transaction_report',
                id: bolId,
                values: {
                    custrecord_po_error: e.message
                }
				});
			}
			
        }
    }


    /* ========================
       SUMMARY
    ========================= */
    function summarize(summary) {
        log.audit('Map/Reduce Completed', {
            usage: summary.usage,
            yields: summary.yields
        });

        summary.reduceSummary.errors.iterator().each(function (key, error) {
            log.error('Reduce Error for Key ' + key, error);
            return true;
        });
    }

    return {
        getInputData: getInputData,
        map: map,
        reduce: reduce,
        summarize: summarize
    };

});