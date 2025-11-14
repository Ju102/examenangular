import { Component, OnInit } from '@angular/core';
import { Cubo } from '../../models/Cubo';
import { CubosService } from '../../services/cubos.service';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-cubosmarca.component',
  standalone: false,
  templateUrl: './cubosmarca.component.html',
  styleUrl: './cubosmarca.component.css',
})
export class CubosmarcaComponent implements OnInit {
  public cubos!: Array<Cubo>;
  public marca!: string;
  public logged!: boolean;

  constructor(private _cubosService: CubosService, private _authService: AuthService,
    private _activeRoute: ActivatedRoute, private _router: Router) {
    this.logged = _authService.isLogged();
  }

  ngOnInit(): void {
    this._activeRoute.params.subscribe((params: Params) => {
      this.marca = params['marca'];
      this._cubosService.getCubosByMarca(this.marca).subscribe((response) => {
        this.cubos = response;
      })
    });
  }

  hacerCompra(id: number): void {
    this._cubosService.hacerCompra(id).subscribe((response) => {
      this._router.navigate(['/purchases']);
    });
  }
}