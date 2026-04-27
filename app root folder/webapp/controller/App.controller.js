sap.ui.define([
   "sap/ui/core/mvc/Controller",
   "sap/m/MessageToast",
   "sap/ui/model/json/JSONModel",
   "sap/m/Text"
], (Controller, MessageToast, JSONModel, Text) => {
   "use strict";

   return Controller.extend("ui5.walkthrough.controller.App", {
      onInit() {
         // set data model on view
         const oData = {
            recipient : {
               name : "Hello World"
            }
         };
         const oModel = new JSONModel(oData);
         this.getView().setModel(oModel,'Odata');
         var employeeDetails = {
                employees: [
                    {
                        name: "Sidharth",
                        age: 23,
                        address: [
                            {
                                at: "Sangam"
                            },
                            {
                                at: "bbsr"
                            }
                        ]
                    },
                    {
                        name: "Sai",
                        age: 23,
                        address: [
                            {
                                at: "xy"
                            },
                            {
                                at: "ctk"
                            }
                        ]
                    },
                    {
                        name: "Ashish",
                        age: 23,
                        address: [
                            {
                                at: "xz"
                            },
                            {
                                at: "DU"
                            }
                        ]
                    }
                ]
            };

            // 1st way to store the data in a model
            var empModel = new sap.ui.model.json.JSONModel(employeeDetails);
            this.getView().setModel(empModel);
            this.getView().setModel(empModel, "appModel");
      },

      onShowHello() {
         MessageToast.show("Hello World");
      },

      
   // onPress:function(){
   //    var oFastName= this.getView().byId("fname").getValue("");
   //    var oLastName= this.getView().byId("lname").getValue("");
   //   var sFullName = oFastName + " " + oLastName;
   //    this.getView().byId("bton").addItem(sFullName);
   // }
     
   onPress: function() {
         var empData = this.getView().getModel("appModel").getData();
         console.log(empData);
         }
   }); 
});