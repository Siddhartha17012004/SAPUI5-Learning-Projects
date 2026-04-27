sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"

], (Controller, MessageToast) => {
    "use strict";

    return Controller.extend("odataapp.controller.Details", {

        onInit() {
            const oRouter = this.getOwnerComponent().getRouter();

            oRouter.getRoute("RouteDetails2")
                .attachPatternMatched(this._onObjectMatched, this);
        },

           
     _onObjectMatched : function(oEvent){
        var sArguments = oEvent.getParameter("arguments");
    // //   var sEmpid=sArguments.EmpId;
        var spath= window.decodeURIComponent(sArguments.spath);
        this.byId("asish").bindElement({
	 			path: spath,
	 	 	});

},

        onSave: function () {
            var oModel = this.getOwnerComponent().getModel();
            var iID = this.byId("productId").getValue();
            var sName = this.byId("name").getValue();
            var sDescription = this.byId("description").getValue();

            var oReleaseDate = this.byId("releaseDate").getDateValue();
            var oDiscontinuedDate = this.byId("discontinuedDate").getDateValue();

            var iRating = parseInt(this.byId("rating").getValue());
            var sPrice = this.byId("price").getValue();   


            // create payload
            var oData = {
                "ID": parseInt(iID),
                "Name": sName,
                "Description": sDescription,
                "ReleaseDate": oReleaseDate,
                "DiscontinuedDate": oDiscontinuedDate,
                "Rating": iRating,
                "Price": sPrice
            };

            oModel.create("/Products", oData,{
                success: function (odata) {
                  
                    console.log(odata);
                    MessageToast.show("Product Created");

                  this.getOwnerComponent().getRouter().navTo("RouteodataView");   
                }.bind(this),
                 error: function (err) {
                    console.log(err);
                    MessageToast.show("it have some error so try it again")
                }
            })
        },


        onCancel: function () {

            this.getOwnerComponent().getRouter().navTo("RouteodataView");

        }
    });


});





