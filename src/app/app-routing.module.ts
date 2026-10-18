import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { ProductsComponent } from './components/products/products.component';
import { ServicesComponent } from './components/services/services.component';
import { ContactComponent } from './components/contact/contact.component';

const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Vidrios Bedoya - Especialistas en Vidrio y Cristal' },
  { path: 'productos', component: ProductsComponent, title: 'Productos - Vidrios Bedoya' },
  { path: 'servicios', component: ServicesComponent, title: 'Servicios - Vidrios Bedoya' },
  { path: 'contacto', component: ContactComponent, title: 'Contacto - Vidrios Bedoya' },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'top' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
