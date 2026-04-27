// const { jsxs } = require("react/jsx-runtime");

sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",


], (Controller, JSONModel) => {
    "use strict";

    return Controller.extend("bindingproject.controller.Details", {

           onInit() {
                 const oRoter = this.getOwnerComponent().getRouter();
                 oRoter.getRoute("RouteDetails").attachPatternMatched(this.onObjectMatched, this);
            },

            onObjectMatched: function(oEvent){
                   var sArguments = oEvent.getParameter("arguments");
                  var  sStudentID = sArguments.sStudentID;
                   var sPath = window.decodeURIComponent(sArguments.sPath);


                   this.getView().bindElement({
                    path: sPath,
                    model:"EmpModel2"
                   });


                // var studentData = {
                //     newStudent: {
                //         StdId: "",
                //         Name: "", 
                //         Age: "",
                //         City: ""
                //     },
                //     student: []
                // }


                 var sData = {
                           "StudentID": "",
                            "StudentNAME": "",
                            "StudentAge": "",
                            "StudentCourse": "",
                            "StudentCity": ""
                      };
           var ostdModel = new JSONModel(sData);
                this.getView().setModel(ostdModel, "stdModel");
             empStd.setProperty("/newStudent", sData)
                      var oRouter = this.getOwnerComponent().getRouter();
                      oRouter.navTo("RouteView1");

            },




           },


  
        // onSave: function () {
        //           var empStd = this.getView().getModel("EmpModel2");
        //           var oempStd = empStd.getProperty("/newStudent");
        //           var oStudent = empStd.getProperty("/student");
        //           oStudent.push(oempStd);
        //           empStd.setProperty("/student", oStudent);
        //           var sData = {
        //                    "StudentID": "",
        //                    "StudentNAME": "",
        //                    "StudentAge": "",
        //                    "StudentCourse": "",
        //                    "StudentCity": ""
        //                 };
        //          empStd.setProperty("/newStudent", sData)
        //              var oRouter = this.getOwnerComponent().getRouter();
        //              oRouter.navTo("RouteView1");
              
        // }




 



    });


});