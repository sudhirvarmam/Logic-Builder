import { Injectable, Signal, computed, signal } from '@angular/core';
import {
  LayoutMode,
  LogicFlowEdge,
  LogicFlowNode,
  LogicFlowState,
} from '../models/logic-flow.models';

const DEFAULT_STATE: LogicFlowState = {
  nodes: [],
  edges: [],
  viewport: { zoom: 1, pan: { x: 0, y: 0 } },
  layoutMode: 'manual',
  gridSize: 16,
  snapToGrid: true,
  selectedNodeIds: [],
  selectedEdgeIds: [],
  executionOrderEnabled: false,
};

@Injectable({ providedIn: 'root' })
export class LogicFlowStoreService {
  private readonly stateSignal = signal<LogicFlowState>({ ...DEFAULT_STATE });

  readonly state: Signal<LogicFlowState> = this.stateSignal.asReadonly();
  readonly nodes = computed(() => this.stateSignal().nodes);
  readonly edges = computed(() => this.stateSignal().edges);
  readonly viewport = computed(() => this.stateSignal().viewport);
  readonly layoutMode = computed(() => this.stateSignal().layoutMode);

  setState(next: LogicFlowState): void {
    this.stateSignal.set({ ...next });
  }

  patchState(partial: Partial<LogicFlowState>): void {
    this.stateSignal.update((current) => ({ ...current, ...partial }));
  }

  addNode(node: LogicFlowNode): void {
    this.stateSignal.update((current) => ({
      ...current,
      nodes: [...current.nodes, node],
    }));
  }

  updateNode(node: LogicFlowNode): void {
    this.stateSignal.update((current) => ({
      ...current,
      nodes: current.nodes.map((item) => (item.id === node.id ? node : item)),
    }));
  }

  removeNode(nodeId: string): void {
    this.stateSignal.update((current) => ({
      ...current,
      nodes: current.nodes.filter((item) => item.id !== nodeId),
      edges: current.edges.filter(
        (edge) => edge.source !== nodeId && edge.target !== nodeId,
      ),
    }));
  }

  addEdge(edge: LogicFlowEdge): void {
    this.stateSignal.update((current) => ({
      ...current,
      edges: [...current.edges, edge],
    }));
  }

  updateLayout(mode: LayoutMode): void {
    this.stateSignal.update((current) => ({
      ...current,
      layoutMode: mode,
    }));
  }
}
