sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageToast",
  "sap/ui/model/Filter",
  "sap/ui/model/FilterOperator"
], function (Controller, MessageToast, Filter, FilterOperator) {

  return Controller.extend("employee.onboarding.employee.onboarding.controller.Employee", {

    onAdd() {
      let oModel = this.getView().getModel();
      let data = oModel.getProperty("/employees");

      let name = this.byId("name").getValue();
      let dept = this.byId("dept").getValue();

      if (!name || !dept) {
        MessageToast.show("Enter all details ❗");
        return;
      }

      data.push({
        id: "EMP" + Date.now(),
        name: name,
        department: dept,
        status: "New"
      });

      oModel.refresh();

      localStorage.setItem("empData", JSON.stringify(oModel.getData()));

      MessageToast.show("Employee Added ✅");

      this.byId("name").setValue("");
      this.byId("dept").setValue("");
    },

    onDelete(oEvent) {
      let oModel = this.getView().getModel();
      let arr = oModel.getProperty("/employees");

      let path = oEvent.getSource().getBindingContext().getPath();
      let index = path.split("/")[2];

      arr.splice(index, 1);

      oModel.refresh();

      localStorage.setItem("empData", JSON.stringify(oModel.getData()));

      MessageToast.show("Deleted ❌");
    },

    onEdit() {
      MessageToast.show("Edit feature can be extended ✏️");
    },

    onSearch(oEvent) {
      let query = oEvent.getParameter("newValue");

      let oTable = this.byId("empTable");
      let binding = oTable.getBinding("items");

      let filters = [];

      if (query) {
        filters.push(new Filter({
          filters: [
            new Filter("name", FilterOperator.Contains, query),
            new Filter("department", FilterOperator.Contains, query)
          ],
          and: false
        }));
      }

      binding.filter(filters);
    }

  });
});