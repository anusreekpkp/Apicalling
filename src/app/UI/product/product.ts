import { Component, ChangeDetectorRef } from '@angular/core';
import { Apiservice } from '../../apiservice';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  products:any[]=[];
  constructor(private apiservice:Apiservice, private cdr: ChangeDetectorRef){}
  ngOnInit(){
    this.apiservice.getProduct().subscribe((data:any)=>{
      this.products=data;
      this.cdr.detectChanges();
      // console.log(this.products);
    })
  }
}
