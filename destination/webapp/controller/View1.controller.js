sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], (Controller, MessageToast) => {
    "use strict";

    return Controller.extend("destination.controller.View1", {
        onInit() {
            // this.onPostPress();
        },

        // onPress: function(){
        //     jQuery.ajax({
        //         method: "GET",
        //         url: "https://northwind.vercel.app/api/products",
        //         success: function(data){
        //             console.log(data);
        //         },
        //         error: function(err){
        //             console.log(err);
        //         }

        //     })
        // },


        //                 onPress: function(){
        //             jQuery.ajax({
        //                 method: "GET",
        //                 url: "/V2/OData/OData.svc/Products?$format=json",
        //                 success: function(data){
        //                     console.log(data);
        //                 },
        //                 error: function(err){
        //                     console.log(err);
        //                 }

        //             })
        //         },



        //         onPostPress: function () {
        //      var oData = {
        //        ID: 10,
        //       Name: "kulfi",
        //       Description: "ice cream",
        //       ReleaseDate: "2026-03-27T06:10:50.553Z",
        //       DiscontinuedDate: null,
        //       Rating: 4,
        //       Price: "12.5"
        //     };


        //     jQuery.ajax({
        //         method: "POST",
        //         url: "V2/(S(as1ym1iynr5hbljchnl5ezpi))/OData/OData.svc/Products",
        //         contentType: "application/json",
        //         data: JSON.stringify(oData),

        //         success: function (data) {
        //             console.log("POST Success", data);
        //         },

        //         error: function (err) {
        //             console.log("POST Error", err);
        //         }
        //     });
        // },
        // onPressPut: function(){
        //     var productId = 6;
        //     var Payload =   {

        //                 Name: "Dahi bara",
        //                 Description: "cuttack famous",

        //   };

        //    jQuery.ajax({
        //         method: "PUT",
        //         url: "V2/(S(as1ym1iynr5hbljchnl5ezpi))/OData/OData.svc/Products(6)",
        //         contentType: "application/json",
        //         data: JSON.stringify(Payload),

        //         success: function (data) {
        //             console.log("PUT Success", data);
        //         },

        //         error: function (err) {
        //             console.log("PUT Error", err);
        //         }
        //     });
        // },

        // onPressdelete: function(){
        //   var productid = 7;
        //    var Payload =   {

        //                 Name: "DVD Player",
        //                 Description: "1080P Upconversion DVD Player",

        //   };

        //     jQuery.ajax({
        //         method: "DELETE",
        //         url: "V2/(S(as1ym1iynr5hbljchnl5ezpi))/OData/OData.svc/Products(7)",
        //         contentType: "application/json",
        //         data: JSON.stringify(Payload),

        //         success: function (data) {
        //             console.log("DELETE Success", data);
        //         },

        //         error: function (err) {
        //             console.log("DELETE Error", err);
        //         }
        //     });
        // },


        // onPostPress: function () {

        //     var oData = {
        //         name: "Test Product",
        //         price: 120,
        //         description: "Created via POST",
        //         category: "general"
        //     };

        //     jQuery.ajax({
        //         method: "POST",
        //         url: "https://northwind.vercel.app/api/products",
        //         contentType: "application/json",
        //         data: JSON.stringify(oData),

        //         success: function (data) {
        //             console.log("POST Success", data);
        //         },

        //         error: function (err) {
        //             console.log("POST Error", err);
        //         }
        //     });
        // },

        // onPressPut: function(){
        //     var Payload =   {
        //                 id: 7,
        //                 supplierId: 3,
        //                 categoryId: 2,
        //                 quantityPerUnit: "12 - 12 oz jars",
        //                 unitPrice: 40,
        //                 unitsInStock: 6,
        //                 unitsOnOrder: 0,
        //                 reorderLevel: 0,
        //                 discontinued: false,
        //                 name: "Northwoods Cranberry Sauce"
        //   };

        //    jQuery.ajax({
        //         method: "PUT",
        //         url: 'https://northwind.vercel.app/api/products/7',
        //         contentType: "application/json",
        //         data: JSON.stringify(Payload),

        //         success: function (data) {
        //             console.log("PUT Success", data);
        //         },

        //         error: function (err) {
        //             console.log("PUT Error", err);
        //         }
        //     });
        // },


        // onPressdelete: function(){
        //     var Payload =   {
        //                 id: 6,
        //                 supplierId: 3,
        //                 categoryId: 2,
        //                 quantityPerUnit: "12 - 12 oz jars",
        //                 unitPrice: 40,
        //                 unitsInStock: 6,
        //                 unitsOnOrder: 0,
        //                 reorderLevel: 0,
        //                 discontinued: false,
        //                 name: "Northwoods Cranberry Sauce"
        //   };

        //     jQuery.ajax({
        //         method: "DELETE",
        //         url: "https://northwind.vercel.app/api/products/6",
        //         contentType: "application/json",
        //         data: JSON.stringify(Payload),

        //         success: function (data) {
        //             console.log("DELETE Success", data);
        //         },

        //         error: function (err) {
        //             console.log("DELETE Error", err);
        //         }
        //     });
        // },


        // onPressPatch: function(){
        //     var Payload =   {
        //                 id: 2,
        //                 supplierId: 3,
        //                 categoryId: 2,
        //                 quantityPerUnit: "12 - 12 oz jars",
        //                 unitPrice: 90,
        //                 unitsInStock: 16,
        //                 unitsOnOrder: 0,
        //                 reorderLevel: 0,
        //                 discontinued: false,
        //                 name: "Northwoods Cranberry Sauce"
        //   };

        //     jQuery.ajax({
        //         method: "PATCH",
        //         url: "https://northwind.vercel.app/api/products/2",
        //         contentType: "application/json",
        //         data: JSON.stringify(Payload),

        //         success: function (data) {
        //             console.log("Patch Success", data);
        //         },

        //         error: function (err) {
        //             console.log("Patch Error", err);
        //         }
        //     });
        // }












        handleUploadComplete: function (oEvent) {
            // Please note that the event response should be taken from the event parameters but for our test example, it is hardcoded.

            var sResponse = "File upload complete. Status: 200",
                iHttpStatusCode = parseInt(/\d{3}/.exec(sResponse)[0]),
                sMessage;

            if (sResponse) {
                sMessage = iHttpStatusCode === 200 ? sResponse + " (Upload Success)" : sResponse + " (Upload Error)";
                MessageToast.show(sMessage);
            }
        },

        handleUploadPress: function () {
            var oFileUploader = this.byId("fileUploader");
            oFileUploader.checkFileReadable().then(function () {
                oFileUploader.upload();
            }, function (error) {
                MessageToast.show("The file cannot be read. It may have changed.");
            }).then(function () {
                oFileUploader.clear();
            });
        }


    });
});