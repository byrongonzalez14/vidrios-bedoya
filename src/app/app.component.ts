import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map, startWith } from 'rxjs/operators';
import { RevealService } from './services/reveal.service';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  /** La banda de cierre se oculta en Contacto, que ya es la invitación a escribir. */
  showCta = true;

  constructor(private router: Router, private reveal: RevealService) {}

  ngOnInit(): void {
    this.reveal.start();

    this.router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        map(e => !e.urlAfterRedirects.startsWith('/contacto')),
        startWith(!this.router.url.startsWith('/contacto'))
      )
      .subscribe(show => (this.showCta = show));
  }
}
