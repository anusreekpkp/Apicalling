import { Routes } from '@angular/router';
import { Navbar } from './UI/navbar/navbar';
import { Home } from './UI/home/home';
import { Contactus } from './UI/contactus/contactus';
import { Product } from './UI/product/product';

export const routes: Routes = [
    {path: '', redirectTo: 'home', pathMatch: 'full'},
    {path:'home', component:Home},
    {path:'contactus', component:Contactus},
    {path:'product', component:Product},
];
