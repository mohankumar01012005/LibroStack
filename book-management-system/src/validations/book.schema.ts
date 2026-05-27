import { z } from "zod";

export const bookSchema = z.object({
  title: z
    .string()
    .min(2, "Title is required"),

  author: z
    .string()
    .min(2, "Author is required"),

  genre: z
    .string()
    .min(2, "Genre is required"),

  publicationYear: z
    .string()
    .min(4, "Publication year is required"),

  coverImage: z
    .string()
    .url("Must be a valid image URL"),

  description: z
    .string()
    .min(10, "Description is too short"),
});

export type BookFormData = z.infer<typeof bookSchema>;