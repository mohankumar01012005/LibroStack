import {
  AlertTriangle,
  Trash2,
  X,
} from "lucide-react";

import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import toast from "react-hot-toast";
import Button from "../common/Button";

import {
  booksService,
} from "../../services/books.service";

import type {
  Book,
} from "../../types/book.types";

interface Props {
  isOpen: boolean;

  onClose: () => void;

  book: Book | null;
}

const DeleteBookModal = ({
  isOpen,
  onClose,
  book,
}: Props) => {
  const queryClient =
    useQueryClient();

  const mutation = useMutation({
    mutationFn:
      booksService.deleteBook,

    onSuccess: () => {
      toast.success(
  "Book deleted successfully"
);
      queryClient.invalidateQueries({
        queryKey: ["books"],
      });

      onClose();
    },
  });

  if (!isOpen || !book)
    return null;

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center">
      {/* Overlay */}
      <div
        onClick={onClose}
        className="
          absolute inset-0
          bg-black/50
          backdrop-blur-md
        "
      />

      {/* Modal */}
      <div
        className="
          relative
          w-[95%]
          max-w-md
          rounded-[32px]
          overflow-hidden
          bg-white
          shadow-[0_20px_80px_rgba(0,0,0,0.25)]
        "
      >
        {/* Header */}
        <div className="p-8 text-center">
          <div
            className="
              mx-auto
              w-20 h-20
              rounded-full
              bg-red-50
              flex items-center justify-center
              mb-6
            "
          >
            <AlertTriangle
              size={40}
              className="text-red-500"
            />
          </div>

          <h2 className="text-3xl font-bold text-slate-900">
            Delete Book
          </h2>

          <p className="text-slate-500 mt-4 leading-relaxed">
            Are you sure you want to permanently delete
            <span className="font-semibold text-slate-900">
              {" "}
              {book.title}
            </span>
            ?
          </p>
        </div>

        {/* Footer */}
        <div
          className="
            px-8 py-6
            bg-slate-50
            border-t border-slate-200
            flex justify-end gap-4
          "
        >
          <Button
            variant="secondary"
            onClick={onClose}
          >
            <X size={18} />

            Cancel
          </Button>

          <Button
            variant="danger"
            onClick={() =>
              mutation.mutate(book.id)
            }
          >
            <Trash2 size={18} />

            {mutation.isPending
              ? "Deleting..."
              : "Delete"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DeleteBookModal;