import {
  Injectable,
  signal
} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {

  favorites = signal<any[]>(
    this.loadFavorites()
  );

  addFavorite(medicine: any) {

    // avoid duplicates
    const exists =
      this.favorites().some(

        x =>
          x.favoriteId ===
          medicine.favoriteId

      );

    if (exists) {
      return;
    }

    const updated = [
      ...this.favorites(),
      medicine
    ];

    this.favorites.set(updated);

    localStorage.setItem(
      'favorites',
      JSON.stringify(updated)
    );

    console.log('Saved favorites:', updated);
  }

  removeFavorite(favoriteId: string) {

    const updated =
      this.favorites().filter(

        x =>
          x.favoriteId !== favoriteId

      );

    this.favorites.set(updated);

    localStorage.setItem(
      'favorites',
      JSON.stringify(updated)
    );
  }

  private loadFavorites(): any[] {

    const data =
      localStorage.getItem('favorites');

    return data
      ? JSON.parse(data)
      : [];
  }
}