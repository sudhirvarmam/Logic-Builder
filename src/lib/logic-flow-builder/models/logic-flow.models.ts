export type LogicFlowNodeType =
  | 'if'
  | 'else-if'
  | 'else'
  | 'switch'
  | 'case'
  | 'default'
  | 'loop'
  | 'sequence'
  | 'parallel'
  | 'return'
  | 'break'
  | 'continue'
  | 'block';

export type LogicLoopKind = 'for-each' | 'while' | 'do-while';

export type LayoutMode = 'vertical' | 'horizontal' | 'tree' | 'dag' | 'manual';

export type InteractionSource = 'mouse' | 'keyboard' | 'api' | 'system';

export interface LogicFlowPosition {
  x: number;
  y: number;
}

export interface LogicFlowSize {
  width: number;
  height: number;
}

export interface LogicFlowNodeMetadata {
  label: string;
  description?: string;
  icon?: string;
  color?: string;
  expressionRef?: string;
  collapsed?: boolean;
  loopKind?: LogicLoopKind;
  branchLabel?: string;
  tags?: string[];
}

export interface LogicFlowNode {
  id: string;
  type: LogicFlowNodeType;
  position: LogicFlowPosition;
  size: LogicFlowSize;
  metadata: LogicFlowNodeMetadata;
  children?: string[];
}

export interface LogicFlowEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
  metadata?: Record<string, string | number | boolean | null>;
}

export interface LogicFlowViewport {
  zoom: number;
  pan: LogicFlowPosition;
}

export interface LogicFlowState {
  nodes: LogicFlowNode[];
  edges: LogicFlowEdge[];
  viewport: LogicFlowViewport;
  layoutMode: LayoutMode;
  gridSize: number;
  snapToGrid: boolean;
  selectedNodeIds: string[];
  selectedEdgeIds: string[];
  executionOrderEnabled: boolean;
}

export interface LogicFlowDiff<T> {
  previous: T;
  next: T;
}

export interface LogicFlowEventPayload<T> {
  diff: LogicFlowDiff<T>;
  source: InteractionSource;
  timestamp: number;
}

export interface LogicFlowNodeEvent extends LogicFlowEventPayload<LogicFlowNode> {}
export interface LogicFlowEdgeEvent extends LogicFlowEventPayload<LogicFlowEdge> {}
export interface LogicFlowStateEvent extends LogicFlowEventPayload<LogicFlowState> {}

export interface LogicFlowEventContracts {
  onNodeAdded?: (event: LogicFlowNodeEvent) => void;
  onNodeRemoved?: (event: LogicFlowNodeEvent) => void;
  onNodeMoved?: (event: LogicFlowNodeEvent) => void;
  onNodeSelected?: (event: LogicFlowNodeEvent) => void;
  onEdgeConnected?: (event: LogicFlowEdgeEvent) => void;
  onLayoutChanged?: (event: LogicFlowStateEvent) => void;
  onUndo?: (event: LogicFlowStateEvent) => void;
  onRedo?: (event: LogicFlowStateEvent) => void;
  onZoomChanged?: (event: LogicFlowStateEvent) => void;
  onCanvasPan?: (event: LogicFlowStateEvent) => void;
  onContextMenuRequested?: (event: LogicFlowStateEvent) => void;
}

export interface LogicFlowPublicApi {
  addNode(node: LogicFlowNode, source?: InteractionSource): void;
  insertNodeBetween(edgeId: string, node: LogicFlowNode, source?: InteractionSource): void;
  removeNode(nodeId: string, source?: InteractionSource): void;
  applyLayout(mode: LayoutMode, source?: InteractionSource): void;
  zoomIn(): void;
  zoomOut(): void;
  fitToView(): void;
  undo(): void;
  redo(): void;
  exportLayout(): LogicFlowState;
  importLayout(state: LogicFlowState, source?: InteractionSource): void;
}
