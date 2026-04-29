import { Injectable, signal } from '@angular/core';
import { Book } from '../interface/book.interface';
import { Observable, of } from 'rxjs';


const books: Book[] = [
  {
    id: 1,
    title: "Don Quijote de la Mancha",
    author: "Miguel de Cervantes",
    isFavorite: true
  },
  {
    id: 2,
    title: "Crónica de una muerte anunciada",
    author: "Gabriel García Márquez",
    isFavorite: false
  },
  {
    id: 3,
    title: "Ficciones",
    author: "Jorge Luis Borges"
    // isFavorite es opcional, así que podemos omitirlo aquí
  },
  {
    id: 4,
    title: "La ciudad y los perros",
    author: "Mario Vargas Llosa",
    isFavorite: true
  },
  {
    id: 5,
    title: "Pedro Páramo",
    author: "Juan Rulfo"
  }
];


@Injectable({
  providedIn: 'root'
})
export class BooksService {
  favoritesBooks = signal<Book[]>([]);
  constructor() { }

  
  getBooks(): Observable<Book[]>{
    console.log('Observable');
    return of(books);
  }
}
