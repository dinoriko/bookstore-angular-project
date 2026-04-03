import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { CatalogComponent } from './pages/catalog/catalog';
import { BookDetailsComponent } from './pages/book-details/book-details';
import { FavoritesComponent } from './pages/favorites/favorites';
import { CartComponent } from './pages/cart/cart';
import { LoginComponent } from './pages/login/login';
import { RegisterComponent } from './pages/register/register';
import { BookFormComponent } from './pages/book-form/book-form';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'catalog', component: CatalogComponent },
  { path: 'book/:id', component: BookDetailsComponent },
  { path: 'favorites', component: FavoritesComponent },
  { path: 'cart', component: CartComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'add-book', component: BookFormComponent, canActivate: [authGuard] },
  { path: 'edit-book/:id', component: BookFormComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'home' }
];
