import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DataService } from '../../services/data.service';
import { DigimonDetail } from '../../models/digimon';

@Component({
  selector: 'app-details',
  templateUrl: './details.page.html',
  styleUrls: ['./details.page.scss'],
  standalone: false,
})
export class DetailsPage implements OnInit {
  digimon: DigimonDetail | null = null;
  isLoading: boolean = false;
  error: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private dataService: DataService
  ) {
    console.log('=== [DetailsPage] Constructor invocado ===');
  }

  ngOnInit(): void {
    console.log('=== [DetailsPage] ngOnInit invocado ===');
    // En ruteo lazy-loaded con parámetros en la ruta padre, usamos parent.params
    const paramsObservable = this.route.parent ? this.route.parent.params : this.route.params;
    
    paramsObservable.subscribe(params => {
      const name = params['name'];
      console.log('=== [DetailsPage] Parámetro de NOMBRE obtenido de la ruta:', name, params);
      if (name) {
        this.loadDigimonDetailsByName(name);
      } else {
        this.error = 'Nombre de Digimon no válido.';
        console.error('=== [DetailsPage] Nombre no válido en la URL:', params);
      }
    });
  }

  loadDigimonDetailsByName(name: string): void {
    this.isLoading = true;
    this.error = '';
    this.digimon = null;
    console.log('=== [DetailsPage] Buscando Digimon por nombre:', name);

    this.dataService.getDigimonByName(name).subscribe({
      next: (response) => {
        if (response && response.content && response.content.length > 0) {
          // Intentar buscar coincidencia exacta por nombre
          const exactMatch = response.content.find(
            (d: any) => d.name.toLowerCase() === name.toLowerCase()
          );
          const id = exactMatch ? exactMatch.id : response.content[0].id;
          console.log(`=== [DetailsPage] Encontrado Digimon "${name}" con ID ${id}. Cargando detalles...`);
          
          this.dataService.getDigimonById(id).subscribe({
            next: (data: DigimonDetail) => {
              this.digimon = data;
              this.isLoading = false;
              console.log('=== [DetailsPage] Detalles recibidos con éxito de la API ===', data);
            },
            error: (err) => {
              this.error = 'No se pudo cargar la información detallada del Digimon.';
              this.isLoading = false;
              console.error('=== [DetailsPage] Error crítico de API al cargar detalles por ID ===', err);
            }
          });
        } else {
          this.isLoading = false;
          this.error = `No se encontró el Digimon "${name}".`;
          console.error(`=== [DetailsPage] Sin resultados para el nombre: ${name} ===`);
        }
      },
      error: (err) => {
        this.error = 'Error en la búsqueda del Digimon.';
        this.isLoading = false;
        console.error('=== [DetailsPage] Error crítico al buscar por nombre ===', err);
      }
    });
  }

  goToDigimonByName(name: string): void {
    // Navegar directamente usando el nombre en la URL
    this.router.navigate(['/details', name]);
  }

  getDigimonImage(): string {
    if (this.digimon && this.digimon.images && this.digimon.images.length > 0) {
      return this.digimon.images[0].href;
    }
    return 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22%3E%3Crect fill=%22%23667eea%22 width=%22100%22 height=%22100%22/%3E%3C/svg%3E';
  }

  getDigimonLevel(): string {
    if (this.digimon && this.digimon.levels && this.digimon.levels.length > 0) {
      return this.digimon.levels[0].level || 'Unknown';
    }
    return 'Unknown';
  }

  getDigimonType(): string {
    if (this.digimon && this.digimon.types && this.digimon.types.length > 0) {
      return this.digimon.types[0].type || 'Unknown';
    }
    return 'Unknown';
  }

  getDigimonAttribute(): string {
    if (this.digimon && this.digimon.attributes && this.digimon.attributes.length > 0) {
      return this.digimon.attributes[0].attribute || 'Unknown';
    }
    return 'Unknown';
  }

  getEnglishDescription(): string {
    if (!this.digimon || !this.digimon.descriptions || !Array.isArray(this.digimon.descriptions) || this.digimon.descriptions.length === 0) {
      return 'Sin descripción disponible.';
    }
    // Buscar descripción en inglés de forma segura
    const engDesc = this.digimon.descriptions.find(d => 
      d && d.language && typeof d.language === 'string' &&
      (d.language.toLowerCase().includes('en') || d.language.toLowerCase().includes('english'))
    );
    if (engDesc && engDesc.description) {
      return engDesc.description;
    }
    // Si no hay inglés, buscar la primera disponible
    return this.digimon.descriptions[0]?.description || 'Sin descripción disponible.';
  }
}




