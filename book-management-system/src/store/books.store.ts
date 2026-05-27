import { create } from "zustand";

import { persist } from "zustand/middleware";

import type { Book } from "../types/book.types";

interface BooksStore {
  favorites: Book[];

  recentlyViewed: Book[];

  collections: Record<
    string,
    Book[]
  >;

  /* FAVORITES */
  addFavorite: (
    book: Book
  ) => void;

  removeFavorite: (
    id: string
  ) => void;

  /* RECENTLY VIEWED */
  addRecentlyViewed: (
    book: Book
  ) => void;

  /* COLLECTIONS */
  createCollection: (
    name: string
  ) => void;

  addBookToCollection: (
    collectionName: string,
    book: Book
  ) => void;

  removeBookFromCollection: (
    collectionName: string,
    bookId: string
  ) => void;
}

export const useBooksStore =
  create<BooksStore>()(
    persist(
      (set, get) => ({
        favorites: [],

        recentlyViewed: [],

        collections: {},

        /* ========================================
           FAVORITES
        ======================================== */

        addFavorite: (
          book
        ) => {
          const exists =
            get().favorites.some(
              (fav) =>
                fav.id ===
                book.id
            );

          if (exists)
            return;

          set({
            favorites: [
              ...get()
                .favorites,
              book,
            ],
          });
        },

        removeFavorite: (
          id
        ) => {
          set({
            favorites:
              get().favorites.filter(
                (
                  book
                ) =>
                  book.id !==
                  id
              ),
          });
        },

        /* ========================================
           RECENTLY VIEWED
        ======================================== */

        addRecentlyViewed:
          (book) => {
            const filtered =
              get().recentlyViewed.filter(
                (
                  item
                ) =>
                  item.id !==
                  book.id
              );

            set({
              recentlyViewed:
                [
                  book,
                  ...filtered,
                ].slice(
                  0,
                  10
                ),
            });
          },

        /* ========================================
           COLLECTIONS
        ======================================== */

        createCollection:
          (name) => {
            if (
              !name.trim()
            )
              return;

            const exists =
              get()
                .collections[
                name
              ];

            if (exists)
              return;

            set({
              collections:
                {
                  ...get()
                    .collections,

                  [name]:
                    [],
                },
            });
          },

        addBookToCollection:
          (
            collectionName,
            book
          ) => {
            const currentBooks =
              get()
                .collections[
                collectionName
              ] || [];

            const alreadyExists =
              currentBooks.some(
                (
                  item
                ) =>
                  item.id ===
                  book.id
              );

            if (
              alreadyExists
            )
              return;

            set({
              collections:
                {
                  ...get()
                    .collections,

                  [
                    collectionName
                  ]:
                    [
                      ...currentBooks,
                      book,
                    ],
                },
            });
          },

        removeBookFromCollection:
          (
            collectionName,
            bookId
          ) => {
            const currentBooks =
              get()
                .collections[
                collectionName
              ] || [];

            set({
              collections:
                {
                  ...get()
                    .collections,

                  [
                    collectionName
                  ]:
                    currentBooks.filter(
                      (
                        book
                      ) =>
                        book.id !==
                        bookId
                    ),
                },
            });
          },
      }),
      {
        name:
          "librostack-books-storage",
      }
    )
  );