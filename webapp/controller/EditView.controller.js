sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageToast"
], function (Controller, MessageToast) {
  "use strict";

  return Controller.extend("project8.controller.EditView", {

    onSave: function () {

      var oModel = this.getOwnerComponent().getModel("globalModel");

      MessageToast.show("Updated Successfully");

      // Check if owner is editing (selectedCustomer exists)
      var selectedCustomer = oModel.getProperty("/selectedCustomer");

      if (selectedCustomer) {
        // Owner flow
        oModel.setProperty("/selectedCustomer", null);
        this.getOwnerComponent().getRouter().navTo("owner");
      } else {
        // Customer flow
        this.getOwnerComponent().getRouter().navTo("customer");
      }

    }

  });
});