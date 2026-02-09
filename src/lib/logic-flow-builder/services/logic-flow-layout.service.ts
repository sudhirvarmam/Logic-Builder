import { Injectable } from '@angular/core';
import {
  LayoutMode,
  LogicFlowNode,
  LogicFlowState,
} from '../models/logic-flow.models';

@Injectable({ providedIn: 'root' })
export class LogicFlowLayoutService {
  applyLayout(state: LogicFlowState, mode: LayoutMode): LogicFlowState {
    if (mode === 'manual') {
      return { ...state, layoutMode: mode };
    }

    const spacing = 120;
    const nodes = state.nodes.map((node, index) => {
      const isHorizontal = mode === 'horizontal';
      const baseX = isHorizontal ? index * spacing : 0;
      const baseY = isHorizontal ? 0 : index * spacing;

      return {
        ...node,
        position: {
          x: baseX,
          y: baseY,
        },
      };
    });

    return {
      ...state,
      nodes,
      layoutMode: mode,
    };
  }
}
