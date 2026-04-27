sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
   
], (Controller,JSONModel) => {
    "use strict";

    return Controller.extend("ui5project.controller.Employee", {
        onInit: function() {
             var oData = {
        employees: [
            {
                name: "Debasish",
                age: 22,
                designation: "Sap Consultant",
                presentDays: 22,
                salary: 50000
            },
            {
                name: "Suvendu",
                age: 26,
                designation: "SAP BTP Developer",
                presentDays: 23,
                salary: 45000
            },
            {
                name: "Nitin",
                age: 22,
                designation: "Tester",
                presentDays: 22,
                salary: 40000
            },
            {
                name: "Kritika",
                age: 26,
                designation: "Manager",
                presentDays: 20,
                salary: 30000
            },
            {
                name: "Subhashree",
                age: 26,
                designation: "SAP BTP",
                presentDays: 16,
                salary: 40000
            },
                {
                name: "Shouban",
                age: 17,
                designation: "Tester",
                presentDays: 17,
                salary: 35000
            },
                {
                name: "Rudra",
                age: 23,
                designation: "SAP BTP",
                presentDays: 23,
                salary: 25000
            },
                {
                name: "Saee",
                age: 25,
                designation: "SAP UI5",
                presentDays: 7,
                salary: 15000
            },    {
                name: "Asish",
                age: 25,
                designation: "SAP UI5",
                presentDays: 23,
                salary: 15000
            },
                {
                name: "Siddhartha",
                age: 12,
                designation: "SAP UI5",
                presentDays: 12,
                salary: 15000
            }
        ]
    };

     var oEmpModel = new JSONModel(oData);
    this.getView().setModel(oEmpModel, "EmpModel")


}

        


    });
});