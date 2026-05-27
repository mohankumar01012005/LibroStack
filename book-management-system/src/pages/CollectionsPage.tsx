import {
  useState,
} from "react";

import {
  FolderPlus,
  Plus,
  Trash2,
} from "lucide-react";

import { useQuery } from "@tanstack/react-query";

import AppShell from "../components/layout/AppShell";

import PageHeader from "../components/common/PageHeader";

import Card from "../components/common/Card";

import Button from "../components/common/Button";

import BookCard from "../components/books/BookCard";

import BookDetailsDrawer from "../components/drawers/BookDetailsDrawer";

import type { Book } from "../types/book.types";

import { booksService } from "../services/books.service";

import { useBooksStore } from "../store/books.store";

const CollectionsPage =
  () => {
    const {
      data: books = [],
    } = useQuery({
      queryKey: ["books"],

      queryFn:
        booksService.getBooks,
    });

    const collections =
      useBooksStore(
        (state) =>
          state.collections
      );

    const createCollection =
      useBooksStore(
        (state) =>
          state.createCollection
      );

    const addBookToCollection =
      useBooksStore(
        (state) =>
          state.addBookToCollection
      );

    const removeBookFromCollection =
      useBooksStore(
        (state) =>
          state.removeBookFromCollection
      );

    const [
      collectionName,
      setCollectionName,
    ] = useState("");

    const [
      selectedBook,
      setSelectedBook,
    ] = useState<Book | null>(
      null
    );

    const [
      isDrawerOpen,
      setIsDrawerOpen,
    ] = useState(false);

    const handleCreate =
      () => {
        if (
          !collectionName.trim()
        )
          return;

        createCollection(
          collectionName
        );

        setCollectionName("");
      };

    const handleViewBook =
      (book: Book) => {
        setSelectedBook(book);

        setIsDrawerOpen(true);
      };

    return (
      <AppShell>
        <div className="space-y-8">
          <PageHeader
            title="Collections"
            description="Organize books into custom collections."
          />

          {/* CREATE */}
          <Card className="p-6">
            <div
              className="
                flex
                flex-col
                lg:flex-row
                gap-4
              "
            >
              <input
                value={
                  collectionName
                }
                onChange={(
                  e
                ) =>
                  setCollectionName(
                    e.target
                      .value
                  )
                }
                placeholder="Create a new collection..."
                className="
                  flex-1
                  h-14
                  rounded-2xl
                  border
                  border-slate-200
                  px-5
                  outline-none
                  focus:ring-2
                  focus:ring-blue-500
                "
              />

              <Button
                onClick={
                  handleCreate
                }
              >
                <FolderPlus
                  size={18}
                />

                Create Collection
              </Button>
            </div>
          </Card>

          {/* EMPTY */}
          {Object.keys(
            collections
          ).length === 0 && (
            <Card className="p-12 text-center text-slate-500">
              No collections created yet.
            </Card>
          )}

          {/* COLLECTIONS */}
          <div className="space-y-8">
            {Object.entries(
              collections
            ).map(
              ([
                name,
                collectionBooks,
              ]) => (
                <Card
                  key={name}
                  className="p-6"
                >
                  {/* HEADER */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h3
                        className="
                          text-2xl
                          font-bold
                          text-slate-900
                        "
                      >
                        {name}
                      </h3>

                      <p className="text-slate-500 mt-2">
                        {
                          collectionBooks.length
                        }{" "}
                        books
                      </p>
                    </div>

                    <div
                      className="
                        w-14 h-14
                        rounded-2xl
                        bg-blue-50
                        flex items-center justify-center
                      "
                    >
                      <FolderPlus className="text-blue-600" />
                    </div>
                  </div>

                  {/* ADD BOOKS */}
                  <div className="mt-8">
                    <h4
                      className="
                        text-lg
                        font-semibold
                        text-slate-900
                        mb-4
                      "
                    >
                      Add Books
                    </h4>

                    <div
                      className="
                        flex
                        flex-wrap
                        gap-3
                      "
                    >
                      {books.map(
                        (book) => (
                          <button
                            key={
                              book.id
                            }
                            onClick={() =>
                              addBookToCollection(
                                name,
                                book
                              )
                            }
                            className="
                              flex
                              items-center
                              gap-2
                              px-4
                              py-2
                              rounded-xl
                              bg-slate-100
                              hover:bg-blue-50
                              hover:text-blue-600
                              transition-all
                            "
                          >
                            <Plus size={16} />

                            {
                              book.title
                            }
                          </button>
                        )
                      )}
                    </div>
                  </div>

                  {/* BOOKS */}
                  <div className="mt-10">
                    {collectionBooks.length ===
                    0 ? (
                      <div
                        className="
                          text-slate-500
                          text-center
                          py-12
                          border
                          border-dashed
                          border-slate-200
                          rounded-3xl
                        "
                      >
                        No books added yet.
                      </div>
                    ) : (
                      <div
                        className="
                          grid
                          grid-cols-1
                          md:grid-cols-2
                          xl:grid-cols-4
                          gap-6
                        "
                      >
                        {collectionBooks.map(
                          (
                            book
                          ) => (
                            <div
                              key={
                                book.id
                              }
                              className="relative"
                            >
                              <BookCard
                                book={
                                  book
                                }
                                onView={
                                  handleViewBook
                                }
                                onEdit={() => {}}
                                onDelete={() => {}}
                              />

                              <button
                                onClick={() =>
                                  removeBookFromCollection(
                                    name,
                                    book.id
                                  )
                                }
                                className="
                                  absolute
                                  top-4
                                  left-4
                                  w-10
                                  h-10
                                  rounded-full
                                  bg-red-500
                                  text-white
                                  flex
                                  items-center
                                  justify-center
                                  shadow-lg
                                  hover:bg-red-600
                                  transition-all
                                "
                              >
                                <Trash2
                                  size={
                                    16
                                  }
                                />
                              </button>
                            </div>
                          )
                        )}
                      </div>
                    )}
                  </div>
                </Card>
              )
            )}
          </div>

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

export default CollectionsPage;