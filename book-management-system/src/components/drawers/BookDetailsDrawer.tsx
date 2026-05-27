import {
  X,
  Star,
  BookOpen,
  Clock3,
  Layers3,
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";

import type { Book } from "../../types/book.types";

interface Props {
  book: Book | null;

  isOpen: boolean;

  onClose: () => void;
}

const BookDetailsDrawer = ({
  book,
  isOpen,
  onClose,
}: Props) => {
  return (
    <AnimatePresence>
      {isOpen && book && (
        <div className="fixed inset-0 z-[999]">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="
              absolute inset-0
              bg-black/50
              backdrop-blur-md
            "
          />

          {/* Drawer */}
          <motion.div
            initial={{
              x: "100%",
              opacity: 0.8,
            }}
            animate={{
              x: 0,
              opacity: 1,
            }}
            exit={{
              x: "100%",
              opacity: 0.8,
            }}
            transition={{
              type: "spring",
              damping: 28,
              stiffness: 260,
            }}
            className="
              absolute right-0 top-0
              h-full w-full
              w-full sm:w-full sm:max-w-2xl
              bg-white/95
              backdrop-blur-2xl
              shadow-[0_10px_80px_rgba(0,0,0,0.25)]
              overflow-y-auto
              border-l border-white/20
            "
          >
            {/* Header */}
            <div
              className="
                sticky top-0 z-20
                bg-white/80
                backdrop-blur-2xl
                border-b border-slate-200
                px-8 py-6
                flex items-center justify-between
              "
            >
              <div>
                <p className="text-sm text-slate-500 font-medium">
                  Book Details
                </p>

                <h2 className="text-3xl font-bold text-slate-900 mt-1">
                  {book.title}
                </h2>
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

            {/* Content */}
            <div className="p-8">
              {/* Hero */}
              <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-8">
                {/* Cover */}
                <motion.div
                  whileHover={{
                    scale: 1.02,
                  }}
                  className="
                    rounded-[30px]
                    overflow-hidden
                    shadow-[0_10px_40px_rgba(0,0,0,0.18)]
                    border border-slate-200
                    h-[360px]
                  "
                >
                  <img
                    src={book.coverImage}
                    alt={book.title}
                    className="
                      w-full h-full object-cover
                    "
                  />
                </motion.div>

                {/* Metadata */}
                <div className="flex flex-col">
                  {/* Tags */}
                  <div className="flex gap-3 flex-wrap">
                    <span
                      className="
                        px-4 py-2
                        rounded-full
                        bg-blue-50
                        text-blue-600
                        text-sm
                        font-semibold
                      "
                    >
                      {book.genre}
                    </span>

                    {book.isFavorite && (
                      <span
                        className="
                          px-4 py-2
                          rounded-full
                          bg-red-50
                          text-red-500
                          text-sm
                          font-semibold
                          flex items-center gap-2
                        "
                      >
                        <Star
                          size={14}
                          className="fill-red-500"
                        />

                        Favorite
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h1
                    className="
                      text-5xl
                      font-bold
                      text-slate-900
                      leading-tight
                      mt-6
                    "
                  >
                    {book.title}
                  </h1>

                  {/* Author */}
                  <p className="text-xl text-slate-500 mt-4">
                    by{" "}
                    <span className="font-semibold text-blue-600">
                      {book.author}
                    </span>
                  </p>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4 mt-10">
                    {/* Format */}
                    <div
                      className="
                        rounded-3xl
                        bg-gradient-to-br
                        from-slate-50
                        to-slate-100
                        border border-slate-200
                        p-5
                      "
                    >
                      <div className="flex items-center gap-2 text-slate-500 mb-3">
                        <BookOpen size={16} />

                        <span className="text-sm font-medium">
                          Format
                        </span>
                      </div>

                      <p className="font-bold text-slate-900 text-lg">
                        Hardcover
                      </p>
                    </div>

                    {/* Progress */}
                    <div
                      className="
                        rounded-3xl
                        bg-gradient-to-br
                        from-blue-50
                        to-blue-100
                        border border-blue-100
                        p-5
                      "
                    >
                      <div className="flex items-center gap-2 text-blue-500 mb-3">
                        <Clock3 size={16} />

                        <span className="text-sm font-medium">
                          Progress
                        </span>
                      </div>

                      <p className="font-bold text-slate-900 text-lg">
                        {book.progress}%
                      </p>
                    </div>

                    {/* Published */}
                    <div
                      className="
                        rounded-3xl
                        bg-gradient-to-br
                        from-indigo-50
                        to-indigo-100
                        border border-indigo-100
                        p-5
                      "
                    >
                      <div className="flex items-center gap-2 text-indigo-500 mb-3">
                        <Layers3 size={16} />

                        <span className="text-sm font-medium">
                          Published
                        </span>
                      </div>

                      <p className="font-bold text-slate-900 text-lg">
                        {book.publicationYear}
                      </p>
                    </div>
                  </div>

                  {/* Progress */}
                  <div className="mt-10">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-slate-600">
                        Reading Progress
                      </span>

                      <span className="text-sm font-bold text-blue-600">
                        {book.progress}% Completed
                      </span>
                    </div>

                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{
                          width: 0,
                        }}
                        animate={{
                          width: `${book.progress}%`,
                        }}
                        transition={{
                          duration: 0.8,
                        }}
                        className="
                          h-full
                          bg-gradient-to-r
                          from-blue-500
                          to-blue-700
                          rounded-full
                        "
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mt-14">
                <h3 className="text-2xl font-bold text-slate-900 mb-5">
                  Description
                </h3>

                <div
                  className="
                    rounded-[32px]
                    bg-gradient-to-br
                    from-slate-50
                    to-slate-100
                    border border-slate-200
                    p-8
                  "
                >
                  <p
                    className="
                      text-slate-600
                      leading-relaxed
                      text-lg
                    "
                  >
                    {book.description}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default BookDetailsDrawer;