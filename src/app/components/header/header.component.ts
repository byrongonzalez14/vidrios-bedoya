import { Component } from '@angular/core';
import { WHATSAPP_GENERAL } from '../../site';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  readonly whatsapp = WHATSAPP_GENERAL;

  readonly nav = [
    { label: 'Inicio', path: '/', exact: true },
    { label: 'Productos', path: '/productos', exact: false },
    { label: 'Servicios', path: '/servicios', exact: false },
    { label: 'Contacto', path: '/contacto', exact: false }
  ];

  readonly exactMatch = { exact: true };
  readonly looseMatch = { exact: false };

  isMenuOpen = false;

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }
}
