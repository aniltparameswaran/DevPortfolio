import { AfterViewInit, Component } from '@angular/core';
import AOS from 'aos';
import GLightbox from 'glightbox';
import Swiper from 'swiper';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import Typed from 'typed.js';
import PureCounter from '@srexi/purecounterjs'; // alias for purecounterjs
import Isotope from 'isotope-layout';
import imagesLoaded from 'imagesloaded';
@Component({
  selector: 'app-skills',
  standalone: false,
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills implements AfterViewInit {
  ngAfterViewInit(): void {
    // AOS
    AOS.init({ duration: 700, once: true });

    // Typed.js (matches `.typed` in the template)
    const typedEl = document.querySelector('.typed') as HTMLElement | null;
    if (typedEl) {
      const items = typedEl.getAttribute('data-typed-items')?.split(',').map(s => s.trim()) ?? [];
      new Typed('.typed', { strings: items, typeSpeed: 100, backSpeed: 50, backDelay: 2000, loop: true });
    }

    // GLightbox (gallery)
    GLightbox({ selector: '.glightbox' });

    // Swiper (testimonials/portfolio sliders)
    document.querySelectorAll<HTMLElement>('.init-swiper').forEach(wrapper => {
      const configScript = wrapper.querySelector('script.swiper-config');
      const cfg = configScript ? JSON.parse(configScript.textContent || '{}') : {};
      new Swiper(wrapper as any, cfg);
    });

    // PureCounter
    new (PureCounter as any)();

    // Isotope for portfolio filter + imagesLoaded for layout stability
    const container = document.querySelector('.isotope-container');
    if (container) {
      imagesLoaded(container, () => {
        const iso = new Isotope(container, { itemSelector: '.isotope-item', layoutMode: 'masonry' });
        // filter buttons
        document.querySelectorAll('.isotope-filters li').forEach(btn => {
          btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter') ?? '*';
            iso.arrange({ filter });
            document.querySelectorAll('.isotope-filters li').forEach(b => b.classList.remove('filter-active'));
            btn.classList.add('filter-active');
          });
        });
      });
    }

    // Waypoints (if you use any scroll-based triggers)
    // new Waypoint({ element: document.getElementById('skills')!, handler: () => { ... } });
  }
}