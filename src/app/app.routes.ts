import { Routes } from '@angular/router';
import { Navbar } from './UI/navbar/navbar';
import { Footer } from './UI/footer/footer';
import { Home } from './UI/home/home';
import { Contactus } from './UI/contactus/contactus';
import { Product } from './UI/product/product';
import { Singleview } from './UI/singleview/singleview';
import { Cart } from './UI/cart/cart';
import { Wishlist } from './UI/wishlist/wishlist';

export const routes: Routes = [
    {path: '', redirectTo: 'home', pathMatch: 'full'},
    {path:'home', component:Home},
    {path:'contactus', component:Contactus},
    {path:'product', component:Product},
    {path:'singleview/:id',component:Singleview},
    {path:'cart', component:Cart},
    {path:'wishlist', component:Wishlist}
];
