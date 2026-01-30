import { Component } from '@angular/core';
import { Apiservice } from '../../apiservice';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  // card=Array(6);
  // title='Flower';
  // cards=[
  //   {name:'Rose',
  //    image:'https://getflowersdaily.com/wp-content/uploads/2025/03/modi.jpg',
  //    description:'Roses are a popular type of flowering shrub that come in a variety of colors and sizes. They are known for their fragrant blooms and thorny stems.'},
  //    {name:'Tulip',
  //    image:'https://images.unsplash.com/photo-1520763185298-1b434c919102?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dHVsaXB8ZW58MHx8MHx8fDA%3D',
  //    description:'Tulips are a type of flowering plant that are known for their bright, colorful blooms. They come in a variety of colors, including red, yellow, pink, and purple.'},
  // ]
  products:any[]=[];
  constructor(private apiservice:Apiservice){}
  ngOnInit(){
    this.apiservice.getProduct().subscribe((data:any)=>{
      this.products=data;
      // console.log(this.products);
    })
  }
}
