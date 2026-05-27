import AppShell from "../components/layout/AppShell";

import PageHeader from "../components/common/PageHeader";

import EmptyState from "../components/common/EmptyState";

import BookCard from "../components/books/BookCard";

import { useBooksStore } from "../store/books.store";

const RecentlyViewedPage =
  () => {
    const recentlyViewed =
      useBooksStore(
        (state) =>
          state.recentlyViewed
      );

    return (
      <AppShell>
        <div className="space-y-8">
          <PageHeader
            title="Recently Viewed"
            description="Continue where you left off."
          />

          {recentlyViewed.length ===
          0 ? (
            <EmptyState
              title="No recent activity"
              description="Recently viewed books will appear here."
            />
          ) : (
            <div
              className="
                grid
                grid-cols-1
                sm:grid-cols-2
                2xl:grid-cols-4
                gap-6
              "
            >
              {recentlyViewed.map(
                (book) => (
                  <BookCard
                    key={book.id}
                    book={book}
                    onView={() => {}}
                    onEdit={() => {}}
                    onDelete={() => {}}
                  />
                )
              )}
            </div>
          )}
        </div>
      </AppShell>
    );
  };

export default RecentlyViewedPage;