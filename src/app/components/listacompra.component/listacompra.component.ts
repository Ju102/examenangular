import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { CubosService } from '../../services/cubos.service';
import { Router } from '@angular/router';
import { Compra } from '../../models/Compra';

@Component({
  selector: 'app-listacompra.component',
  standalone: false,
  templateUrl: './listacompra.component.html',
  styleUrl: './listacompra.component.css',
})
export class ListacompraComponent implements OnInit {

  public compras!: Array<Compra>;

  constructor(private _authService: AuthService, private _cubosService: CubosService, private _router: Router) { }

  ngOnInit(): void {
    if (!this._authService.isLogged()) {
      this._router.navigate(['/login']);
    }
    else {
      this._cubosService.getCompras().subscribe((response) => {
        this.compras = response;
      });
    }
  }

}
