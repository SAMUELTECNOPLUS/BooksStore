import { Component, inject, linkedSignal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';

import { BookCardComponent } from '../components/book-card.component';
import { BooksService } from '../service/book.service';
import { Book } from '../interface/book.interface';
import { BooksStore } from '../service/book.store';

@Component({
  selector: 'app-home',
  template: `
    <div class="w-full max-w-4xl mt-12 mx-auto px-4">
      <h1 class="text-2xl font-bold mb-4">Ngrx Signal Books!</h1>

      <p>Welcome to the Ngrx Signal Books app!</p>

      <div class="grid grid-cols-2  lg:grid-cols-3 gap-4 mt-8">
        @for(book of booksToShow(); track book.id) {
        <app-book-card [book]="book" (onFavorite)="favoriteBook($event)" />
        }
      </div>
    </div>
  `,
  imports: [BookCardComponent],
  providers: [BooksStore],
})
export default class HomeComponent {
  booksService = inject(BooksService)
  booksStore = inject(BooksStore)

  books = toSignal(this.booksService.getBooks(), { initialValue: [] });

  booksToShow = linkedSignal<Book[]>(() => this.books());

  favoriteBook(book: Book) {
    this.booksToShow.update((books) => {
      return books.filter((b) => b.id !== book.id);
    });

    this.booksService.favoritesBooks.update((books) => {
      return [...books, { ...book, isFavorite: true }];
    });
  }
}