import {
  Heart,
  Pencil,
  Trash2,
  Eye,
} from "lucide-react";

import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import toast from "react-hot-toast";

import Card from "../common/Card";

import { booksService } from "../../services/books.service";

import type { Book } from "../../types/book.types";
import { useBooksStore } from "../../store/books.store";
interface Props {
  book: Book;

  onView: (book: Book) => void;

  onEdit: (book: Book) => void;

  onDelete: (book: Book) => void;
}

const BookCard = ({
  
  book,
  onView,
  onEdit,
  onDelete,
}: Props) => {
  const queryClient =
    useQueryClient();

  /* FAVORITE MUTATION */
  const favoriteMutation =
    useMutation({
      mutationFn:
        booksService.toggleFavorite,

     onSuccess: () => {
  queryClient.invalidateQueries({
    queryKey: ["books"],
  });

  if (book.isFavorite) {
    removeFavorite(book.id);
  } else {
    addFavorite({
      ...book,
      isFavorite: true,
    });
  }

  toast.success(
    book.isFavorite
      ? "Removed from favorites"
      : "Added to favorites"
  );
},
    });

    const addFavorite =
  useBooksStore(
    (state) =>
      state.addFavorite
  );

const removeFavorite =
  useBooksStore(
    (state) =>
      state.removeFavorite
  );
  /* PROGRESS MUTATION */
  const progressMutation =
    useMutation({
      mutationFn:
        booksService.updateProgress,

      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["books"],
        });
      },
    });

  return (
    <Card
      onClick={() => onView(book)}
      className="
        group
        cursor-pointer
        overflow-hidden
        hover:shadow-2xl
        hover:-translate-y-1
        transition-all
        duration-300
      "
    >
      {/* COVER */}
      <div
        className="
          relative
          h-75
          overflow-hidden
          bg-slate-100
        "
      >
        <img
          src={book.coverImage}
          alt={book.title}
          className="
            w-full
            h-full
            object-cover
            transition-transform
            duration-700
            group-hover:scale-105
          "
        />

        {/* GRADIENT OVERLAY */}
        <div
          className="
            absolute inset-0
            bg-linear-to-t
            from-black/40
            via-black/10
            to-transparent
          "
        />

        {/* ACTIONS */}
        <div
          className="
            absolute top-4 right-4
            flex flex-col gap-2
            opacity-0
            translate-y-2
            group-hover:translate-y-0
            group-hover:opacity-100
            transition-all
            duration-300
          "
        >
          {/* VIEW */}
          <button
            onClick={(e) => {
              e.stopPropagation();

              onView(book);
            }}
            className="
              w-10 h-10
              rounded-full
              bg-white/90
              backdrop-blur-md
              flex items-center justify-center
              shadow-lg
              hover:scale-110
              transition-all
            "
          >
            <Eye
              size={18}
              className="text-slate-700"
            />
          </button>

          {/* EDIT */}
          <button
            onClick={(e) => {
              e.stopPropagation();

              onEdit(book);
            }}
            className="
              w-10 h-10
              rounded-full
              bg-white/90
              backdrop-blur-md
              flex items-center justify-center
              shadow-lg
              hover:scale-110
              transition-all
            "
          >
            <Pencil
              size={18}
              className="text-blue-600"
            />
          </button>

          {/* DELETE */}
          <button
            onClick={(e) => {
              e.stopPropagation();

              onDelete(book);
            }}
            className="
              w-10 h-10
              rounded-full
              bg-white/90
              backdrop-blur-md
              flex items-center justify-center
              shadow-lg
              hover:scale-110
              transition-all
            "
          >
            <Trash2
              size={18}
              className="text-red-500"
            />
          </button>
        </div>

        {/* FAVORITE BUTTON */}
        <button
          onClick={(e) => {
            e.stopPropagation();

            favoriteMutation.mutate({
              id: book.id,

              isFavorite:
                !book.isFavorite,
            });
          }}
          className="
            absolute
            bottom-4
            left-4
            z-10
            flex items-center gap-2
            px-3 py-2
            rounded-full
            bg-white/10
            backdrop-blur-md
            border border-white/20
            hover:scale-105
            transition-all
          "
        >
          <Heart
            size={14}
            className={
              book.isFavorite
                ? "fill-red-500 text-red-500"
                : "text-white"
            }
          />

          <span className="text-xs text-white font-medium">
            {book.isFavorite
              ? "Favorited"
              : "Favorite"}
          </span>
        </button>
      </div>

      {/* CONTENT */}
      <div className="p-5">
        {/* TOP */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3
              className="
                text-xl
                font-bold
                text-slate-900
                line-clamp-1
              "
            >
              {book.title}
            </h3>

            <p className="text-slate-500 mt-1">
              {book.author}
            </p>
          </div>

          <span className="text-sm text-slate-400">
            {book.publicationYear}
          </span>
        </div>

        {/* GENRE */}
        <div className="mt-4">
          <span
            className="
              inline-flex
              px-3 py-1
              rounded-full
              bg-blue-50
              text-blue-600
              text-xs
              font-semibold
            "
          >
            {book.genre}
          </span>
        </div>

        {/* DESCRIPTION */}
        <p
          className="
            text-slate-500
            text-sm
            leading-relaxed
            mt-4
            line-clamp-2
          "
        >
          {book.description}
        </p>

        {/* PROGRESS */}
        <div className="mt-5">
          <div
            className="
              flex items-center justify-between
              text-xs text-slate-500
              mb-2
            "
          >
            <span>
              Reading Progress
            </span>

            <span>
              {book.progress}%
            </span>
          </div>

          {/* BAR */}
          <div
            className="
              h-2
              rounded-full
              bg-slate-100
              overflow-hidden
            "
          >
            <div
              className="
                h-full
                bg-blue-600
                rounded-full
                transition-all
              "
              style={{
                width: `${book.progress}%`,
              }}
            />
          </div>

          {/* SLIDER */}
          <input
            type="range"
            min={0}
            max={100}
            defaultValue={
              book.progress
            }
            onClick={(e) =>
              e.stopPropagation()
            }
            onMouseUp={(e) => {
              const target =
                e.target as HTMLInputElement;

              progressMutation.mutate({
                id: book.id,

                progress: Number(
                  target.value
                ),
              });
            }}
            className="
              w-full
              mt-4
              accent-blue-600
              cursor-pointer
            "
          />
        </div>
      </div>
    </Card>
  );
};

export default BookCard;