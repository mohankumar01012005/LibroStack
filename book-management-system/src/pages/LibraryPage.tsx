import { useQuery } from "@tanstack/react-query";

import AppShell from "../components/layout/AppShell";
import type { Book } from "../types/book.types";
import Button from "../components/common/Button";
import PageHeader from "../components/common/PageHeader";
import EmptyState from "../components/common/EmptyState";
import Skeleton from "../components/common/Skeleton";
import { useState } from "react";
import BookFormModal from "../components/modals/BookFormModal";
import { useBooksStore } from "../../src/store/books.store";
import DeleteBookModal from "../components/modals/DeleteBookModal";
import BookCard from "../components/books/BookCard";
import BookDetailsDrawer from "../components/drawers/BookDetailsDrawer";
import { booksService } from "../services/books.service";

import DashboardStats from "../components/dashboard/DashboardStats";

import SearchBar from "../components/dashboard/SearchBar";

import GenreFilter from "../components/dashboard/GenreFilter";

const LibraryPage = () => {

  const addRecentlyViewed =
  useBooksStore(
    (state) =>
      state.addRecentlyViewed
  );

  
  const [searchQuery, setSearchQuery] =
  useState("");

const [selectedGenre, setSelectedGenre] =
  useState("All");
  const [isBookModalOpen, setIsBookModalOpen] =
  useState(false);

const [modalMode, setModalMode] =
  useState<"create" | "edit">(
    "create"
  );

const [editingBook, setEditingBook] =
  useState<Book | null>(null);

const [isDeleteModalOpen, setIsDeleteModalOpen] =
  useState(false);
  const [selectedBook, setSelectedBook] =
  useState<Book | null>(null);

const [isDrawerOpen, setIsDrawerOpen] =
  useState(false);
   
  const {
    data: books = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["books"],

    queryFn: booksService.getBooks,
  });

  const genres = [
  ...new Set(
    books.map(
      (book) => book.genre
    )
  ),
];

const filteredBooks =
  books.filter((book) => {
    const matchesSearch =
      book.title
        .toLowerCase()
        .includes(
          searchQuery.toLowerCase()
        ) ||
      book.author
        .toLowerCase()
        .includes(
          searchQuery.toLowerCase()
        ) ||
      book.genre
        .toLowerCase()
        .includes(
          searchQuery.toLowerCase()
        );

    const matchesGenre =
      selectedGenre === "All"
        ? true
        : book.genre ===
          selectedGenre;

    return (
      matchesSearch &&
      matchesGenre
    );
  });
 const handleViewBook = (
  book: Book
) => {
  addRecentlyViewed(book);

  setSelectedBook(book);

  setIsDrawerOpen(true);
};

const handleEditBook = (
  book: Book
) => {
  setIsDrawerOpen(false);
setSelectedBook(null);
  setEditingBook(book);

  setModalMode("edit");

  setIsBookModalOpen(true);
};

const handleDeleteBook = (
  book: Book
) => {
  setIsDrawerOpen(false);
setSelectedBook(null);
  setEditingBook(book);

  setIsDeleteModalOpen(true);
};
  return (
    <AppShell>
      <div className="space-y-8">
       
        <PageHeader
          title="My Library"
          description="Manage and organize your premium book collection."
          action={
           <Button
  onClick={() => {
    setModalMode("create");

    setEditingBook(null);

    setIsBookModalOpen(true);
  }}
>
  Add Book
</Button>
          }
        />

        <DashboardStats books={books} />

<div
  className="
    flex flex-col
    xl:flex-row
    gap-5
    items-start
    xl:items-center
    justify-between
  "
>
  <div className="w-full xl:max-w-md">
    <SearchBar
      value={searchQuery}
      onChange={setSearchQuery}
    />
  </div>

  <GenreFilter
    genres={genres}
    selectedGenre={
      selectedGenre
    }
    onSelect={
      setSelectedGenre
    }
  />
</div>
        {/* Error State */}
        {isError && (
          <div className="bg-red-50 border border-red-200 text-red-600 p-5 rounded-2xl">
            Failed to load books.
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl border border-slate-200 overflow-hidden p-4"
              >
                <Skeleton className="h-70 w-full" />

                <div className="space-y-3 mt-5">
                  <Skeleton className="h-6 w-2/3" />

                  <Skeleton className="h-4 w-1/2" />

                  <Skeleton className="h-2 w-full mt-6" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && books.length === 0 && (
          <EmptyState
            title="Your library is empty"
            description="Start building your premium reading collection by adding your first book."
          />
        )}

        {/* Books Grid */}
         {!isLoading &&
  filteredBooks.length === 0 &&
  books.length > 0 && (
    <EmptyState
      title="No matching books found"
      description="Try adjusting your search or filter criteria."
    />
)}
        {!isLoading && filteredBooks.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-4 gap-6">
            {filteredBooks.map((book) => (
              <BookCard
  key={book.id}
  book={book}
  onView={handleViewBook}
  onEdit={handleEditBook}
  onDelete={handleDeleteBook}
/>
            ))}
          </div>
        )}
      </div>
     

<BookDetailsDrawer
  book={selectedBook}
  isOpen={isDrawerOpen}
  onClose={() =>
    setIsDrawerOpen(false)
  }
/>

<BookFormModal
  isOpen={isBookModalOpen}
 onClose={() => {
  setIsBookModalOpen(false);

  setEditingBook(null);
}}
  mode={modalMode}
  initialData={editingBook}
/>

<DeleteBookModal
  isOpen={isDeleteModalOpen}
 onClose={() => {
  setIsDeleteModalOpen(false);

  setEditingBook(null);
}}
  book={editingBook}
/>
    </AppShell>

    
  );
};

export default LibraryPage;