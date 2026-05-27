import { useQuery } from "@tanstack/react-query";

import AppShell from "../components/layout/AppShell";

import PageHeader from "../components/common/PageHeader";

import DashboardStats from "../components/dashboard/DashboardStats";

import RecentlyViewedWidget from "../components/dashboard/RecentlyViewedWidget";

import FavoriteBooksWidget from "../components/dashboard/FavoriteBooksWidget";

import GenreAnalyticsWidget from "../components/dashboard/GenreAnalyticsWidget";

import ReadingInsightsWidget from "../components/dashboard/ReadingInsightsWidget";

import { booksService } from "../services/books.service";

const DashboardPage = () => {
  const {
    data: books = [],
    isLoading,
  } = useQuery({
    queryKey: ["books"],

    queryFn:
      booksService.getBooks,
  });

  return (
    <AppShell>
      <div className="space-y-8">
        <PageHeader
          title="Dashboard"
          description="Monitor your reading habits, collections, and personal insights."
        />

        {/* STATS */}
        <DashboardStats
          books={books}
        />

        {/* MAIN GRID */}
        <div
          className="
            grid
            grid-cols-1
            xl:grid-cols-3
            gap-6
          "
        >
          {/* LEFT */}
          <div
            className="
              xl:col-span-2
              space-y-6
            "
          >
            <ReadingInsightsWidget
              books={books}
              loading={
                isLoading
              }
            />

            <RecentlyViewedWidget />
          </div>

          {/* RIGHT */}
          <div className="space-y-6">
            <FavoriteBooksWidget />

            <GenreAnalyticsWidget
              books={books}
            />
          </div>
        </div>
      </div>
    </AppShell>
  );
};

export default DashboardPage;