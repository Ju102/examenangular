import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { LogUser } from "../models/LogUser";
import { Observable } from "rxjs";
import { Perfil } from "../models/Perfil";
import { environment } from "../../environments/environment.development";

@Injectable()
export class AuthService {
    constructor(private _http: HttpClient) { }

    login(log: LogUser): Observable<any> {
        let json = JSON.stringify(log);
        let header = new HttpHeaders();
        header = header.set("Content-type", "application/json");
        let request = "api/manage/login";
        let url = environment.apiCubos + request;

        return this._http.post<any>(url, json, { headers: header });
    }

    saveToken(token: string): void {
        localStorage.setItem("auth_token", token);
    }

    isLogged(): boolean {
        return localStorage.getItem("auth_token") != null;
    }

    logout(): void {
        localStorage.clear();
    }

    getPerfil(): Observable<Perfil> {
        let request = "api/manage/perfilusuario";
        let url = environment.apiCubos + request;

        let token = localStorage.getItem("auth_token");
        let header = new HttpHeaders();
        header = header.set("Content-type", "application/json").set("Authorization", `Bearer ${token}`);

        return this._http.get<Perfil>(url, { headers: header });
    }
}