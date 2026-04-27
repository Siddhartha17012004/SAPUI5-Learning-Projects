sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller, JSONModel) => {
    "use strict";

    return Controller.extend("ui5project.controller.Reports", {
        onInit: function () {

            var oData = {
                employees: [
                    { name: "Debasish", presentDays: 22 },
                    { name: "Suvendu", presentDays: 23 },
                    { name: "Subhashree", presentDays: 16 },
                    { name: "Nithin", presentDays: 22 },
                    { name: "Rudra", presentDays: 23 },
                    { name: "Shouban", presentDays: 17 },
                    { name: "Siddhartha", presentDays: 12 },
                    { name: "Saeee", presentDays: 7 },
                    { name: "Asish", presentDays: 23 },
                    { name: "Kritika", presentDays: 20 }
                ]
            };

            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel, "EmpModel");
        }
    });
});