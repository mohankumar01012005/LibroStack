import { api } from "../api/axios";

import type { Book } from "../types/book.types";

export const booksService = {
  getBooks: async (): Promise<Book[]> => {
    const response = await api.get("/books");

    return response.data;
  },

  createBook: async (
    data: Omit<Book, "id">
  ): Promise<Book> => {
    const response = await api.post(
      "/books",
      data
    );

    return response.data;
  },

  updateBook: async ({
    id,
    data,
  }: {
    id: string;

    data: Partial<Book>;
  }): Promise<Book> => {
    const response = await api.put(
      `/books/${id}`,
      data
    );

    return response.data;
  },

  deleteBook: async (
    id: string
  ): Promise<void> => {
    await api.delete(`/books/${id}`);
  },
  toggleFavorite: async ({
  id,
  isFavorite,
}: {
  id: string;

  isFavorite: boolean;
}): Promise<Book> => {
  const response = await api.put(
    `/books/${id}`,
    {
      isFavorite,
    }
  );

  return response.data;
},

updateProgress: async ({
  id,
  progress,
}: {
  id: string;

  progress: number;
}): Promise<Book> => {
  const response = await api.put(
    `/books/${id}`,
    {
      progress,
    }
  );

  return response.data;
},
};

