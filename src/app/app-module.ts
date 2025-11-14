import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { HomeComponent } from './components/home.component/home.component';
import { HeaderComponent } from './components/header.component/header.component';
import { CubosService } from './services/cubos.service';
import { FormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';
import { CubosmarcaComponent } from './components/cubosmarca.component/cubosmarca.component';
import { LoginComponent } from './components/login.component/login.component';
import { AuthService } from './services/auth.service';
import { PerfilComponent } from './components/perfil.component/perfil.component';
import { ListacompraComponent } from './components/listacompra.component/listacompra.component';

@NgModule({
  declarations: [
    App,
    HomeComponent,
    HeaderComponent,
    CubosmarcaComponent,
    LoginComponent,
    PerfilComponent,
    ListacompraComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    CubosService,
    AuthService,
    provideHttpClient()
  ],
  bootstrap: [App]
})
export class AppModule { }
