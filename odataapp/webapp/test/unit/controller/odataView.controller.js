/*global QUnit*/

sap.ui.define([
	"odataapp/controller/odataView.controller"
], function (Controller) {
	"use strict";

	QUnit.module("odataView Controller");

	QUnit.test("I should test the odataView controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
