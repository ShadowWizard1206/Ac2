import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ReservaViagens } from './reserva-viagens/reserva-viagens';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'reserva-viagens', component: ReservaViagens }, 
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
