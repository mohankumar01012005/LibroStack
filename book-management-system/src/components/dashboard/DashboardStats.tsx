import {
  BookOpen,
  Star,
  TrendingUp,
  Layers3,
} from "lucide-react";

import StatsCard from "./StatsCard";

import type { Book } from "../../types/book.types";

interface Props {
  books: Book[];
}

const DashboardStats = ({
  books,
}: Props) => {
  const totalBooks =
    books.length;

  const favoriteBooks =
    books.filter(
      (book) => book.isFavorite
    ).length;

  const averageProgress =
    books.length > 0
      ? Math.round(
          books.reduce(
            (acc, book) =>
              acc + book.progress,
            0
          ) / books.length
        )
      : 0;

  const totalGenres =
    new Set(
      books.map(
        (book) => book.genre
      )
    ).size;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      <StatsCard
        title="Total Books"
        value={totalBooks}
        icon={<BookOpen />}
        gradient="bg-gradient-to-br from-blue-600 to-blue-800"
      />

      <StatsCard
        title="Favorites"
        value={favoriteBooks}
        icon={<Star />}
        gradient="bg-gradient-to-br from-pink-500 to-rose-600"
      />

      <StatsCard
        title="Avg. Progress"
        value={`${averageProgress}%`}
        icon={<TrendingUp />}
        gradient="bg-gradient-to-br from-emerald-500 to-green-700"
      />

      <StatsCard
        title="Genres"
        value={totalGenres}
        icon={<Layers3 />}
        gradient="bg-gradient-to-br from-indigo-500 to-violet-700"
      />
    </div>
  );
};

export default DashboardStats;