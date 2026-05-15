/**
 * @NApiVersion 2.x
 * @NScriptType ClientScript
 * @NModuleScope SameAccount
 */
define(['N/currentRecord', 'N/runtime','N/search','N/ui/dialog'], /**
 * @param {record} record
 */ function (currentRecord, runtime, search, dialog) {
	/**
	 * Function to be executed after line is selected.
	 *
	 * @param {Object} scriptContext
	 * @param {Record} scriptContext.currentRecord - Current form record
	 * @param {string} scriptContext.sublistId - Sublist name
	 *
	 * @since 2015.2
	 */
	function disableLineField(scriptContext) {
		try {
			var currentRecord = scriptContext.currentRecord;
			var sublistId = scriptContext.sublistId;

			if (sublistId !== 'addressbook') return;
			
			var isParent = currentRecord.getValue('parent');
			  log.debug('isParent', isParent);
			if(isParent){
				return;
			}

          var userObj = runtime.getCurrentUser();

          var roleId = userObj.role;

          log.debug('role', roleId);

			// In SuiteScript 2.0 Line count starts with index 0;
			var lineToDisable = 0;

			var selectedLine = currentRecord.getCurrentSublistIndex({
				sublistId: 'addressbook'
			});

			log.debug({ title: 'selectedLine', details: JSON.stringify(selectedLine) });

			var field = currentRecord.getSublistField({
				sublistId: 'addressbook',
				fieldId: 'defaultbilling',
				line: lineToDisable
			});

			if (roleId == 3) {
				
			}else{
				field.isDisabled = true;
			}
		} catch (error) {
			log.debug({ title: 'Catch Error', details: error });
		}
	}

  function fieldChanged(context) {
        try {
            var currentRecord = context.currentRecord;
            var fieldId = context.fieldId;

            log.debug('Field Changed', 'Field ID: ' + fieldId);

            // Example 1: When "custbody_custom_field" changes, update another field
            if (fieldId === 'entityid') {
                var newValue = currentRecord.getValue({ fieldId: 'entityid' });
                log.debug('New Value', newValue);
				

                if(newValue){
					
					var customerSearch = search.create({
                    type: search.Type.CUSTOMER,
                    filters: [
                        ['entityid', 'is', newValue]
                    ],
                    columns: ['internalid']
                });

                var searchResults = customerSearch.run().getRange({ start: 0, end: 1 });

                // If a customer with the same ID already exists, show popup
                if (searchResults && searchResults.length > 0) {
                    dialog.alert({
                        title: 'Duplicate Customer ID',
                        message: 'A customer with ID "' + newValue + '" already exists. Please use a different ID.'
                    });
				currentRecord.setValue({
                        fieldId: 'entityid',
                        value: ''
                    });	
					
				}else{
					currentRecord.setValue({
                    fieldId: 'custentity_manual_id',
                    value: true
                });
				}
					
				}else{
					currentRecord.setValue({
                    fieldId: 'custentity_manual_id',
                    value: false
                });
				}
                
            }

           

        } catch (e) {
            log.error('Error in fieldChanged', e.message);
        }
    }
	
	

	return {
		//lineInit: disableLineField,
        fieldChanged: fieldChanged
	};
});