sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], (Controller, MessageToast) => {
    "use strict";

    return Controller.extend("ui5project.controller.login", {
        onInit() {


        },

     onItemSelect: function(oEvent){
        var ekey = oEvent.getParameter("item").getKey();
        // this.getOwnerComponent().getRouter().navTo(ekey);
        var oRouter = this.getOwnerComponent().getRouter();

        if(ekey === "Dashboard"){
          oRouter.navTo("RouteView3");
        }
        if(ekey === "Employee"){
          oRouter.navTo("Employee");
        }
        if(ekey === "Reports"){
           oRouter.navTo("RouteView5");
        }
      }

    });
});