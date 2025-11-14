import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Cubo } from "../models/Cubo";
import { Compra } from "../models/Compra";
import { environment } from "../../environments/environment.development";

@Injectable()
export class CubosService {
    constructor(private _http: HttpClient) { }

    getCubos(): Observable<Array<Cubo>> {
        let request = "api/cubos/";
        let url = environment.apiCubos + request;
        return this._http.get<Array<Cubo>>(url);
    }

    getMarcas(): Observable<Array<string>> {
        let request = "api/cubos/marcas/";
        let url = environment.apiCubos + request;
        return this._http.get<Array<string>>(url);
    }

    getCubosByMarca(marca: string): Observable<Array<Cubo>> {
        let request = "api/cubos/cubosmarca/" + marca;
        let url = environment.apiCubos + request;
        return this._http.get<Array<Cubo>>(url);
    }

    getCompras(): Observable<Array<Compra>> {
        let request = "api/compra/comprasusuario/";
        let url = environment.apiCubos + request;

        let token = localStorage.getItem("auth_token");
        let header = new HttpHeaders();
        header = header.set("Content-type", "Application/json").set("Authorization", `Bearer ${token}`);
        return this._http.get<Array<Compra>>(url, { headers: header });
    }

    hacerCompra(idCubo: number): Observable<any> {
        let request = "api/compra/insertarpedido/" + idCubo;
        let url = environment.apiCubos + request;

        let token = localStorage.getItem("auth_token");
        let header = new HttpHeaders();
        header = header.set("Content-type", "Application/json").set("Authorization", `Bearer ${token}`);

        return this._http.post<Compra>(url, "", { headers: header });
    }

}