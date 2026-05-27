import { Search } from "lucide-react";

interface Props {
  value: string;

  onChange: (
    value: string
  ) => void;
}

const SearchBar = ({
  value,
  onChange,
}: Props) => {
  return (
    <div
      className="
        flex items-center gap-3
        bg-white
        border border-slate-200
        rounded-2xl
        px-5 h-14
        shadow-sm
      "
    >
      <Search
        size={20}
        className="text-slate-400"
      />

      <input
        value={value}
        onChange={(e) =>
          onChange(e.target.value)
        }
        placeholder="Search books, authors, genres..."
        className="
          flex-1
          bg-transparent
          outline-none
          text-slate-700
        "
      />
    </div>
  );
};

export default SearchBar;