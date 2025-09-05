sap.ui.define([
    "sap/ui/core/mvc/Controller",
      "sap/ui/model/resource/ResourceModel",
      "sap/ui/model/json/JSONModel",
], (Controller,ResourceModel,JSONModel) => {
    "use strict";

    return Controller.extend("com.vijay.sap.sap1.controller.Sap1", {
        onInit() {
            const studentData={
          userName:"vijay",
          password:"Vicky22"
        };
        const model= new JSONModel(studentData);
        this.getView().setModel(model);

        const i18ndata = new ResourceModel({
            bundleName: "com.vijay.sap.sap1.i18n.i18n"
         });
         this.getView().setModel(i18ndata, "i18n");
        },
        onButtonPress() {
        // Handle button press event
        alert("Button pressed!");
        MessageToast.show("Button has been pressed!");
        const oBundle = this.getView().getModel("i18n").getResourceBundle();
         const usernamedata = this.getView().getModel().getProperty("/userName");
         const [usernamedata2] = this.getView().getModel().getProperty("/password");
         const sMsg = oBundle.getText("helloMsg", [usernamedata], [usernamedata2]);
      },
      async dialogOpen(){
        this.oDialog ??=await this.loadFragment({
                name: "com.vijay.sap.sap1.view.dialog"
            });
        
            this.oDialog.open();
      },
      onCloseDialog(){
        this.byId("fragmentDialog").close();
      }
    });
});