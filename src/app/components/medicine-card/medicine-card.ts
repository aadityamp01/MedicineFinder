import {
  Component,
  Input,
  inject
} from '@angular/core';

import { FavoritesService }
from '../../services/favorites';

@Component({
  selector: 'app-medicine-card',

  standalone: true,

  templateUrl: './medicine-card.html',

  styleUrl: './medicine-card.css'
})
export class MedicineCard {

  @Input() medicine: any;

  private favoritesService =
    inject(FavoritesService);

  addFavorite() {

  const medicineWithId = {

    ...this.medicine,

    // fallback unique id
    favoriteId:
      this.medicine.id ||
      this.medicine.set_id ||
      crypto.randomUUID()
  };

  this.favoritesService
  .addFavorite(medicineWithId);

alert('Medicine saved to favorites ❤️');
}
}