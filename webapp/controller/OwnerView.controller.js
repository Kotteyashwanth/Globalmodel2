sap.ui.define([
  "sap/ui/core/mvc/Controller"
], function (Controller) {
  "use strict";

  return Controller.extend("project8.controller.OwnerView", {

    onSelectCustomer: function (oEvent) {

      var oContext = oEvent.getSource().getBindingContext("globalModel");
      var oCustomer = oContext.getObject();

      var oModel = this.getOwnerComponent().getModel("globalModel");

      // Store selected customer
      oModel.setProperty("/selectedCustomer", oCustomer);

      // Navigate to edit page
      this.getOwnerComponent().getRouter().navTo("edit");
    }

  });
});