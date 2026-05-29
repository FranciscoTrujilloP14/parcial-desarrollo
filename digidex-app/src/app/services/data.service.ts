import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, forkJoin } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';
import { Digimon, DigimonDetail, DigimonListResponse } from '../models/digimon';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  // API base URL - Correcta: https://digi-api.com/api/v1
  private apiUrl = 'https://digi-api.com/api/v1';

  // Observable para detalles del Digimon seleccionado
  private selectedDigimonSubject = new BehaviorSubject<DigimonDetail | null>(null);
  public selectedDigimon$ = this.selectedDigimonSubject.asObservable();

  constructor(private http: HttpClient) {}

  /**
   * Obtiene la lista de todos los Digimon con detalles completos
   * Primero obtiene la lista básica, luego enriquece con detalles
   * Endpoint: GET /digimon
   */
  getDigimons(): Observable<DigimonListResponse> {
    return this.http.get<DigimonListResponse>(`${this.apiUrl}/digimon`).pipe(
      switchMap((response: DigimonListResponse) => {
        // Obtener detalles completos de cada Digimon (limitado a los primeros 20 para no sobrecargar)
        const detailedRequests = response.content.slice(0, 20).map(digimon =>
          this.http.get<DigimonDetail>(`${this.apiUrl}/digimon/${digimon.id}`)
        );

        if (detailedRequests.length === 0) {
          return new Observable<DigimonListResponse>(observer => {
            observer.next(response);
            observer.complete();
          });
        }

        return forkJoin(detailedRequests).pipe(
          map((details: DigimonDetail[]) => ({
            content: details as Digimon[]
          } as DigimonListResponse))
        );
      })
    );
  }

  /**
   * Obtiene un Digimon específico por ID
   * Endpoint: GET /digimon/{id}
   */
  getDigimonById(id: number): Observable<DigimonDetail> {
    return this.http.get<DigimonDetail>(`${this.apiUrl}/digimon/${id}`);
  }

  /**
   * Obtiene un Digimon específico por nombre
   * Endpoint: GET /digimon/search?name={name}
   */
  getDigimonByName(name: string): Observable<DigimonListResponse> {
    return this.http.get<DigimonListResponse>(`${this.apiUrl}/digimon?name=${encodeURIComponent(name)}`);
  }

  /**
   * Obtiene Digimon por nivel
   * Endpoint: GET /digimon/level/{level}
   */
  getDigimonByLevel(level: string): Observable<DigimonListResponse> {
    return this.http.get<DigimonListResponse>(`${this.apiUrl}/digimon/level/${encodeURIComponent(level)}`);
  }

  /**
   * Establece el Digimon seleccionado
   */
  setSelectedDigimon(digimon: DigimonDetail): void {
    this.selectedDigimonSubject.next(digimon);
  }

  /**
   * Obtiene el Digimon seleccionado
   */
  getSelectedDigimon(): DigimonDetail | null {
    return this.selectedDigimonSubject.value;
  }
}
