import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  LogicFlowEventContracts,
  LogicFlowState,
} from '../models/logic-flow.models';

@Component({
  selector: 'owlgen-logic-flow-builder-demo',
  templateUrl: './logic-flow-builder-demo.component.html',
  styleUrls: ['./logic-flow-builder-demo.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LogicFlowBuilderDemoComponent {
  readonly flowState: LogicFlowState = {
    nodes: [
      {
        id: 'start',
        type: 'sequence',
        position: { x: 80, y: 60 },
        size: { width: 220, height: 120 },
        metadata: { label: 'Start', description: 'Entry step' },
      },
      {
        id: 'if-1',
        type: 'if',
        position: { x: 80, y: 220 },
        size: { width: 260, height: 140 },
        metadata: {
          label: 'Check Status',
          expressionRef: 'status == ACTIVE',
          branchLabel: 'TRUE',
        },
      },
      {
        id: 'loop-1',
        type: 'loop',
        position: { x: 80, y: 400 },
        size: { width: 260, height: 160 },
        metadata: {
          label: 'Iterate Items',
          loopKind: 'for-each',
          expressionRef: 'items',
        },
      },
      {
        id: 'return-1',
        type: 'return',
        position: { x: 80, y: 600 },
        size: { width: 220, height: 100 },
        metadata: {
          label: 'Return',
          description: 'Exit flow',
        },
      },
    ],
    edges: [
      { id: 'e1', source: 'start', target: 'if-1', label: 'next' },
      { id: 'e2', source: 'if-1', target: 'loop-1', label: 'TRUE' },
      { id: 'e3', source: 'loop-1', target: 'return-1', label: 'next' },
    ],
    viewport: { zoom: 1, pan: { x: 0, y: 0 } },
    layoutMode: 'manual',
    gridSize: 16,
    snapToGrid: true,
    selectedNodeIds: [],
    selectedEdgeIds: [],
    executionOrderEnabled: false,
  };

  readonly flowEvents: LogicFlowEventContracts = {
    onNodeAdded: (event) => console.log('node added', event),
    onNodeRemoved: (event) => console.log('node removed', event),
    onLayoutChanged: (event) => console.log('layout changed', event),
  };
}
