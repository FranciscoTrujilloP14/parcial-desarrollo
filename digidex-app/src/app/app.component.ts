import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  showTabs: boolean = true;

  constructor(private router: Router) {
    console.log('=== [AppComponent] Constructor invocado ===');
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        // Mostrar tabs solo en home y settings, no en detalles
        this.showTabs = !event.url.includes('/details');
        console.log('=== [AppComponent] Ruta de navegación finalizada:', event.url, '| showTabs:', this.showTabs);
      }
    });
  }
}
