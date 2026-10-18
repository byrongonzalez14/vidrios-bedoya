import { Injectable, OnDestroy } from '@angular/core';

/**
 * Entrada por scroll del rediseño.
 *
 * Marca los elementos de contenido dentro de <main> con [data-reveal] y los
 * revela cuando entran en pantalla, escalonando los hermanos para que la
 * sección no aparezca de golpe. Observa el DOM para cubrir el contenido que
 * Angular inserta al cambiar de ruta.
 */
@Injectable({ providedIn: 'root' })
export class RevealService implements OnDestroy {
  private io?: IntersectionObserver;
  private mo?: MutationObserver;
  private raf = 0;

  start(): void {
    if (this.io || typeof IntersectionObserver === 'undefined') {
      return;
    }

    this.io = new IntersectionObserver(
      entries => entries.forEach(entry => {
        if (!entry.isIntersecting) {
          return;
        }
        const el = entry.target as HTMLElement;
        el.setAttribute('data-in', '');
        this.io?.unobserve(el);
        setTimeout(() => (el.style.transitionDelay = ''), 1400);
      }),
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );

    // Solo childList: cambiar atributos aquí no vuelve a disparar el observer.
    this.mo = new MutationObserver(() => {
      cancelAnimationFrame(this.raf);
      this.raf = requestAnimationFrame(() => this.scan());
    });
    this.mo.observe(document.body, { childList: true, subtree: true });

    this.scan();
  }

  private scan(): void {
    const root = document.querySelector('main');
    if (!root || !this.io) {
      return;
    }

    root.querySelectorAll<HTMLElement>('h1,h2,h3,p,img,form,iframe').forEach(el => {
      if (el.hasAttribute('data-reveal') || el.closest('[data-zoom]') || el.closest('[data-marquee]')) {
        return;
      }
      if (el.parentElement?.closest('[data-reveal]')) {
        return;
      }
      el.setAttribute('data-reveal', '');
    });

    root.querySelectorAll<HTMLElement>('[data-reveal]:not([data-obs])').forEach(el => {
      el.setAttribute('data-obs', '');
      const siblings = Array.from(el.parentElement?.children ?? []).filter(c => c.hasAttribute('data-reveal'));
      el.style.transitionDelay = `${Math.min(siblings.indexOf(el), 6) * 80}ms`;
      this.io?.observe(el);
    });
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.raf);
    this.io?.disconnect();
    this.mo?.disconnect();
  }
}
