/*global QUnit*/

sap.ui.define([
	"employee/onboarding/employee/onboarding/controller/employeeonbording.controller"
], function (Controller) {
	"use strict";

	QUnit.module("employeeonbording Controller");

	QUnit.test("I should test the employeeonbording controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
