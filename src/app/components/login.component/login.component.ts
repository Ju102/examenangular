import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { LogUser } from '../../models/LogUser';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login.component',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent implements OnInit {

  @ViewChild('cajaemail') cajaEmail!: ElementRef;
  @ViewChild('cajapassword') cajaPassword!: ElementRef;

  constructor(private _service: AuthService, private _router: Router) { }

  ngOnInit(): void {
    if (this._service.isLogged()) {
      this._router.navigate(['/profile']);
    }
  }

  tryLogin(): void {
    let loguser = new LogUser(this.cajaEmail.nativeElement.value, this.cajaPassword.nativeElement.value);

    this._service.login(loguser).subscribe({
      next: (response) => {
        this._service.saveToken(response.response);
        this._router.navigate(['/profile']);
      },
      error: (error) => {
        if (error.status == 401) {
          alert("Credenciales incorrectas");
        } else {
          alert("Ha habido un error desconocido. Vuelve a intentarlo más tarde");
        }
      }
    });
  }

}