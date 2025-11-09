import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { MainMenuComponent } from './main-menu/main-menu.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: LoginComponent,
    title: 'Mind Forge PDI | Login',
  },
  {
    path: 'dashboard',
    component: MainMenuComponent,
    title: 'Mind Forge PDI | Dashboard',
  },
];
