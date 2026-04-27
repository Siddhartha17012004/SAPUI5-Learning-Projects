// const { jsxs } = require("react/jsx-runtime");

sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "../model/formatter",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/model/resource/ResourceModel"

], (Controller, JSONModel, formatter, Filter, FilterOperator, ResourceModel) => {
    "use strict";

    return Controller.extend("bindingproject.controller.View1", {
        formatter: formatter,
        onInit() {

            // const stdvalue = this.getOwnerComponent().getModel("i18n").getResorceBundle().getText("StudentId");
            //  var empD2 ={
            //          Employees: [
            //               { EmpId: "E001", Name: "Suvendu", Age: 25, City: "Bhubaneswar" },
            //               { EmpId: "E002", Name: "Rohit", Age: 17, City: "Mumbai" },
            //               { EmpId: "E003", Name: "Anita", Age: 30, City: "Delhi" },
            //               { EmpId: "E004", Name: "Karan", Age: 15, City: "Hyderabad" },
            //               { EmpId: "E005", Name: "Priya", Age: 22, City: "Chennai" }
            //             ]
            //         }

            // var empD = {
            //     "Employees": [
            //         {
            //             EmpId: "E001",
            //             Name: "Siddhartha",
            //             Department: "Intern",
            //             Salary: 25000,
            //             age: 9
            //         },
            //         {
            //             EmpId: "E002",
            //             Name: "Asish",
            //             Department: "Intern",
            //             Salary: 25000,
            //             age: 12
            //         },
            //         {
            //             EmpId: "E003",
            //             Name: "sai",
            //             Department: "Intern",
            //             Salary: 25000,
            //             age: 16
            //         },
            //         {
            //             EmpId: "E004",
            //             Name: "Subhashree di",
            //             Department: "Project Head",
            //             Salary: 95000,
            //             age: 46
            //         },
            //         {
            //             EmpId: "E005",
            //             Name: "Shobhan vai",
            //             Department: "IT",
            //             Salary: 90000,
            //             age: 32
            //         }
            //     ]
            // }

            //   var oEmpModel = new JSONModel(empD);
            //   this.getView().setModel(oEmpModel, "EmpModel2");


            //   var oviewModel = new JSONModel();
            //   this.getView().setModel(oviewModel, "viewModel2");

            //  var oEmpModel2 = new JSONModel(empD2);
            //  this.getView().setModel(oEmpModel2, "EmpModel3")

            //   qn no 2 where we click on a form it show the value in table format

            // var studentData = {
            //     newStudent: {
            //         StudentID: "",
            //         StudentNAME: "", 
            //         StudentAge: "",
            //         StudentCourse: "",
            //         StudentCity: ""
            //     },
            //     student: []
            // }
            // var oEmpModel = new JSONModel(studentData);
            // this.getView().setModel(oEmpModel, "EmpModel");

            // var oviewModel = new JSONModel();
            // this.getView().setModel(oviewModel, "viewModel");

        },


        // onSearchEmpData: function (oEvent) {
        //     var oTable = this.getView().byId("EmpIdTable2");
        //     var sFilter = [];
        //     var oBinding = oTable.getBinding("items");
        //     var oSearchData = oEvent.getParameter("query");
        //     if (oSearchData) {
        //         sFilter.push(new Filter("EmpId", FilterOperator.EQ, oSearchData));

        //     }
        //     oBinding.filter(sFilter);
        // },




        //  onRowClick: function(oEvent){
        //     var oItem = oEvent.getParameter("listItem");
        //     var oContext = oItem.getBindingContext("EmpModel3");
        //     var oData = oContext.getObject();
        //     var sPath= oContext.getPath();
        //     var oRouter = this.getOwnerComponent().getRouter();
        //     oRouter.navTo("RouteDetails", {
        //         EmpId: window.encodeURIComponent(oData.StudentID),
        //         sPath: window.encodeURIComponent(sPath)

        //     });


        //  }


        onRowClick2: function () {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("RouteDetails")
        }
   
        








        //Dialogs and fragments

        // async onOpenDialog() {

        //     this.oDialog ??= await this.loadFragment({
        //         name: "bindingproject.fragment.dialog"
        //     });

        //     this.oDialog.open();
        // },

        // onYesPress: function () {
        //     this.oDialog.close();
        // },
        // onClosepress: function () {
        //     this.oDialog.close();
        // },

        //qn 3 

        //     async empDEtailes() {

        //     this.oDialog ??= await this.loadFragment({
        //         name: "bindingproject.fragment.dialog"
        //     });

        //     this.oDialog.open();
        // },


        // onCloseDialog: function(){
        //     this.oDialog.close();
        // },
        // onCancelPress: function () {
        //     this.oDialog.close();
        // },
        // onSavePress: function (){
        //     sap.m.MessageToast.show("Employee Saved Successfully");
        //     this.oDialog.close();
        // }

        //  onRowClick: function(oEvent){
        //     var oEmp = oEvent.getParameter("listItem");
        //     var oContext = oEmp.getBindingContext("EmpModel2");
        //     var oData = oContext.getObject();
        //     this.getView().getModel("viewModel2").setData(oData);
        //  },



        //      async empDEtailes() {

        //         this.oDialog ??= await this.loadFragment({
        //             name: "bindingproject.fragment.dialog"
        //         });

        //         this.oDialog.open();
        //     },


        //       async onRowClick(oEvent) {
        //            var oEmp = oEvent.getParameter("listItem");
        //            var oContext = oEmp.getBindingContext("EmpModel2");
        //            var oData = oContext.getObject();
        //            this.getView().getModel("viewModel2").setData(oData);

        //               this.oDialog ??= await this.loadFragment({
        //                  name: "bindingproject.fragment.dialog"
        //        });

        //     this.oDialog.open();
        // },








        // onCloseDialog: function(){
        //     this.oDialog.close();
        // },



        // onRowClick: function(oEvent){
        //     var oItem = oEvent.getParameter("listItem");
        //     var oContext = oItem.getBindingContext("EmpModel");
        //     var oData = oContext.getObject();
        //     this.getView().getModel("viewModel").setData(oData);

        //  },

        // onSave: function () {
        //     var empStd = this.getView().getModel("EmpModel");
        //     var oempStd = empStd.getProperty("/newStudent");
        //     var oStudent = empStd.getProperty("/student");
        //     oStudent.push(oempStd);
        //     empStd.setProperty("/student", oStudent);
        //     var sData = {
        //         StudentID: "",
        //         StudentNAME: "",
        //         StudentAge: "",
        //         StudentCourse: "",
        //         StudentCity: ""
        //     };
        //     empStd.setProperty("/newStudent", sData)



        // },

        // close: function(){
        //     var empStd = this.getView().getModel("EmpModel");
        //     var saeData = {
        //         StudentID: "",
        //         StudentNAME: "",
        //         StudentAge: "",
        //         StudentCourse: "",
        //         StudentCity: ""
        //     };
        //     empStd.setProperty("/newStudent", saeData);4
        //     empStd.refresh();

        // }




    });


});