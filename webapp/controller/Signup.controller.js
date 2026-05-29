sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "employee/onboarding/model/auth",
  "sap/m/MessageToast"
], function (Controller, Auth, MessageToast) {

  return Controller.extend("employee.onboarding.employee.onboarding.controller.Signup", {

    onSignup() {

      let user = {
        name: this.byId("name").getValue(),
        email: this.byId("email").getValue(),
        password: this.byId("password").getValue(),
        role: this.byId("role").getSelectedKey()
      };

      if (!user.name || !user.email || !user.password) {
        MessageToast.show("Fill all fields ❗");
        return;
      }

      Auth.signup(user);

      MessageToast.show("Account Created ✅");

      this.getOwnerComponent().getRouter().navTo("login");
    },

    goLogin() {
      this.getOwnerComponent().getRouter().navTo("login");
    }

  });
});