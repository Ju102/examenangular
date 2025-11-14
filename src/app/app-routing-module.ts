import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home.component/home.component';
import { CubosmarcaComponent } from './components/cubosmarca.component/cubosmarca.component';
import { LoginComponent } from './components/login.component/login.component';
import { PerfilComponent } from './components/perfil.component/perfil.component';
import { ListacompraComponent } from './components/listacompra.component/listacompra.component';

const routes: Routes = [
  { path: "", component: HomeComponent },
  { path: "cubos/:marca", component: CubosmarcaComponent },
  { path: "login", component: LoginComponent },
  { path: "profile", component: PerfilComponent },
  { path: "purchases", component: ListacompraComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
