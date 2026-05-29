sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {

  return Controller.extend("employee.onboarding.employee.onboarding.controller.Dashboard", {

    onInit() {
      this._prepareChartData();
    },

    _prepareChartData() {
      let data = this.getView().getModel().getProperty("/employees") || [];

      let deptMap = {};

      data.forEach(emp => {
        let d = emp.department || "Others";
        deptMap[d] = (deptMap[d] || 0) + 1;
      });

      let chartData = Object.keys(deptMap).map(k => ({
        dept: k,
        count: deptMap[k]
      }));

      this.getView().setModel(new JSONModel({
        data: chartData
      }), "chart");
    },

    goEmployees() {
      this.getOwnerComponent().getRouter().navTo("employees");
    },

    goProfile() {
      this.getOwnerComponent().getRouter().navTo("profile");
    }

  });
});
