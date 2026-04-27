/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["jsonproject/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
