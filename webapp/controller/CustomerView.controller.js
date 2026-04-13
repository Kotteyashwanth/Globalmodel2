sap.ui.define([
  "sap/ui/core/mvc/Controller"
], function (Controller) {
  "use strict";

  return Controller.extend("project8.controller.CustomerView", {

    onEdit: function () {
      this.getOwnerComponent().getRouter().navTo("edit");
    }

  });
});