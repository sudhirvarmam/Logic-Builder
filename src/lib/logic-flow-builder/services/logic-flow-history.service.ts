import { Injectable } from '@angular/core';
import { LogicFlowState } from '../models/logic-flow.models';

@Injectable({ providedIn: 'root' })
export class LogicFlowHistoryService {
  private readonly undoStack: LogicFlowState[] = [];
  private readonly redoStack: LogicFlowState[] = [];

  push(state: LogicFlowState): void {
    this.undoStack.push(structuredClone(state));
    this.redoStack.length = 0;
  }

  undo(current: LogicFlowState): LogicFlowState | null {
    if (this.undoStack.length === 0) {
      return null;
    }
    const previous = this.undoStack.pop() ?? null;
    if (previous) {
      this.redoStack.push(structuredClone(current));
    }
    return previous;
  }

  redo(current: LogicFlowState): LogicFlowState | null {
    if (this.redoStack.length === 0) {
      return null;
    }
    const next = this.redoStack.pop() ?? null;
    if (next) {
      this.undoStack.push(structuredClone(current));
    }
    return next;
  }

  reset(): void {
    this.undoStack.length = 0;
    this.redoStack.length = 0;
  }
}
