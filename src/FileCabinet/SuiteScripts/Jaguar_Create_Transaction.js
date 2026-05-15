/**
 * @NApiVersion 2.1
 * @NScriptType MapReduceScript
 * @NModuleScope public
 */
define(['N/record', 'N/search', 'N/runtime', 'N/file', 'N/email', 'N/sftp', 'N/https', 'N/task'],
    function(record, search, runtime, file, email, sftp, https, task) {



        var fieldMapping = {
            "Type": "custrecord_trans_report_type",
            "ID": "custrecord_trans_report_id",
            "Driver": "custrecord_trans_report_driver",
            "Truck": "custrecord_trans_report_truck",
            "Description": "custrecord_trans_report_description",
            "Related BOL": "custrecord_trans_report_bol",
            "Sold ID": "custrecord_trans_report_sold_id",
            "PO #": "custrecord_trans_report_po_num",
            "Clear Balance": "custrecord_trans_report_clear_balance",
            "Dyed Balance": "custrecord_trans_report_dyed_balance",
            "RG87 Balance": "custrecord_trans_report_rg_balance",
            "BOL Number": "custrecord_trans_report_bol_num",
            "Transaction i.d.": "custrecord_trans_report_tran_id",
            "Start Date/Time": "custrecord_trans_report_start_time",
            "End Date/Time": "custrecord_trans_report_end_time",
            "Destination State": "custrecord_trans_report_dest_state",
            "Bought As Product": "custrecord_trans_report_bought_as_prod",
            "Sold As Product": "custrecord_trans_report_sold_as_prod",
            "Gross Gallons Delivered": "custrecord_trans_report_gross_gallon",
            "Net Gallons Delivered": "custrecord_trans_report_net_gallon",
            "Terminal Id": "custrecord_trans_report_terminal_id",
            "Terminal Number": "custrecord_trans_report_ternimal_num",
            "Terminal Name": "custrecord_trans_report_terminal_name",
            "Supplier Id": "custrecord_trans_report_supplier_id",
            "Supplier Number": "custrecord_trans_report_supplier_num",
            "Supplier Name": "custrecord_trans_report_supplier_name",
            "Vendor Id": "custrecord_trans_report_vendor_id",
            "Vendor Number": "custrecord_trans_report_vendor_num",
            "Vendor Name": "custrecord_trans_report_vendor_name",
            "Internal Tank id": "custrecord_trans_report_inter_tank_id",
            "Contract Id": "custrecord_trans_report_contract_id",
            "Truck/Trailer Id": "custrecord_trans_report_truck_id",
            "Driver ID": "custrecord_trans_report_driver_id",
            "Shift Id": "custrecord_trans_report_shift_id",
            "Shift Date": "custrecord_trans_report_shift_date",
            "Demurrage Minutes": "custrecord_trans_report_demurrage_mins",
            "Transfer Number": "custrecord_trans_report_tranfer_num",
            "Date/Time": "custrecord_trans_report_date_time",
            "Source Type": "custrecord_trans_report_source_type",
            "Source id": "custrecord_trans_report_source_id",
            "Source Product id": "custrecord_trans_report_source_prod_id",
            "Target Type": "custrecord_trans_report_target_type",
            "Target id": "custrecord_trans_report_target_id",
            "Target Product id": "custrecord_trans_report_target_prod_id",
            "Gross Gallons": "custrecord_trans_report_gross_gallons",
            "Start Totalizer": "custrecord_trans_report_start_totalizer",
            "End Totalizer": "custrecord_trans_report_end_totalizer",
            "Meter id": "custrecord_trans_report_meter_id",
            "Register Sales #": "custrecord_trans_report_regi_sales_num",
            "State id": "custrecord_trans_report_state_id",
            "Sales Order #": "custrecord_trans_report_so_num",
            "Line item #": "custrecord_trans_report_line_item_num",
            "Sequence #": "custrecord_trans_report_sequence_num",
            "Line Item Type": "custrecord_trans_report_line_item_type",
            "Customer id (Bill to)": "custrecord_trans_report_cust_id_bill_to",
            "Ship to id": "custrecord_trans_report_ship_to_id",
            "Product id": "custrecord_trans_report_product_id",
            "Transaction Id": "custrecord_trans_report_transaction_id",
            "Destination State Id": "custrecord_trans_report_dest_state_id",
            "Bought As Product ID": "custrecord_trans_report_bought_prod_id",
            "Sold As Product ID": "custrecord_trans_report_sold_prod_id",
            "Barcode": "custrecord_trans_report_barcode",
            "Unit #": "custrecord_trans_report_unit_num",
            "Delivery Start Date/Time": "custrecord_trans_report_deli_start_time",
            "Delivery End Date/Time": "custrecord_trans_report_deli_end_time",
            "Lat": "custrecord_trans_report_lat",
            "Price": "custrecord_trans_report_price",
            "PO Number (Sale Order #)": "custrecord_trans_report_po_num_so_num",
            "Warehouse id": "custrecord_trans_report_warehouse_id",
            "Odometer": "custrecord_trans_report_odometer",
            "Unit of Measure": "custrecord_trans_report_uom",
            "Tank Capacity": "custrecord_trans_report_tank_capacity",
            "Fee": "custrecord_trans_report_fee"
        };

        var BOLMapping = [
            "BOL Number",
            "Transaction Id",
            "Start Date/Time",
            "End Date/Time",
            "Destination State Id",
            "Bought As Product ID",
            "Sold As Product ID",
            "Gross Gallons Delivered",
            "Net Gallons Delivered",
            "Terminal Id",
            "Terminal Number",
            "Terminal Name",
            "Supplier Id",
            "Supplier Number",
            "Supplier Name",
            "Vendor Id",
            "Vendor Number",
            "Vendor Name",
            "Internal Tank Id",
            "Contract Id",
            "Truck/Trailer ID",
            "Driver ID",
            "Shift Id",
            "Shift Date",
            "Demurrage Minutes"
        ]

        var COMMapping = [
            "Sales Order Number",
            "Line Item Number",
            "Sequence Number",
            "Line Item Type",
            "Demurrage Minutes",
            "Truck ID",
            "Trailer ID",
            "Driver ID",
            "Customer ID",
            "ShipTo ID",
            "Product ID",
            "Gross Gallons Delivered",
            "Net Gallons Delivered",
            "Barcode",
            "Unit Number",
            "Delivery Start Date/Time",
            "Delivery End Date/Time",
            "Start Totalizer",
            "End Totalizer",
            "Register Sales Number",
            "Lat",
            "Lon",
            "Price",
            "PONumber",
            "WarehouseID",
            "Odometer",
            "Unit of Measure",
            "Tank Capacity",
            "Fee"
        ];

        var TranMapping = [
            "Transfer Number",
            "Date/Time",
            "Source Type",
            "Source Id",
            "Source Product Id",
            "Target Type",
            "Target Id",
            "Target Product Id",
            "Gross Gallons",
            "Start Totalizer",
            "End Totalizer",
            "Meter Id",
            "Register Sales Number",
            "State Id",
            "Truck Id",
            "Driver Id",
            "Shift Id",
            "Shift Date"
        ];

        var PMPMapping = {};


        function GetInputData() {
            try {
                var scriptContext = runtime.getCurrentScript();

                var searchId = scriptContext.getParameter('custscript_saved_search');
                log.debug('searchId', searchId);

                var dailyCSV = search.load({
                    id: searchId
                });

                var arrayByItem = {};
                var arrayByCustomer = {};

                var csvData = [];

                dailyCSV.run().each(function(result) {
                    var JSONData = CSV2JSON(result.getValue('name'), result.id);
                    csvData = csvData.concat(JSONData);

                    return true;

                });

                log.debug('data', csvData);

                return csvData;
            } catch (err) {
                log.debug("GetInputData Error", err);

            }
        }

        function Map(context) {

            try {
                var dataIs = JSON.parse(context.value);
                log.debug('context', context);

                log.debug('dataIs', dataIs.value[0]);
                if (dataIs.value[0]) {
                    context.write({
                        key: context.key,
                        value: context.value
                    })
                }

            } catch (err) {
                log.debug("Map", err);
            }
        }

        function Reduce(context) {

            try {
                var scriptContext = runtime.getCurrentScript();
                var depId = scriptContext.deploymentId;
                log.debug('depId', depId);

                log.debug('context', context.key);

                var fistLine = JSON.parse(context.values[0]);
                log.debug('fistLine', fistLine);
                context.values.forEach((e) => {
                    var value = JSON.parse(e)
                    if (depId == 'customdeploy2') {

                        if (fistLine.value[0] != 'RouteDay') {

                            var BolId = fistLine.value[7];
							log.debug('BolId', BolId);

                            var soId = fistLine.value[8];
							log.debug('soId', soId);

                            var getBoId = searchBol(BolId);

                            var getSoId = searchso(soId);

                            log.debug('getBoId', getBoId);
                            log.debug('getSoId', getSoId);

                            if (getBoId && getBoId.length > 0) {
                                for (i = 0; i < getBoId.length; i++) {
                                    var tranReportRec = record.load({
                                        type: 'customrecord_transaction_report',
                                        id: getBoId[i].id
                                    });
                                    if (getSoId && getSoId.length > 0) {
                                        tranReportRec.setValue('custrecord_trans_report_parent_trans', getSoId[0].id);

                                        

                                        var sId = record.submitFields({
                                            type: record.Type.SALES_ORDER,
                                            id: getSoId[0].id,
                                            values: {
                                                'custbody85': tranReportRec.getValue('custrecord_trans_report_bol_num'),
                                            }
                                        });

											log.debug('updated bol', sId+'--->'+tranReportRec.getValue('custrecord_trans_report_bol_num'));
											
											var id = tranReportRec.save({
                                            enableSourcing: true,
                                            ignoreMandatoryFields: true
                                        });
                                        log.debug('recordId', id);

                                    }



                                }

                            }


                        }




                    } else {
                        var tranReportRec = record.create({
                            type: 'customrecord_transaction_report',
                        });
                        var isExist = false;
                        if (fistLine['filename'] && fistLine['filename'].indexOf('BOL') > -1) {

                            search.create({
                                type: 'customrecord_transaction_report',
                                filters: [
                                    ['custrecord_trans_report_bol_num', 'is', value['value'][0]],
                                    'AND',
                                    ['custrecord_trans_report_start_time', 'is', value['value'][2]],
                                    'AND',
                                    ['custrecord_trans_report_end_time', 'is', value['value'][3]],
                                    'AND',
                                    ['custrecord_trans_report_bought_prod_id', 'is', value['value'][5]],
                                    'AND',
                                    ['custrecord_trans_report_sold_prod_id', 'is', value['value'][6]],
                                    'AND',
                                    ['custrecord_trans_report_demurrage_mins', 'is', value['value'][24]],
                                ]
                            }).run().each(function(result) {
                                log.debug('EXIST', result.id);
                                isExist = true;
                            });

                            BOLMapping.forEach((val, index) => {
                                if (value['value'][index] && fieldMapping[val]) {
                                    tranReportRec.setValue(fieldMapping[val], value['value'][index]);
                                }
                            });
                        } else if (fistLine['filename'] && fistLine['filename'].indexOf('Complete') > -1) {
                            COMMapping.forEach((val, index) => {
                                if (value['value'][index] && fieldMapping[val]) {
                                    tranReportRec.setValue(fieldMapping[val], value['value'][index]);
                                }
                            });
                        } else if (fistLine['filename'] && fistLine['filename'].indexOf('Transfer') > -1) {
                            TranMapping.forEach((val, index) => {
                                if (value['value'][index] && fieldMapping[val]) {
                                    tranReportRec.setValue(fieldMapping[val], value['value'][index]);
                                }
                            });
                        }
                        if (!isExist) {
                            var id = tranReportRec.save({
                                enableSourcing: true,
                                ignoreMandatoryFields: true
                            });
                            log.debug('recordId', id);
                        }

                    }

                });
            } catch (err) {
                log.debug("Reduce", err);
            }
        }

        function updateItem(dataIs) {

            var recId = dataIs["NetSuite ID"];
            log.debug(recId, JSON.stringify(dataIs));
            if (!recId) return;

            var soRec = record.load({
                type: record.Type.SALES_ORDER,
                id: recId
            });
            for (var key in dataIs) {
                if (key == "NetSuite ID") continue;
                if (!fieldMapping[key]) continue;
                if (!dataIs[key]) continue;
                soRec.setValue(fieldMapping[key], dataIs[key]);
            }
            var soId = soRec.save({
                enableSourcing: true,
                ignoreMandatoryFields: true
            });
            log.debug(soId, "Saved");
        }

        function CSV2PMP(csv_file_id) {
            var o_csvFile = file.load(csv_file_id);

            var csvContent = o_csvFile.getContents();
            var rows_data = CSVToArray(csvContent);

            // var headers = rows_data[0].toString().split(',')
            for (var csv_index = 1; csv_index < rows_data.length; csv_index++) //file_data.length-1
            {
                var row_data = rows_data[csv_index].toString().split(',');
                PMPMapping["BOLID"] = row_data[7];
                PMPMapping["SOID"] = row_data[8];
            }
        }

        function CSV2JSON(filename, csv_file_id) {
            var o_csvFile = file.load(csv_file_id);

            var csvContent = o_csvFile.getContents();
            var rows_data = CSVToArray(csvContent);

            var JSON_OUTPUT = [];
            // var headers = rows_data[0].toString().split(',')
            for (var csv_index = 0; csv_index < rows_data.length; csv_index++) //file_data.length-1
            {
                var row_data = rows_data[csv_index].toString().split(',');
                JSON_OUTPUT.push({
                    filename: filename,
                    value: row_data
                });
            }

            return JSON_OUTPUT;
        }

        function searchBol(BolId) {

            var bolSearch = search.create({
                type: "customrecord_transaction_report",
                filters: [
                    ["custrecord_trans_report_bol_num", "is", BolId]
                ],
                columns: [
                    search.createColumn({
                        name: "custrecord_trans_report_bol_num",
                        label: "BOL Number"
                    })
                ]
            });
            var results = bolSearch.run();
            var searchRes = results.getRange({
                start: 0,
                end: 1000
            });

            return searchRes;

        }

        function searchso(soId) {

            var soSearch = search.create({
                type: "salesorder",
                filters: [
                    ["type", "anyof", "SalesOrd"],
                    "AND",
                    ["mainline", "is", "T"],
                    "AND",
                    ["numbertext", "is", soId]
                ],
                columns: [
                    search.createColumn({
                        name: "internalid",
                        label: "Internal ID"
                    })
                ]
            });
            var results = soSearch.run();
            var searchRes = results.getRange({
                start: 0,
                end: 1000
            });

            return searchRes;

        }

        function CSVToArray(strData, strDelimiter) {
            strDelimiter = (strDelimiter || ",");
            var objPattern = new RegExp((

                "(\\" + strDelimiter + "|\\r?\\n|\\r|^)" +

                "(?:\"([^\"]*(?:\"\"[^\"]*)*)\"|" +

                "([^\"\\" + strDelimiter + "\\r\\n]*))"), "gi");

            var arrData = [
                []
            ];
            var arrMatches = null;
            while (arrMatches = objPattern.exec(strData)) {

                var strMatchedDelimiter = arrMatches[1];
                if (strMatchedDelimiter.length && (strMatchedDelimiter != strDelimiter)) {
                    arrData.push([]);
                }
                if (arrMatches[2]) {
                    var strMatchedValue = arrMatches[2].replace(new RegExp("\"\"", "g"), "\"");
                } else {

                    var strMatchedValue = arrMatches[3];
                }
                arrData[arrData.length - 1].push(strMatchedValue);
            }

            return (arrData);
        }

        function Summarize(summary) {
            try {
                var scriptContext = runtime.getCurrentScript();
                var depId = scriptContext.deploymentId;
                log.debug('depId', depId);

                if (depId != 'customdeploy2') {
                    var mrTask = task.create({
                        taskType: task.TaskType.MAP_REDUCE
                    });
                    mrTask.scriptId = 'customscript_jaguar_create_transaction';
                    mrTask.deploymentId = 'customdeploy2';
                    var mrTaskId = mrTask.submit();
                }



            } catch (err) {
                log.debug("Summarize", err);
            }
        }
        return {
            getInputData: GetInputData,
            map: Map,
            reduce: Reduce,
            summarize: Summarize
        };
    });