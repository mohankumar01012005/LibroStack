import {
  useEffect,
} from "react";

import {
  useForm,
} from "react-hook-form";

import {
  zodResolver,
} from "@hookform/resolvers/zod";

import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  X,
  Plus,
  Pencil,
  Sparkles,
  BookOpen,
} from "lucide-react";

import Button from "../common/Button";

import {
  booksService,
} from "../../services/books.service";

import type {
  Book,
} from "../../types/book.types";

import {
  bookSchema,
  type BookFormData,
} from "../../validations/book.schema";

import toast from "react-hot-toast";

interface Props {
  isOpen: boolean;

  onClose: () => void;

  mode: "create" | "edit";

  initialData?: Book | null;
}

const BookFormModal = ({
  isOpen,
  onClose,
  mode,
  initialData,
}: Props) => {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<BookFormData>({
    resolver: zodResolver(bookSchema),

    defaultValues: {
      title:
        initialData?.title || "",

      author:
        initialData?.author || "",

      genre:
        initialData?.genre || "",

      publicationYear:
        initialData?.publicationYear || "",

      coverImage:
        initialData?.coverImage || "",

      description:
        initialData?.description || "",
    },
  });

  useEffect(() => {
    if (initialData) {
      reset({
        title: initialData.title,
        author: initialData.author,
        genre: initialData.genre,
        publicationYear:
          initialData.publicationYear,
        coverImage:
          initialData.coverImage,
        description:
          initialData.description,
      });
    }
  }, [initialData, reset]);

  const coverPreview =
    // eslint-disable-next-line react-hooks/incompatible-library
    watch("coverImage");

  const titlePreview =
    watch("title");

  const authorPreview =
    watch("author");

  const genrePreview =
    watch("genre");

  /* CREATE */
  const createMutation = useMutation({
    mutationFn:
      booksService.createBook,

    onSuccess: () => {
      toast.success(
  "Book added successfully"
);
      queryClient.invalidateQueries({
        queryKey: ["books"],
      });

      reset();

      onClose();
    },
  });

  /* UPDATE */
  const updateMutation = useMutation({
    mutationFn:
      booksService.updateBook,

    onSuccess: () => {
      toast.success(
  "Book updated successfully"
);
      queryClient.invalidateQueries({
        queryKey: ["books"],
      });

      onClose();
    },
  });

  const onSubmit = (
    data: BookFormData
  ) => {
    if (
      mode === "edit" &&
      initialData
    ) {
      updateMutation.mutate({
        id: initialData.id,

        data,
      });

      return;
    }

    createMutation.mutate({
      ...data,

      isFavorite: false,

      progress: 0,
    });
  };

  if (!isOpen) return null;

  return (
    <div
      className="
        fixed inset-0 z-999
        flex items-center justify-center
        overflow-hidden
      "
    >
      {/* Overlay */}
      <div
        onClick={onClose}
        className="
          absolute inset-0
          bg-black/50
          backdrop-blur-md
          transition-all
        "
      />

      {/* Modal */}
      <div
        className="
          relative
          w-[95%]
          max-w-6xl
          h-screen lg:h-[92vh]
          max-h-[92vh]
          overflow-hidden
          rounded-none lg:rounded-4xl
          border border-white/20
          bg-white/80
          backdrop-blur-2xl
          shadow-[0_20px_80px_rgba(0,0,0,0.25)]
          grid
          grid-cols-1
          lg:grid-cols-2
        "
      >
        {/* LEFT */}
        <div
          className="
            relative
            hidden
            lg:flex
            flex-col
            justify-between
            p-10
            bg-linear-to-br
            from-blue-700
            via-blue-600
            to-indigo-700
            overflow-hidden
          "
        >
          {/* Glows */}
          <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full blur-3xl" />

          <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-300/10 rounded-full blur-3xl" />

          {/* Top */}
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div
                className="
                  w-12 h-12
                  rounded-2xl
                  bg-white/10
                  backdrop-blur-md
                  flex items-center justify-center
                  border border-white/20
                "
              >
                <Sparkles className="text-white" />
              </div>

              <div>
                <p className="text-white font-semibold text-xl">
                  LibroStack
                </p>

                <p className="text-blue-100 text-sm">
                  Premium Library Workspace
                </p>
              </div>
            </div>

            <h2 className="text-5xl font-bold text-white leading-tight">
              {mode === "create"
                ? "Add a New Reading Experience"
                : "Edit Your Book Collection"}
            </h2>

            <p className="text-blue-100 mt-6 text-lg leading-relaxed max-w-md">
              Manage your premium reading collection with rich metadata and intelligent organization.
            </p>
          </div>

          {/* Preview */}
          <div className="relative z-10 flex justify-center">
            <div className="w-70">
              <div
                className="
                  rounded-[28px]
                  overflow-hidden
                  border border-white/20
                  bg-white/10
                  backdrop-blur-xl
                  shadow-2xl
                "
              >
                <div className="h-90 bg-black/10">
                  {coverPreview ? (
                    <img
                      src={coverPreview}
                      alt="preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <BookOpen
                        size={64}
                        className="text-white/70"
                      />
                    </div>
                  )}
                </div>

                <div className="p-6 text-white">
                  <h3 className="text-2xl font-bold line-clamp-1">
                    {titlePreview || "Book Title"}
                  </h3>

                  <p className="text-blue-100 mt-2">
                    {authorPreview || "Author"}
                  </p>

                  <div className="mt-5 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-white/10 text-sm">
                      {genrePreview || "Genre"}
                    </span>

                    <span className="text-sm text-blue-100">
                      {mode === "create"
                        ? "New Entry"
                        : "Editing"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div
          className="
            flex flex-col
            h-full
            overflow-hidden
            bg-white/70
            backdrop-blur-xl
          "
        >
          {/* Header */}
          <div
            className="
              sticky top-0 z-10
              flex items-center justify-between
              px-8 py-6
              border-b border-slate-200/70
              bg-white/60
              backdrop-blur-xl
            "
          >
            <div>
              <h2 className="text-3xl font-bold text-slate-900">
                {mode === "create"
                  ? "Add New Book"
                  : "Edit Book"}
              </h2>

              <p className="text-slate-500 mt-1">
                {mode === "create"
                  ? "Fill in your book details"
                  : "Update your book information"}
              </p>
            </div>

            <button
              onClick={onClose}
              className="
                w-12 h-12
                rounded-2xl
                hover:bg-slate-100
                flex items-center justify-center
                transition-all
              "
            >
              <X />
            </button>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="
              flex-1
              overflow-y-auto
              overflow-x-hidden
              px-8
              py-8
              space-y-6
              min-h-0
            "
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* TITLE */}
              <div className="md:col-span-2">
                <label className="text-sm font-semibold text-slate-700 mb-2 block">
                  Book Title
                </label>

                <input
                  placeholder="Atomic Habits"
                  className="
                    w-full h-14 px-5
                    rounded-2xl
                    border border-slate-200
                    bg-white/80
                    outline-none
                    focus:ring-4
                    focus:ring-blue-500/10
                    focus:border-blue-500
                  "
                  {...register("title")}
                />

                {errors.title && (
                  <p className="text-red-500 text-sm mt-2">
                    {errors.title.message}
                  </p>
                )}
              </div>

              {/* AUTHOR */}
              <div>
                <label className="text-sm font-semibold text-slate-700 mb-2 block">
                  Author
                </label>

                <input
                  placeholder="James Clear"
                  className="
                    w-full h-14 px-5
                    rounded-2xl
                    border border-slate-200
                    bg-white/80
                    outline-none
                    focus:ring-4
                    focus:ring-blue-500/10
                    focus:border-blue-500
                  "
                  {...register("author")}
                />

                {errors.author && (
                  <p className="text-red-500 text-sm mt-2">
                    {errors.author.message}
                  </p>
                )}
              </div>

              {/* GENRE */}
              <div>
                <label className="text-sm font-semibold text-slate-700 mb-2 block">
                  Genre
                </label>

                <input
                  placeholder="Productivity"
                  className="
                    w-full h-14 px-5
                    rounded-2xl
                    border border-slate-200
                    bg-white/80
                    outline-none
                    focus:ring-4
                    focus:ring-blue-500/10
                    focus:border-blue-500
                  "
                  {...register("genre")}
                />

                {errors.genre && (
                  <p className="text-red-500 text-sm mt-2">
                    {errors.genre.message}
                  </p>
                )}
              </div>

              {/* YEAR */}
              <div>
                <label className="text-sm font-semibold text-slate-700 mb-2 block">
                  Publication Year
                </label>

                <input
                  placeholder="2018"
                  className="
                    w-full h-14 px-5
                    rounded-2xl
                    border border-slate-200
                    bg-white/80
                    outline-none
                    focus:ring-4
                    focus:ring-blue-500/10
                    focus:border-blue-500
                  "
                  {...register("publicationYear")}
                />

                {errors.publicationYear && (
                  <p className="text-red-500 text-sm mt-2">
                    {errors.publicationYear.message}
                  </p>
                )}
              </div>

              {/* IMAGE */}
              <div>
                <label className="text-sm font-semibold text-slate-700 mb-2 block">
                  Cover Image URL
                </label>

                <input
                  placeholder="https://..."
                  className="
                    w-full h-14 px-5
                    rounded-2xl
                    border border-slate-200
                    bg-white/80
                    outline-none
                    focus:ring-4
                    focus:ring-blue-500/10
                    focus:border-blue-500
                  "
                  {...register("coverImage")}
                />

                {errors.coverImage && (
                  <p className="text-red-500 text-sm mt-2">
                    {errors.coverImage.message}
                  </p>
                )}
              </div>

              {/* DESCRIPTION */}
              <div className="md:col-span-2">
                <label className="text-sm font-semibold text-slate-700 mb-2 block">
                  Description
                </label>

                <textarea
                  rows={6}
                  placeholder="Write about this book..."
                  className="
                    w-full
                    px-5 py-4
                    rounded-2xl
                    border border-slate-200
                    bg-white/80
                    outline-none
                    resize-none
                    focus:ring-4
                    focus:ring-blue-500/10
                    focus:border-blue-500
                  "
                  {...register("description")}
                />

                {errors.description && (
                  <p className="text-red-500 text-sm mt-2">
                    {errors.description.message}
                  </p>
                )}
              </div>
            </div>

            {/* Footer */}
            <div
              className="
                sticky bottom-0
                left-0 right-0
                bg-white/95
                backdrop-blur-xl
                border-t border-slate-200
                pt-5 pb-2
                mt-8
                flex justify-end gap-4
              "
            >
              <Button
                type="button"
                variant="secondary"
                onClick={onClose}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                className="
                  px-8
                  flex items-center gap-2
                  shadow-lg shadow-blue-500/20
                "
              >
                {mode === "create" ? (
                  <Plus size={18} />
                ) : (
                  <Pencil size={18} />
                )}

                {mode === "create"
                  ? createMutation.isPending
                    ? "Adding..."
                    : "Add Book"
                  : updateMutation.isPending
                  ? "Saving..."
                  : "Save Changes"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookFormModal;