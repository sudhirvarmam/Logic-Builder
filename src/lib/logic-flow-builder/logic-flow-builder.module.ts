import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LogicFlowBuilderComponent } from './components/logic-flow-builder.component';

@NgModule({
  declarations: [LogicFlowBuilderComponent],
  imports: [CommonModule],
  exports: [LogicFlowBuilderComponent],
})
export class LogicFlowBuilderModule {}
