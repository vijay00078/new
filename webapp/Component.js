sap.ui.define([
    "sap/ui/core/UIComponent",
    "com/vijay/sap/sap1/model/models",
    "sap/ui/core/mvc/XMLView",
], (UIComponent, models,XMLView) => {
    "use strict";

    XMLView.create({
		viewName: "com.vijay.sap.sap1.view.App"
	}).then((oView) => oView.placeAt("content"));

    return UIComponent.extend("com.vijay.sap.sap1.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {
            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);

            // set the device model
            this.setModel(models.createDeviceModel(), "device");

            // enable routing
            this.getRouter().initialize();
        }
    });
});