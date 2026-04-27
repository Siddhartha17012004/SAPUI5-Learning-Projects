/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["odataapp/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
