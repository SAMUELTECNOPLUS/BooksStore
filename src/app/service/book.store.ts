
import { inject } from "@angular/core";
import { Book } from "../interface/book.interface"
import { patchState, signalStore, withMethods, withState } from "@ngrx/signals";
import { BooksService } from "./book.service";
import { rxMethod } from "@ngrx/signals/rxjs-interop";
import { switchMap } from "rxjs";
import { pipe } from "rxjs";
import { tapResponse } from '@ngrx/operators';  

type BooksState = {
    books: Book[];
    query: string;
    favorites: Book[];
}

const initialState: BooksState =     {
    books: [],
    query: '',
    favorites: []
}

    export const BooksStore = signalStore(
        withState(initialState),
        withMethods((store,s= inject(BooksService)) => ({
            loadBooks: rxMethod<void>(pipe(switchMap(() => s.getBooks().pipe(
                  tapResponse({
                    next: (books: Book[]) => {
                        patchState(store, {books})
                    },
                    error: () => {}
                  })

            ))))
        }) )
       
    );