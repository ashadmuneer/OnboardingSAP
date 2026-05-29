sap.ui.define([
    "sap/ui/core/UIComponent",
    "employee/onboarding/employee/onboarding/model/models",
    "sap/ui/model/json/JSONModel"
], function (UIComponent, models, JSONModel) {
    "use strict";

    return UIComponent.extend("employee.onboarding.employee.onboarding.Component", {

        metadata: {
            manifest: "json"
        },

        init: function () {

            // ✅ base init
            UIComponent.prototype.init.apply(this, arguments);

            // ✅ device model (default Fiori generator)
            this.setModel(models.createDeviceModel(), "device");

            // ✅ your app data model
            let data = JSON.parse(localStorage.getItem("empData")) || {
                employees: []
            };

            this.setModel(new JSONModel(data));

            // ✅ user model
            let user = JSON.parse(localStorage.getItem("currentUser"));
            this.setModel(new JSONModel(user), "user");

            // ✅ routing
            this.getRouter().initialize();
        }

    });
});