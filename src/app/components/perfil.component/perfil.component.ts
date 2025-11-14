import { Component, OnInit } from '@angular/core';
import { Perfil } from '../../models/Perfil';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-perfil.component',
  standalone: false,
  templateUrl: './perfil.component.html',
  styleUrl: './perfil.component.css',
})
export class PerfilComponent implements OnInit {
  public perfil!: Perfil;

  constructor(private _service: AuthService, private _router: Router) { }

  ngOnInit(): void {
    if (!this._service.isLogged()) {
      this._router.navigate(['/login']);
    }
    else {
      this._service.getPerfil().subscribe((response) => {
        this.perfil = response;
      })
    }
  }

  cerrarSesion(): void {
    this._service.logout();
    this._router.navigate(['/']);
  }

}