import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import {
  catchError,
  debounceTime,
  distinctUntilChanged,
  switchMap,
  tap
} from 'rxjs/operators';

import {
  Observable,
  of,
  Subject
} from 'rxjs';

import { environment } from '../../environments/environment';
import { MedicineResponse } from '../models/medicine.model';

@Injectable({
  providedIn: 'root'
})
export class MedicineService {

  // inject() is modern Angular dependency injection
  private http = inject(HttpClient);

  // Signal = modern Angular reactive state
  medicines = signal<any[]>([]);

  // Search stream using RxJS
  private searchSubject = new Subject<string>();

  // Pagination
  limit = 10;
  skip = 0;

  constructor() {

    // RxJS Concepts:
    // debounceTime -> wait before API call
    // distinctUntilChanged -> avoid duplicate calls
    // switchMap -> cancel previous request

    this.searchSubject.pipe(

      debounceTime(500),

      distinctUntilChanged(),

      switchMap((term) => this.searchMedicines(term))

    ).subscribe((response) => {

      this.medicines.set(response.results || []);

    });
  }

  triggerSearch(term: string) {
    this.searchSubject.next(term);
  }

 searchMedicines(term: string): Observable<MedicineResponse> {

  return this.http.get<MedicineResponse>(
    environment.apiUrl,
    {
      params: {
        api_key: environment.openFdaApiKey,
        search: `openfda.brand_name:${term}`,
        limit: this.limit,
        skip: this.skip
      }
    }
  ).pipe(

    catchError((error) => {

      console.error('API Error:', error);

      // Return empty results instead of crashing
      return of({
        results: []
      });

    })

  );
}
}