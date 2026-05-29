sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageToast"
], function (Controller, MessageToast) {

  return Controller.extend("employee.onboarding.employee.onboarding.controller.Profile", {

    onLogout() {
      localStorage.removeItem("currentUser");
      MessageToast.show("Logged Out ✅");

      this.getOwnerComponent().getRouter().navTo("login");
    },

    goDashboard() {
      this.getOwnerComponent().getRouter().navTo("dashboard");
    }

  });
});