sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "employee/onboarding/employee/onboarding/model/auth",
    "sap/m/MessageToast"
], function (Controller, Auth, MessageToast) {
    "use strict";

    return Controller.extend("employee.onboarding.employee.onboarding.controller.Login", {

        onLogin: function () {
            let email = this.byId("email").getValue();
            let password = this.byId("password").getValue();

            let user = Auth.login(email, password);

            if (user) {
                localStorage.setItem("currentUser", JSON.stringify(user));
                MessageToast.show("Login Successful ✅");

                this.getOwnerComponent().getRouter().navTo("dashboard");
            } else {
                MessageToast.show("Invalid Credentials ❌");
            }
        },

        goSignup: function () {
            this.getOwnerComponent().getRouter().navTo("signup");
        }

    });
});
``