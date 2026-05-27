import { Heart } from "lucide-react";

import Card from "../common/Card";

import { useBooksStore } from "../../store/books.store";

const FavoriteBooksWidget =
  () => {
    const favorites =
      useBooksStore(
        (state) =>
          state.favorites
      );

    return (
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3
              className="
                text-xl
                font-bold
                text-slate-900
              "
            >
              Favorites
            </h3>

            <p className="text-slate-500 text-sm mt-1">
              Your favorite reads
            </p>
          </div>

          <div
            className="
              w-12 h-12
              rounded-2xl
              bg-red-50
              flex items-center justify-center
            "
          >
            <Heart className="text-red-500" />
          </div>
        </div>

        <div className="space-y-4">
          {favorites.length ===
          0 ? (
            <div
              className="
                text-sm
                text-slate-500
                py-10
                text-center
              "
            >
              No favorites added yet.
            </div>
          ) : (
            favorites.map(
              (book) => (
                <div
                  key={book.id}
                  className="
                    flex items-center gap-4
                  "
                >
                  <img
                    src={
                      book.coverImage
                    }
                    alt={
                      book.title
                    }
                    className="
                      w-14 h-20
                      rounded-xl
                      object-cover
                    "
                  />

                  <div className="flex-1">
                    <h4
                      className="
                        font-semibold
                        text-slate-900
                        line-clamp-1
                      "
                    >
                      {book.title}
                    </h4>

                    <p className="text-sm text-slate-500 mt-1">
                      {book.author}
                    </p>
                  </div>
                </div>
              )
            )
          )}
        </div>
      </Card>
    );
  };

export default FavoriteBooksWidget;