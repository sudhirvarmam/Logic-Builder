import { Injectable, TemplateRef } from '@angular/core';
import { LogicFlowNodeType } from '../models/logic-flow.models';

@Injectable({ providedIn: 'root' })
export class LogicFlowRendererRegistryService {
  private readonly registry = new Map<LogicFlowNodeType, TemplateRef<unknown>>();

  register(type: LogicFlowNodeType, template: TemplateRef<unknown>): void {
    this.registry.set(type, template);
  }

  get(type: LogicFlowNodeType): TemplateRef<unknown> | null {
    return this.registry.get(type) ?? null;
  }
}
