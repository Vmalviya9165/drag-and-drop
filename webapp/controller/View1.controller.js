sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/Fragment",
    "sap/ui/core/dnd/DragInfo",
    "sap/ui/core/dnd/DropInfo",
    "sap/ui/core/dnd/DragDropInfo",
], function (Controller, Fragment, DragInfo, DropInfo, DragDropInfo) {
    "use strict";

    return Controller.extend("project2.controller.View1", {
        onInit: function () {

            const aPanels = [
                // Phase 1
                { orderId: "1", modelType: "A320 CEO", phase: "1", colorClass: "magentaHeader" },
                { orderId: "2", modelType: "A330 NEO", phase: "1", colorClass: "blueHeader" },

                // Phase 2
                { orderId: "1", modelType: "A330 NEO", phase: "2", colorClass: "blueHeader" },
                { orderId: "3", modelType: "A321 NEO", phase: "2", colorClass: "yellowHeader" },

                // Phase 3
                { orderId: "1", modelType: "A330 CEO", phase: "3", colorClass: "greenHeader" },
                { orderId: "2", modelType: "A320 NEO", phase: "3", colorClass: "orangeHeader" },

                // Phase 4
                { orderId: "1", modelType: "A321 NEO", phase: "4", colorClass: "yellowHeader" },
                { orderId: "3", modelType: "A330 CEO", phase: "4", colorClass: "greenHeader" },
                { orderId: "2", modelType: "A320 CEO", phase: "4", colorClass: "magentaHeader" },

                // Phase 5
                { orderId: "1", modelType: "A330 NEO", phase: "5", colorClass: "blueHeader" },
                { orderId: "1", modelType: "A320 CEO", phase: "5", colorClass: "magentaHeader" },
                { orderId: "3", modelType: "A330 NEO", phase: "5", colorClass: "blueHeader" },

                // Phase 6
                { orderId: "1", modelType: "A321 NEO", phase: "6", colorClass: "yellowHeader" },
                { orderId: "1", modelType: "A320 CEO", phase: "6", colorClass: "magentaHeader" },
                { orderId: "2", modelType: "A330 CEO", phase: "6", colorClass: "greenHeader" },

                // Phase 7
                { orderId: "1", modelType: "A330 CEO", phase: "7", colorClass: "greenHeader" },
                { orderId: "1", modelType: "A330 NEO", phase: "7", colorClass: "blueHeader" },
                { orderId: "3", modelType: "A321 NEO", phase: "7", colorClass: "yellowHeader" },

                // Phase 8
                { orderId: "1", modelType: "A330 CEO", phase: "8", colorClass: "greenHeader" },
                { orderId: "1", modelType: "A320 CEO", phase: "8", colorClass: "magentaHeader" },
                { orderId: "2", modelType: "A330 NEO", phase: "8", colorClass: "blueHeader" },
                { orderId: "2", modelType: "Ratan Deepak Dubey", phase: "8", colorClass: "blueHeader" }
            ];

            aPanels.forEach(oData => {
                this._createPanel(oData);
            });

            for (let i = 1; i <= 8; i++) {
                const oVBox = this.byId(`panelContainer${i}`);
                if (oVBox) {
                    oVBox.addDragDropConfig(new DropInfo({
                        groupName: "Cards123",
                        drop: this.onDrop.bind(this)
                    }));
                }
            }

        },
       
        _createPanel: function (oData) {
            Fragment.load({
                id: `panel_${oData.orderId}_${oData.phase}`, // Unique ID prefix
                name: "project2.view.panel",
                controller: this
            }).then(oFragment => {
                const oModel = new sap.ui.model.json.JSONModel(oData);
                oFragment.setModel(oModel, "panel");

                oFragment.addDragDropConfig(new DragInfo({
                    groupName: "Cards123"
                }));

                this.byId(`panelContainer${oData.phase}`).addItem(oFragment);
            });
        },
        onDrop: function (oEvent) {
            const oDraggedControl = oEvent.getParameter("draggedControl");
            const oDropTarget = oEvent.getParameter("droppedControl");

            const oSourceParent = oDraggedControl.getParent();
            
            if (oSourceParent !== oDropTarget) {
                oSourceParent.removeItem(oDraggedControl);
                oDropTarget.addItem(oDraggedControl);
            }
            // }
        },
          
    });
});
