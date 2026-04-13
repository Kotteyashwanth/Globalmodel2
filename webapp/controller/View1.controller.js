sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel",
  "sap/m/MessageToast"
], function (Controller, JSONModel, MessageToast) {
  "use strict";

  return Controller.extend("project8.controller.View1", {

    onInit: function () {
      var oModel = new JSONModel({
        isCustomer: false,
        isOwner: false,
        custId: "",
        custName: "",
        username: "",
        password: ""
      });
      this.getView().setModel(oModel, "loginModel");
    },

    onCustomerSelect: function () {
      this.getView().getModel("loginModel").setData({
        isCustomer: true,
        isOwner: false
      });
    },

    onOwnerSelect: function () {
      this.getView().getModel("loginModel").setData({
        isCustomer: false,
        isOwner: true
      });
    },

    onCustomerLogin: function () {
      var oLogin = this.getView().getModel("loginModel");
      var id = oLogin.getProperty("/custId");
      var name = oLogin.getProperty("/custName");

      var oModel = this.getOwnerComponent().getModel("globalModel");
      var customers = oModel.getProperty("/customers");

      var user = customers.find(function (c) {
        return c.id === id && c.name === name;
      });

      if (user) {
        oModel.setProperty("/currentUser", user);
        this.getOwnerComponent().getRouter().navTo("customer");
      } else {
        MessageToast.show("Invalid Customer Details");
      }
    },

    onOwnerLogin: function () {
      var oLogin = this.getView().getModel("loginModel");
      var username = oLogin.getProperty("/username");
      var password = oLogin.getProperty("/password");

      if (username === "admin" && password === "admin") {
        this.getOwnerComponent().getRouter().navTo("owner");
      } else {
        MessageToast.show("Invalid Admin Credentials");
      }
    }

  });
});