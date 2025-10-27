import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProdutoService {

private url = "http://localhost:3000/produtos"

  constructor(private _httpÇlient: HttpClient) { }

  getProdutos(): Observable<any> {
    return this._httpÇlient.get(this.url)
  }

cadastrarProduto(produto : any): Observable<any>{
  return this._httpÇlient.post(this.url, produto)
}

}
