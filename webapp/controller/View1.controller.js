sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("task.task2.controller.View1", {
        onInit() {
            var oModel=new sap.ui.model.json.JSONModel();
            oModel.loadData("model/equipment.json");
            this.getView().setModel(oModel);
        },
        onRowSelect:function(oEvent){
            var oSelectedItem = oEvent.getParameter("listItem");
            var oContext = oSelectedItem.getBindingContext(); // it contains metadata and that row path
            var sPath = oContext.getPath(); // e.g., "/Form/0"
            var sIndex = sPath.split("/")[2];  // geting the path index ex"["","Form","0"]
            var oRouter=this.getOwnerComponent().getRouter();
            oRouter.navTo("RouteView2",{
                view2Id:sIndex
            })
        }
    });
});