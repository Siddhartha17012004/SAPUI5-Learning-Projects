/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["destination/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
