import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LogicFlowBuilderComponent } from './components/logic-flow-builder.component';
<<<<<<< codex/design-logic-flow-builder-ui-component-zgr1zo
import { LogicFlowBuilderDemoComponent } from './components/logic-flow-builder-demo.component';

@NgModule({
  declarations: [LogicFlowBuilderComponent, LogicFlowBuilderDemoComponent],
  imports: [CommonModule],
  exports: [LogicFlowBuilderComponent, LogicFlowBuilderDemoComponent],
=======

@NgModule({
  declarations: [LogicFlowBuilderComponent],
  imports: [CommonModule],
  exports: [LogicFlowBuilderComponent],
>>>>>>> main
})
export class LogicFlowBuilderModule {}
