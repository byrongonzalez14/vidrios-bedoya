import { Component } from '@angular/core';

@Component({
  selector: 'app-services',
  standalone: false,
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss'
})
export class ServicesComponent {
  readonly services = [
    {
      n: '01',
      title: 'Instalación profesional',
      img: 'assets/s-instalacion.jpg',
      desc: 'Equipo técnico propio para instalar todo tipo de vidrios y espejos con un trabajo limpio y seguro.',
      items: [
        'Ventanas y puertas de vidrio',
        'Mamparas para baño',
        'Espejos decorativos',
        'Fachadas de vidrio',
        'Vidrio estructural'
      ]
    },
    {
      n: '02',
      title: 'Reparación y mantenimiento',
      img: 'assets/s-reparacion.jpg',
      desc: 'Reparamos vidrios rotos, cambiamos herrajes y hacemos mantenimiento preventivo para alargar la vida de sus instalaciones.',
      items: [
        'Vidrios rotos o fisurados',
        'Cambio de herrajes y accesorios',
        'Mantenimiento de mamparas',
        'Sellado e impermeabilización',
        'Atención de emergencias 24/7'
      ]
    },
    {
      n: '03',
      title: 'Diseño y medidas a la medida',
      img: 'assets/s-diseno.jpg',
      desc: 'Desarrollamos soluciones según cada espacio: del diseño a la fabricación y la instalación.',
      items: [
        'Asesoría en diseño arquitectónico',
        'Medición y cálculo de materiales',
        'Fabricación a medida',
        'Proyectos residenciales y comerciales',
        'Cotización gratuita'
      ]
    },
    {
      n: '04',
      title: 'Marquetería y enmarcado',
      img: 'assets/s-marqueteria.jpg',
      desc: 'Marcos y molduras para cuadros, fotografías y espejos, en maderas de calidad y acabados personalizados.',
      items: [
        'Marcos para cuadros y fotografías',
        'Molduras para espejos',
        'Restauración de marcos',
        'Colores y texturas a elección',
        'Asesoría en decoración'
      ]
    }
  ];

  readonly steps = [
    { n: '01', title: 'Consulta', desc: 'Entendemos su necesidad y le asesoramos sobre la mejor solución.' },
    { n: '02', title: 'Medición y diseño', desc: 'Tomamos medidas exactas en sitio y definimos el diseño.' },
    { n: '03', title: 'Fabricación', desc: 'Cortamos y procesamos con materiales de primera calidad.' },
    { n: '04', title: 'Instalación', desc: 'Instalamos, entregamos limpio y respaldamos con garantía.' }
  ];
}
