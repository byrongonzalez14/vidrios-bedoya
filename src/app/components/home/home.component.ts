import { Component } from '@angular/core';
import { WHATSAPP_GENERAL } from '../../site';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  readonly whatsapp = WHATSAPP_GENERAL;

  readonly badges = [
    'Cotización sin costo',
    'Respuesta en 24 horas',
    'Garantía en cada trabajo'
  ];

  readonly stats = [
    { value: '+20 años', label: 'de experiencia en Cali' },
    { value: '6 líneas', label: 'de producto en vidrio y cristal' },
    { value: 'Sin costo', label: 'cotización y asesoría' },
    { value: 'Garantía', label: 'en todos nuestros trabajos' }
  ];

  /** Se repite dos veces para que la marquesina empalme al reiniciarse. */
  readonly ticker = [
    'Vidrio templado', 'Espejos', 'Vidrio laminado',
    'Mamparas', 'Vidrio decorativo', 'Marquetería',
    'Vidrio templado', 'Espejos', 'Vidrio laminado',
    'Mamparas', 'Vidrio decorativo', 'Marquetería'
  ];

  readonly highlights = [
    {
      n: '01',
      title: 'Vidrio templado',
      img: 'assets/p-templado.jpg',
      desc: 'Seguridad para ventanas, puertas y fachadas.'
    },
    {
      n: '02',
      title: 'Espejos',
      img: 'assets/p-espejos.jpg',
      desc: 'A medida para baños, salas y gimnasios.'
    },
    {
      n: '03',
      title: 'Reparaciones',
      img: 'assets/s-reparacion.jpg',
      desc: 'Servicio técnico y mantenimiento especializado.'
    },
    {
      n: '04',
      title: 'Marquetería',
      img: 'assets/s-marqueteria.jpg',
      desc: 'Marcos y molduras para cuadros y espejos.'
    }
  ];

  readonly why = [
    'Más de 20 años de experiencia',
    'Materiales de primera calidad',
    'Atención cercana y profesional',
    'Instalación y mantenimiento propios',
    'Precios justos y competitivos',
    'Garantía en todos los trabajos'
  ].map((text, i) => ({ n: `0${i + 1}`, text }));

  readonly segments = [
    {
      title: 'Hogares',
      desc: 'Mamparas, espejos y ventanería para renovar baños, salas y fachadas con acabados limpios.'
    },
    {
      title: 'Empresas y comercios',
      desc: 'Divisiones de oficina, vitrinas, espejos para gimnasios y fachadas en vidrio de seguridad.'
    },
    {
      title: 'Arquitectos y constructoras',
      desc: 'Suministro e instalación por volumen, con medición técnica, cronograma y garantía por escrito.'
    }
  ];
}
