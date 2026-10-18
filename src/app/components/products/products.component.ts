import { Component } from '@angular/core';
import { whatsappLink } from '../../site';

interface Product {
  n: string;
  title: string;
  short: string;
  img: string;
  desc: string;
  specs: string[];
}

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent {
  readonly products: (Product & { wa: string })[] = ([
    {
      n: '01',
      title: 'Vidrio templado',
      short: 'vidrio templado',
      img: 'assets/p-templado.jpg',
      desc: 'Vidrio de seguridad para ventanas, puertas, mamparas y fachadas. Resiste impactos y cambios de temperatura.',
      specs: [
        'Hasta 5 veces más resistente que el vidrio común',
        'Varios espesores disponibles',
        'Cumple normas de seguridad',
        'Corte a medida'
      ]
    },
    {
      n: '02',
      title: 'Espejos',
      short: 'espejos',
      img: 'assets/p-espejos.jpg',
      desc: 'Para baños, gimnasios, decoración y espacios comerciales, en la forma y el tamaño que necesite.',
      specs: [
        'Espesores de 4 y 6 mm',
        'Rectangulares, redondos u ovalados',
        'Con o sin marco',
        'Resistentes a la humedad'
      ]
    },
    {
      n: '03',
      title: 'Vidrio laminado',
      short: 'vidrio laminado',
      img: 'assets/p-laminado.jpg',
      desc: 'Con película intermedia que retiene los fragmentos en caso de rotura. Ideal para fachadas y ventanas.',
      specs: [
        'Mayor seguridad ante roturas',
        'Reducción de ruido',
        'Protección UV',
        'Uso en fachadas y ventanería'
      ]
    },
    {
      n: '04',
      title: 'Vidrio decorativo',
      short: 'vidrio decorativo',
      img: 'assets/p-decorativos.jpg',
      desc: 'Texturas, colores y acabados especiales para proyectos arquitectónicos y de interiorismo.',
      specs: ['Texturizados', 'De color', 'Esmerilados', 'Diseños personalizados']
    },
    {
      n: '05',
      title: 'Mamparas para baño',
      short: 'mamparas',
      img: 'assets/p-mamparas.jpg',
      desc: 'Divisiones de ducha en vidrio templado con sistemas de apertura y acabados contemporáneos.',
      specs: [
        'Vidrio templado de 8 mm',
        'Sistemas corredizos y batientes',
        'Herrajes en acero inoxidable',
        'Instalación incluida'
      ]
    },
    {
      n: '06',
      title: 'Marquetería',
      short: 'marquetería',
      img: 'assets/p-marqueteria.jpg',
      desc: 'Marcos y molduras en madera para cuadros, espejos y fotografías, en líneas clásicas y modernas.',
      specs: [
        'Maderas de alta calidad',
        'Acabados en varios colores',
        'Medidas personalizadas',
        'Montaje profesional'
      ]
    }
  ] as Product[]).map(p => ({
    ...p,
    wa: whatsappLink(`Hola, quisiera cotizar ${p.short}.`)
  }));
}
