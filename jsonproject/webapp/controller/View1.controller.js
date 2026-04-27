sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox"
], (Controller, JSONModel ) => {
    "use strict";

    return Controller.extend("jsonproject.controller.View1", {
        onInit:function(){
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
                  var listCompany = new JSONModel();
                this.getView().setModel(listCompany, "listModel")
                this._ListCompanyDetailes();

            // 1st way to store the data in a model
                var empModel = new sap.ui.model.json.JSONModel(employeeDetails);
                this.getView().setModel(empModel);
                this.getView().setModel(empModel, "appModel");
                console.log(this.getView().getModel().getData());
                            var companyData = {
                    "company": {
                        "name": "Badge Bytes.",
                        "addres": "pahala street.",
                        "code": "03301"

                    },
                 
                    
                };

                var oCompanyModel = new JSONModel(companyData);
                this.getView().setModel(oCompanyModel, "NewModel");


                var StudentData = {
                       "StudentDetailes":{
                       "studentId": "S1001",
                       "studentName": "siddhartha rout",
                       "department": "Computer Science",
                       "address": "sanagam, keonjhar"
                       }
                } 
                var oStudentName = new JSONModel(StudentData);
                this.getView().setModel(oStudentName,"NewStudent")
            },




            //}
            // onPressButton : function(){
            //   var empData=  this.getView().getModel("appModel").getData();
            //   var empAdd= empData.employees[0].address[0].at;
            //   console.log(empAdd);
            //     alert(empAdd);
            // },
            // onPressButton : function(oEvent){
            //     console.log("Event:" +oEvent)
            //   var empData= this.getView().getModel("appModel");
            //   var empAdd= empData.getData();
            //   var sangamValue= empAdd.employees[2].age;
            //   alert(sangamValue)
            // },

            //  onInit() {

            //  },

            //  onInputLiveChange: function (oEvent) {
            //  var sValue = this.getView().byId("sValue3").getValue();

            //  if (sValue=== "-") {
            //     alert("Negative");
            //  } else {

            //  }

            // var inputValue = oEvent.getParameter("value");
            // if (inputValue.includes("-")) {
            //     alert("Negative");
            // } else {

            // }
            //or

            // var inputValue = oEvent.getParameters("value");
            // if (inputValue.value.includes("-")) {
            //     alert("negative");
            // }

            // }

            //   onInput:function() {
            //      var data=this.getView().byId("sValue3").getValue();
            //      if(data === "-"){
            //         alert("you entered negetive number");
            //      }

            //   }

            _ListCompanyDetailes:function(){
                var oCompanyData = {
                    companies : [
		{
			name : "Acme Inc.",
			city: "Belmont",
			state: "NH",
			county: "Belknap",
			revenue : "123214125.34"  
		},{
			name : "Beam Hdg.",
			city: "Hancock",
			state: "NH",
			county: "Belknap",
			revenue : "3235235235.23"  
		},{
			name : "Carot Ltd.",
			city: "Cheshire",
			state: "NH",
			county: "Sullivan",
			revenue : "Not Disclosed"  
		}]
        
                }
                this.getView().getModel("listModel").setData(oCompanyData)
            }
    
           

        });
});