import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class Apiservice {
  constructor(private http:HttpClient) {}
  getProduct(){
    return this.http.get<any>('https://dummyjson.com/products').pipe(
      map(res => res.products.map((item:any) => ({...item, image: item.thumbnail})))
    );
  }
  getsingleProduct(id:String){
    return this.http.get<any>(`https://dummyjson.com/products/${id}`).pipe(
      map((item:any) => ({...item, image: item.thumbnail}))
    );
  }
}
