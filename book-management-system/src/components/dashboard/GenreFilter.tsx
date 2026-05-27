interface Props {
  genres: string[];

  selectedGenre: string;

  onSelect: (
    genre: string
  ) => void;
}

const GenreFilter = ({
  genres,
  selectedGenre,
  onSelect,
}: Props) => {
  return (
    <div className="flex flex-wrap gap-3">
      <button
        onClick={() =>
          onSelect("All")
        }
        className={`
          px-5 py-2 rounded-full
          text-sm font-medium
          transition-all
          ${
            selectedGenre === "All"
              ? "bg-blue-600 text-white shadow-lg"
              : "bg-white border border-slate-200 text-slate-600"
          }
        `}
      >
        All
      </button>

      {genres.map((genre) => (
        <button
          key={genre}
          onClick={() =>
            onSelect(genre)
          }
          className={`
            px-5 py-2 rounded-full
            text-sm font-medium
            transition-all
            ${
              selectedGenre === genre
                ? "bg-blue-600 text-white shadow-lg"
                : "bg-white border border-slate-200 text-slate-600"
            }
          `}
        >
          {genre}
        </button>
      ))}
    </div>
  );
};

export default GenreFilter;