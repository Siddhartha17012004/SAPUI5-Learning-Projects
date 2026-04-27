/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["ui5project/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
