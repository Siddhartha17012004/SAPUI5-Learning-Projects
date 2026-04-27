sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "../model/formatter",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], (Controller, formatter, Filter, FilterOperator) => {
    "use strict";

    return Controller.extend("odataapp.controller.odataView", {
        formatter: formatter,
        onInit() {
          
        },


        // for fillter

         onSearch: function(oEvent){
                  var oTable = this.getView().byId("productTable");
                var sFilter = [];
                var oBinding = oTable.getBinding("items");
                var oSearchData = oEvent.getParameter("query");
                if (oSearchData) {
                    sFilter.push(new Filter("Name", FilterOperator.EQ, oSearchData));

                }
                oBinding.filter(sFilter); 
         },


        // for refresh

         onRefresh: function(){
            var oTable = this.byId("productTable");
            var oBinding = oTable.getBinding("items");

            oBinding.refresh();
         },


          onClicktoOpen: function () {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("RouteDetails2")
        },

onItemPress: function(oEvent){

    var oItem = oEvent.getParameter("listItem"); // correct name

    var oContext = oItem.getBindingContext();

    var spath = oContext.getPath();  // example: /Products(1)

    var oRouter = this.getOwnerComponent().getRouter();

    oRouter.navTo("RouteDetails2", {
        spath:window.encodeURIComponent(spath)
    });

}




      


  





    });
});










