import Card from "../common/Card";

import type { Book } from "../../types/book.types";

interface Props {
  books: Book[];
}

const GenreAnalyticsWidget =
  ({ books }: Props) => {
    const genreMap =
      books.reduce(
        (acc, book) => {
          acc[book.genre] =
            (acc[
              book.genre
            ] || 0) + 1;

          return acc;
        },
        {} as Record<
          string,
          number
        >
      );

    const genres =
      Object.entries(
        genreMap
      );

    return (
      <Card className="p-6">
        <div className="mb-6">
          <h3
            className="
              text-xl
              font-bold
              text-slate-900
            "
          >
            Genre Analytics
          </h3>

          <p className="text-sm text-slate-500 mt-1">
            Distribution of your reading interests
          </p>
        </div>

        <div className="space-y-4">
          {genres.map(
            ([genre, count]) => (
              <div
                key={genre}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-700">
                    {genre}
                  </span>

                  <span className="text-sm text-slate-500">
                    {count}
                  </span>
                </div>

                <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="
                      h-full
                      bg-blue-600
                      rounded-full
                    "
                    style={{
                      width: `${
                        (count /
                          books.length) *
                        100
                      }%`,
                    }}
                  />
                </div>
              </div>
            )
          )}
        </div>
      </Card>
    );
  };

export default GenreAnalyticsWidget;