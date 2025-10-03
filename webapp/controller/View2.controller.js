sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("task.task2.controller.View2", {
        onInit() {
            var oModel=new sap.ui.model.json.JSONModel();
            oModel.loadData("model/equipment.json");
            this.getView().setModel(oModel);
            var oModel=new sap.ui.model.json.JSONModel();
            oModel.loadData("model/generalData.json");
            this.getView().setModel(oModel,"genModel");

            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.attachRoutePatternMatched(this._onRouteMatched, this);
          
        },
        _onRouteMatched:function(oEvent){
            var sIndex = oEvent.getParameter("arguments").view2Id;
            var sPath = "/equipment/" + sIndex;
    
         // Bind the view to the selected item
            this.getView().bindElement({
            path: sPath,
             });

        },

        BackToView1:function(){
           var oRouter=this.getOwnerComponent().getRouter();
           oRouter.navTo("RouteView1"); 
        }
        
    });
});