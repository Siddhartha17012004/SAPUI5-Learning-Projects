sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], (Controller, MessageToast) => {
    "use strict";

    return Controller.extend("ui5project.controller.View1", {
        onInit() {


        },


        onLogin: function () {
            var Username = this.byId("username").getValue();
            var UserPass = this.byId("password").getValue();

            var aUsers = [
                { username: "Siddhartha", password: "987654321"},
                { username: "Debasish", password: "987654321" },
                { username: "Suvendu", password: "987654321" },
                { username: "Subhashree", password: "987654321" },
                { username: "Kritika", password: "987654321" },
                { username: "Shouban", password: "987654321" },
                { username: "Rudra", password: "987654321" },
                { username: "Nitin", password: "987654321" },
                { username: "Saee", password: "987654321" },
                { username: "Ashish", password: "987654321" }
            ];

            var isValid = aUsers.some(function (user) {
                return user.username === Username && user.password === UserPass;
            });

            if (isValid) {
                var oRouter = this.getOwnerComponent().getRouter();
                oRouter.navTo("RouteLogin");
            } else {
                MessageToast.show("Invalid Username or Password");
            }
            // if (Username === "Siddhartha" && UserPass === "98765432") {
            //     var oRouter = this.getOwnerComponent().getRouter();
            //     oRouter.navTo("RouteLogin")
            // } else {
            //     MessageToast.show("Invalid Username or Password");
            // }
        }

    });
});