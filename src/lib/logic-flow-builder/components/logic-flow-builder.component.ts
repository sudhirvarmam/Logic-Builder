import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import {
  InteractionSource,
  LayoutMode,
  LogicFlowEventContracts,
  LogicFlowNode,
  LogicFlowPublicApi,
  LogicFlowState,
} from '../models/logic-flow.models';
import { LogicFlowHistoryService } from '../services/logic-flow-history.service';
import { LogicFlowLayoutService } from '../services/logic-flow-layout.service';
import { LogicFlowStoreService } from '../services/logic-flow-store.service';

@Component({
  selector: 'owlgen-logic-flow-builder',
  templateUrl: './logic-flow-builder.component.html',
  styleUrls: ['./logic-flow-builder.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LogicFlowBuilderComponent implements LogicFlowPublicApi {
  @Input() set state(value: LogicFlowState) {
    this.store.setState(value);
  }

  @Input() events: LogicFlowEventContracts = {};

  @Input() rendererTemplates: Record<string, TemplateRef<unknown>> = {};

  @Output() stateChange = new EventEmitter<LogicFlowState>();

  @ViewChild('defaultNodeTemplate', { static: true })
  defaultNodeTemplate?: TemplateRef<unknown>;

  readonly vm$ = this.store.state;

  constructor(
    private readonly store: LogicFlowStoreService,
    private readonly history: LogicFlowHistoryService,
    private readonly layoutService: LogicFlowLayoutService,
  ) {}

  addNode(node: LogicFlowNode, source: InteractionSource = 'api'): void {
    this.history.push(this.store.state());
    this.store.addNode(node);
    this.emitNodeEvent(node, source, this.events.onNodeAdded);
  }

  insertNodeBetween(edgeId: string, node: LogicFlowNode, source: InteractionSource = 'api'): void {
    const current = this.store.state();
    const edge = current.edges.find((item) => item.id === edgeId);
    if (!edge) {
      return;
    }

    this.history.push(current);
    this.store.addNode(node);
    this.store.addEdge({
      id: `${edge.id}-split`,
      source: edge.source,
      target: node.id,
    });

    this.emitNodeEvent(node, source, this.events.onNodeAdded);
  }

  removeNode(nodeId: string, source: InteractionSource = 'api'): void {
    const current = this.store.state();
    const node = current.nodes.find((item) => item.id === nodeId);
    if (!node) {
      return;
    }
    this.history.push(current);
    this.store.removeNode(nodeId);
    this.emitNodeEvent(node, source, this.events.onNodeRemoved);
  }

  applyLayout(mode: LayoutMode, source: InteractionSource = 'api'): void {
    const current = this.store.state();
    const next = this.layoutService.applyLayout(current, mode);
    this.history.push(current);
    this.store.setState(next);
    this.emitStateEvent(next, source, this.events.onLayoutChanged);
  }

  zoomIn(): void {
    this.updateViewport(0.1);
  }

  zoomOut(): void {
    this.updateViewport(-0.1);
  }

  fitToView(): void {
    const next = {
      ...this.store.state(),
      viewport: { zoom: 1, pan: { x: 0, y: 0 } },
    };
    this.store.setState(next);
    this.emitStateEvent(next, 'api', this.events.onZoomChanged);
  }

  undo(): void {
    const next = this.history.undo(this.store.state());
    if (next) {
      this.store.setState(next);
      this.emitStateEvent(next, 'api', this.events.onUndo);
    }
  }

  redo(): void {
    const next = this.history.redo(this.store.state());
    if (next) {
      this.store.setState(next);
      this.emitStateEvent(next, 'api', this.events.onRedo);
    }
  }

  exportLayout(): LogicFlowState {
    return structuredClone(this.store.state());
  }

  importLayout(state: LogicFlowState, source: InteractionSource = 'api'): void {
    this.history.push(this.store.state());
    this.store.setState(state);
    this.emitStateEvent(state, source, this.events.onLayoutChanged);
  }

  private updateViewport(delta: number): void {
    const current = this.store.state();
    const next = {
      ...current,
      viewport: {
        ...current.viewport,
        zoom: Math.max(0.2, current.viewport.zoom + delta),
      },
    };
    this.store.setState(next);
    this.emitStateEvent(next, 'api', this.events.onZoomChanged);
  }

  private emitNodeEvent(
    node: LogicFlowNode,
    source: InteractionSource,
    handler?: (event: { diff: { previous: LogicFlowNode; next: LogicFlowNode }; source: InteractionSource; timestamp: number }) => void,
  ): void {
    if (!handler) {
      return;
    }
    handler({ diff: { previous: node, next: node }, source, timestamp: Date.now() });
  }

  private emitStateEvent(
    state: LogicFlowState,
    source: InteractionSource,
    handler?: (event: { diff: { previous: LogicFlowState; next: LogicFlowState }; source: InteractionSource; timestamp: number }) => void,
  ): void {
    if (!handler) {
      return;
    }
    handler({ diff: { previous: state, next: state }, source, timestamp: Date.now() });
  }
}
