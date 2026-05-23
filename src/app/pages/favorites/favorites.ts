import { Component, inject } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FavoritesService } from '../../services/favorites';

@Component({
  selector: 'app-favorites',

  standalone: true,

  imports: [CommonModule],

  templateUrl: './favorites.html',

  styleUrl: './favorites.css'
})
export class FavoritesComponent {

  favoritesService = inject(FavoritesService);
}