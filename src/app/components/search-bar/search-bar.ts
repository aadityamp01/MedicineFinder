import {
  Component,
  Output,
  EventEmitter
} from '@angular/core';

@Component({
  selector: 'app-search-bar',

  standalone: true,

  templateUrl: './search-bar.html',

  styleUrl: './search-bar.css'
})
export class SearchBar {

  @Output()
  search = new EventEmitter<string>();

  onSearch(event: Event) {

    const input = event.target as HTMLInputElement;

    this.search.emit(input.value);
  }
}