import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Inventory } from './AppComponents/inventory/inventory';

const routes: Routes = [{path:'inventory',component:Inventory}];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
