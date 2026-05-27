import { useQuery } from "@tanstack/react-query";

import AppShell from "../components/layout/AppShell";

import PageHeader from "../components/common/PageHeader";

import Card from "../components/common/Card";

import { booksService } from "../services/books.service";

const AnalyticsPage = () => {
  const {
    data: books = [],
  } = useQuery({
    queryKey: ["books"],

    queryFn:
      booksService.getBooks,
  });

  const averageProgress =
    books.length > 0
      ? Math.round(
          books.reduce(
            (acc, book) =>
              acc +
              book.progress,
            0
          ) / books.length
        )
      : 0;

  const completedBooks =
    books.filter(
      (book) =>
        book.progress === 100
    ).length;

  const favoriteBooks =
    books.filter(
      (book) =>
        book.isFavorite
    ).length;

  return (
    <AppShell>
      <div className="space-y-8">
        <PageHeader
          title="Analytics"
          description="Track your reading performance and engagement."
        />

        {/* TOP CARDS */}
        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            xl:grid-cols-4
            gap-6
          "
        >
          <Card className="p-6 bg-blue-50">
            <p className="text-slate-500 text-sm">
              Avg. Progress
            </p>

            <h3
              className="
                text-5xl
                font-bold
                text-blue-600
                mt-4
              "
            >
              {averageProgress}%
            </h3>
          </Card>

          <Card className="p-6 bg-emerald-50">
            <p className="text-slate-500 text-sm">
              Completed
            </p>

            <h3
              className="
                text-5xl
                font-bold
                text-emerald-600
                mt-4
              "
            >
              {completedBooks}
            </h3>
          </Card>

          <Card className="p-6 bg-pink-50">
            <p className="text-slate-500 text-sm">
              Favorites
            </p>

            <h3
              className="
                text-5xl
                font-bold
                text-pink-600
                mt-4
              "
            >
              {favoriteBooks}
            </h3>
          </Card>

          <Card className="p-6 bg-purple-50">
            <p className="text-slate-500 text-sm">
              Total Library
            </p>

            <h3
              className="
                text-5xl
                font-bold
                text-purple-600
                mt-4
              "
            >
              {books.length}
            </h3>
          </Card>
        </div>

        {/* INSIGHTS */}
        <Card className="p-8">
          <h3
            className="
              text-2xl
              font-bold
              text-slate-900
            "
          >
            Reading Performance
          </h3>

          <p className="text-slate-500 mt-2">
            AI-generated insights about your reading habits.
          </p>

          <div
            className="
              mt-8
              grid
              grid-cols-1
              md:grid-cols-3
              gap-6
            "
          >
            <div
              className="
                rounded-3xl
                p-6
                bg-slate-50
              "
            >
              <h4 className="font-semibold text-slate-900">
                Consistency
              </h4>

              <p className="text-slate-500 text-sm mt-2 leading-relaxed">
                You are maintaining a healthy reading pace across multiple genres.
              </p>
            </div>

            <div
              className="
                rounded-3xl
                p-6
                bg-slate-50
              "
            >
              <h4 className="font-semibold text-slate-900">
                Productivity
              </h4>

              <p className="text-slate-500 text-sm mt-2 leading-relaxed">
                Your average progress indicates strong engagement with active reads.
              </p>
            </div>

            <div
              className="
                rounded-3xl
                p-6
                bg-slate-50
              "
            >
              <h4 className="font-semibold text-slate-900">
                Recommendations
              </h4>

              <p className="text-slate-500 text-sm mt-2 leading-relaxed">
                Consider exploring more diverse genres to improve reading variety.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  );
};

export default AnalyticsPage;