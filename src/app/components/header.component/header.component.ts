import { Component, OnInit } from '@angular/core';
import { CubosService } from '../../services/cubos.service';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent implements OnInit {
  public marcas!: Array<string>;

  constructor(private _service: CubosService, private _authService: AuthService, private _router: Router) {
  }

  ngOnInit(): void {
    this._service.getMarcas().subscribe((response) => {
      this.marcas = response;
    })
  }

  cerrarSesion(): void {
    this._authService.logout();
    this._router.navigate(['/login']);
  }
}
