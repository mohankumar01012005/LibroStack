import { Clock3 } from "lucide-react";

import Card from "../common/Card";

import { useBooksStore } from "../../store/books.store";

const RecentlyViewedWidget =
  () => {
    const recentlyViewed =
      useBooksStore(
        (state) =>
          state.recentlyViewed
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
              Recently Viewed
            </h3>

            <p className="text-slate-500 text-sm mt-1">
              Your latest reading activity
            </p>
          </div>

          <div
            className="
              w-12 h-12
              rounded-2xl
              bg-blue-50
              flex items-center justify-center
            "
          >
            <Clock3 className="text-blue-600" />
          </div>
        </div>

        <div className="space-y-4">
          {recentlyViewed.length ===
          0 ? (
            <div
              className="
                text-sm
                text-slate-500
                py-10
                text-center
              "
            >
              No recently viewed books yet.
            </div>
          ) : (
            recentlyViewed.map(
              (book) => (
                <div
                  key={book.id}
                  className="
                    flex items-center gap-4
                    p-3
                    rounded-2xl
                    hover:bg-slate-50
                    transition-all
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
                      object-cover
                      rounded-xl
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

                    <div className="mt-2 h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="
                          h-full
                          bg-blue-600
                          rounded-full
                        "
                        style={{
                          width: `${book.progress}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              )
            )
          )}
        </div>
      </Card>
    );
  };

export default RecentlyViewedWidget;