import { Component, OnInit } from '@angular/core';
import { Cubo } from '../../models/Cubo';
import { CubosService } from '../../services/cubos.service';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home.component',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit {

  public cubos!: Array<Cubo>;
  public logged: boolean;

  constructor(private _cubosService: CubosService, private _authService: AuthService, private _router: Router) {
    this.logged = _authService.isLogged();
  }

  ngOnInit(): void {
    this._cubosService.getCubos().subscribe((response) => {
      this.cubos = response;
    })
  }

  hacerCompra(id: number): void {
    this._cubosService.hacerCompra(id).subscribe((response) => {
      this._router.navigate(['/purchases']);
    });
  }
}