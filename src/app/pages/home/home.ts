import { Component, inject } from '@angular/core';

import { CommonModule } from '@angular/common';

import { MedicineService } from '../../services/medicine';

import { SearchBar } from '../../components/search-bar/search-bar';

import { MedicineCard } from '../../components/medicine-card/medicine-card';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',

  standalone: true,

  imports: [
    CommonModule,
    SearchBar,
    MedicineCard,
    RouterLink
  ],

  templateUrl: './home.html',

  styleUrl: './home.css'
})
export class Home {

  medicineService = inject(MedicineService);

  onSearch(term: string) {

    this.medicineService.triggerSearch(term);
  }
}