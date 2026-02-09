import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LogicFlowBuilderComponent } from './components/logic-flow-builder.component';
import { LogicFlowBuilderDemoComponent } from './components/logic-flow-builder-demo.component';

@NgModule({
  declarations: [LogicFlowBuilderComponent, LogicFlowBuilderDemoComponent],
  imports: [CommonModule],
  exports: [LogicFlowBuilderComponent, LogicFlowBuilderDemoComponent],
})
export class LogicFlowBuilderModule {}
