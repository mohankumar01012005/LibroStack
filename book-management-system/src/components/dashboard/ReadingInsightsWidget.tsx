import Card from "../common/Card";

import Skeleton from "../common/Skeleton";

import type { Book } from "../../types/book.types";

interface Props {
  books: Book[];

  loading: boolean;
}

const ReadingInsightsWidget =
  ({
    books,
    loading,
  }: Props) => {
    const averageProgress =
      books.length > 0
        ? Math.round(
            books.reduce(
              (
                acc,
                book
              ) =>
                acc +
                book.progress,
              0
            ) / books.length
          )
        : 0;

    return (
      <Card className="p-6">
        <div className="mb-8">
          <h3
            className="
              text-xl
              font-bold
              text-slate-900
            "
          >
            Reading Insights
          </h3>

          <p className="text-sm text-slate-500 mt-1">
            AI-powered analytics about your reading habits
          </p>
        </div>

        {loading ? (
          <Skeleton className="h-40 w-full" />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div
              className="
                p-6
                rounded-3xl
                bg-blue-50
              "
            >
              <p className="text-sm text-slate-500">
                Average Progress
              </p>

              <h4
                className="
                  text-4xl
                  font-bold
                  text-blue-600
                  mt-3
                "
              >
                {averageProgress}%
              </h4>
            </div>

            <div
              className="
                p-6
                rounded-3xl
                bg-emerald-50
              "
            >
              <p className="text-sm text-slate-500">
                Completed Books
              </p>

              <h4
                className="
                  text-4xl
                  font-bold
                  text-emerald-600
                  mt-3
                "
              >
                {
                  books.filter(
                    (
                      book
                    ) =>
                      book.progress ===
                      100
                  ).length
                }
              </h4>
            </div>

            <div
              className="
                p-6
                rounded-3xl
                bg-purple-50
              "
            >
              <p className="text-sm text-slate-500">
                In Progress
              </p>

              <h4
                className="
                  text-4xl
                  font-bold
                  text-purple-600
                  mt-3
                "
              >
                {
                  books.filter(
                    (
                      book
                    ) =>
                      book.progress >
                        0 &&
                      book.progress <
                        100
                  ).length
                }
              </h4>
            </div>
          </div>
        )}
      </Card>
    );
  };

export default ReadingInsightsWidget;