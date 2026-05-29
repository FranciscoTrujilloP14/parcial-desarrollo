import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DataService } from '../services/data.service';
import { Digimon, DigimonListResponse } from '../models/digimon';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {
  digimons: Digimon[] = [];
  filteredDigimons: Digimon[] = [];
  searchTerm: string = '';
  isLoading: boolean = false;
  error: string = '';

  constructor(
    private dataService: DataService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadDigimons();
  }

  loadDigimons(): void {
    this.isLoading = true;
    this.error = '';

    this.dataService.getDigimons().subscribe({
      next: (response: DigimonListResponse) => {
        this.digimons = response.content || [];
        this.filteredDigimons = this.digimons;
        this.isLoading = false;
      },
      error: (err) => {
        this.error = 'Error al cargar los Digimon';
        this.isLoading = false;
        console.error(err);
      }
    });
  }

  onSearch(event: any): void {
    const searchValue = event.detail.value?.toLowerCase() || '';
    this.searchTerm = searchValue;

    if (searchValue === '') {
      this.filteredDigimons = this.digimons;
    } else {
      this.filteredDigimons = this.digimons.filter(digimon =>
        digimon.name.toLowerCase().includes(searchValue)
      );
    }
  }

  goToDetails(digimon: Digimon): void {
    this.dataService.setSelectedDigimon(digimon as any);
    // Navegar usando ID en lugar de nombre
    this.router.navigate(['/details', digimon.name]);
  }

  /**
   * Obtiene la imagen principal del Digimon
   */
  getDigimonImage(digimon: Digimon): string {
    try {
      if (digimon.images && digimon.images.length > 0) {
        return digimon.images[0].href;
      }
    } catch (e) {
      console.error('Error obteniendo imagen:', e);
    }
    // Usar un ícono por defecto si no hay imagen
    return 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22%3E%3Crect fill=%22%23667eea%22 width=%22100%22 height=%22100%22/%3E%3C/svg%3E';
  }

  /**
   * Obtiene el nivel principal del Digimon
   */
  getDigimonLevel(digimon: Digimon): string {
    try {
      if (digimon.levels && Array.isArray(digimon.levels) && digimon.levels.length > 0) {
        return digimon.levels[0].level || 'Unknown';
      }
    } catch (e) {
      console.error('Error obteniendo nivel:', e);
    }
    return 'Unknown';
  }

  /**
   * Obtiene el tipo principal del Digimon
   */
  getDigimonType(digimon: Digimon): string {
    try {
      if (digimon.types && Array.isArray(digimon.types) && digimon.types.length > 0) {
        return digimon.types[0].type || 'Unknown';
      }
    } catch (e) {
      console.error('Error obteniendo tipo:', e);
    }
    return 'Unknown';
  }

  /**
   * Obtiene el atributo principal del Digimon
   */
  getDigimonAttribute(digimon: Digimon): string {
    try {
      if (digimon.attributes && Array.isArray(digimon.attributes) && digimon.attributes.length > 0) {
        return digimon.attributes[0].attribute || 'Unknown';
      }
    } catch (e) {
      console.error('Error obteniendo atributo:', e);
    }
    return 'Unknown';
  }

  onRefresh(event: any): void {
    this.loadDigimons();
    setTimeout(() => {
      event.detail.complete();
    }, 1000);
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.filteredDigimons = this.digimons;
  }
}
