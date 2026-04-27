sap.ui.define([
    // "sap/m/Text"
    "sap/ui/core/mvc/XMLView"
], (XMLView) => {
	"use strict";
	// alert("UI5 is ready");
    // new Text({
	// 	text: "Hello World"
	// }).placeAt("content");
    
	XMLView.create({
		viewName: "ui5.walkthrough.view.App"
	}).then((oView) => oView.placeAt("content"));
});