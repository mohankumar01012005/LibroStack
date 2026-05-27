import { useState } from "react";

import AppShell from "../components/layout/AppShell";

import PageHeader from "../components/common/PageHeader";

import EmptyState from "../components/common/EmptyState";

import BookCard from "../components/books/BookCard";

import BookDetailsDrawer from "../components/drawers/BookDetailsDrawer";

import type { Book } from "../types/book.types";

import { useBooksStore } from "../store/books.store";

const FavoritesPage = () => {
  const favorites =
    useBooksStore(
      (state) =>
        state.favorites
    );

  const addRecentlyViewed =
    useBooksStore(
      (state) =>
        state.addRecentlyViewed
    );

  const [selectedBook, setSelectedBook] =
    useState<Book | null>(null);

  const [isDrawerOpen, setIsDrawerOpen] =
    useState(false);

  const handleViewBook = (
    book: Book
  ) => {
    setSelectedBook(book);

    setIsDrawerOpen(true);

    addRecentlyViewed(book);
  };

  const handleEditBook = (
    book: Book
  ) => {
    console.log(
      "Edit",
      book
    );
  };

  const handleDeleteBook = (
    book: Book
  ) => {
    console.log(
      "Delete",
      book
    );
  };

  return (
    <AppShell>
      <div className="space-y-8">
        <PageHeader
          title="Favorites"
          description="Your favorite reading collection."
        />

        {favorites.length ===
        0 ? (
          <EmptyState
            title="No favorite books yet"
            description="Start adding books to your favorites."
          />
        ) : (
          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              2xl:grid-cols-4
              gap-6
            "
          >
            {favorites.map(
              (book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  onView={
                    handleViewBook
                  }
                  onEdit={
                    handleEditBook
                  }
                  onDelete={
                    handleDeleteBook
                  }
                />
              )
            )}
          </div>
        )}

        <BookDetailsDrawer
          book={selectedBook}
          isOpen={isDrawerOpen}
          onClose={() =>
            setIsDrawerOpen(
              false
            )
          }
        />
      </div>
    </AppShell>
  );
};

export default FavoritesPage;