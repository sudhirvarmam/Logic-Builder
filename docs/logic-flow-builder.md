# Logic Flow Builder UI Component (Angular)

## UI Architecture Overview
- **Presentation layer**: `LogicFlowBuilderComponent` renders the canvas, nodes, and edges using an SVG + HTML hybrid.
- **State layer**: `LogicFlowStoreService` holds immutable UI state (nodes, edges, viewport) via Angular Signals.
- **History layer**: `LogicFlowHistoryService` maintains undo/redo stacks based on serialized state snapshots.
- **Layout layer**: `LogicFlowLayoutService` provides auto-layout strategies (vertical, horizontal, tree, DAG).
- **Renderer abstraction**: `LogicFlowRendererRegistryService` registers custom node templates per node type.

## Canvas & Layout Strategy
- Infinite canvas with pannable surface and grid overlay (snap-to-grid enabled by default).
- Zoom operations adjust viewport scale; fit-to-view resets zoom and pan.
- Auto-layout can be applied in vertical/horizontal/tree/DAG modes while preserving manual coordinates if disabled.

## Node & Edge Rendering Approach
- **SVG** for edges and connectors.
- **HTML** for nodes to support rich content, resize handles, and inline editing.
- **Slot-based templates** allow custom node renderers to be injected by node type.

## State & History Model
- Immutable state snapshots stored in `LogicFlowStoreService`.
- Undo/redo actions are state-based (serialized snapshots) and grouped per operation.

## Event & API Definitions
- Event contracts include: `onNodeAdded`, `onNodeRemoved`, `onNodeMoved`, `onNodeSelected`, `onEdgeConnected`,
  `onLayoutChanged`, `onUndo`, `onRedo`, `onZoomChanged`, `onCanvasPan`, `onContextMenuRequested`.
- Public API: `addNode`, `insertNodeBetween`, `removeNode`, `applyLayout`, `zoomIn`, `zoomOut`,
  `fitToView`, `undo`, `redo`, `exportLayout`, `importLayout`.

<<<<<<< codex/design-logic-flow-builder-ui-component-zgr1zo
## Test View
- The demo component provides a lightweight test harness for the builder UI:

```html
<owlgen-logic-flow-builder-demo></owlgen-logic-flow-builder-demo>
```

- The repository `index.html` is a default test page shell to host the demo component when wiring up the Angular bootstrap.

=======
>>>>>>> main
## Sample Usage Snippet
```ts
@Component({
  selector: 'owlgen-page',
  template: `
    <owlgen-logic-flow-builder
      [state]="flowState"
      [events]="flowEvents"
    ></owlgen-logic-flow-builder>
  `,
})
export class OwlgenPageComponent {
  flowState: LogicFlowState = SAMPLE_FLOW;

  flowEvents: LogicFlowEventContracts = {
    onNodeAdded: (event) => console.log('added', event),
    onLayoutChanged: (event) => console.log('layout', event),
  };
}
```

## Sample Flow JSON
```json
{
  "nodes": [
    {
      "id": "start",
      "type": "sequence",
      "position": { "x": 0, "y": 0 },
      "size": { "width": 220, "height": 120 },
      "metadata": { "label": "Start", "description": "Entry step" }
    },
    {
      "id": "if-1",
      "type": "if",
      "position": { "x": 0, "y": 160 },
      "size": { "width": 240, "height": 140 },
      "metadata": {
        "label": "Check Status",
        "expressionRef": "status == ACTIVE",
        "branchLabel": "TRUE"
      }
    },
    {
      "id": "switch-1",
      "type": "switch",
      "position": { "x": 320, "y": 160 },
      "size": { "width": 240, "height": 140 },
      "metadata": { "label": "Switch Region", "expressionRef": "region" }
    },
    {
      "id": "loop-1",
      "type": "loop",
      "position": { "x": 0, "y": 340 },
      "size": { "width": 260, "height": 160 },
      "metadata": {
        "label": "Iterate Items",
        "loopKind": "for-each",
        "expressionRef": "items"
      }
    },
    {
      "id": "return-1",
      "type": "return",
      "position": { "x": 0, "y": 540 },
      "size": { "width": 220, "height": 100 },
      "metadata": { "label": "Return", "description": "Exit flow" }
    }
  ],
  "edges": [
    { "id": "e1", "source": "start", "target": "if-1" },
    { "id": "e2", "source": "if-1", "target": "loop-1", "label": "TRUE" },
    { "id": "e3", "source": "if-1", "target": "switch-1", "label": "FALSE" },
    { "id": "e4", "source": "loop-1", "target": "return-1" }
  ],
  "viewport": { "zoom": 1, "pan": { "x": 0, "y": 0 } },
  "layoutMode": "manual",
  "gridSize": 16,
  "snapToGrid": true,
  "selectedNodeIds": [],
  "selectedEdgeIds": [],
  "executionOrderEnabled": false
}
```
