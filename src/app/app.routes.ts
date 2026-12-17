import { inject } from '@angular/core';
import { Routes, Router } from '@angular/router';
import { Login } from './components/login/login';
import { Catalog } from './components/catalog/catalog';
import { Cart } from './components/cart/cart';
import { Admin } from './components/admin/admin';
import { Auth } from './services/auth';

const authGuard = () => inject(Auth).getUser() ? true : inject(Router).createUrlTree(['/login']);
const adminGuard = () => inject(Auth).isAdmin() ? true : inject(Router).createUrlTree(['/catalog']);

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'catalog', component: Catalog, canActivate: [authGuard] },
  { path: 'cart', component: Cart, canActivate: [authGuard] },
  { path: 'admin', component: Admin, canActivate: [authGuard, adminGuard] },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];
