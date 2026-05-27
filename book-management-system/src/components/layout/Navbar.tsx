import {
  Bell,
  Search,
  Moon,
  SlidersHorizontal,
} from "lucide-react";
import { useSettingsStore } from "../../store/settings.store";
const Navbar = () => {
  const { darkMode, toggleDarkMode } =
  useSettingsStore();
  return (
    <header
      className="
        h-16
        border-b
        border-slate-200
        dark:border-slate-800
        bg-white/80
        dark:bg-slate-950/80
        backdrop-blur-xl
        flex
        items-center
        justify-between
        px-8
        sticky
        top-0
        z-40
        transition-colors
      "
    >
      {/* Search */}
      <div className="relative w-full max-w-md">
        <Search
          size={18}
          className="
            absolute
            left-4
            top-1/2
            -translate-y-1/2
            text-slate-400
          "
        />

        <input
          type="text"
          placeholder="Search books, authors, genres..."
          className="
            w-full
            bg-slate-100
            dark:bg-slate-900
            border
            border-slate-200
            dark:border-slate-800
            rounded-2xl
            py-3
            pl-11
            pr-4
            outline-none
            focus:ring-2
            focus:ring-blue-500/20
            focus:border-blue-500
            transition-all
            text-sm
            text-slate-900
            dark:text-white
            placeholder:text-slate-400
            dark:placeholder:text-slate-500
          "
        />
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 ml-6">
        <button
          className="
            p-3
            rounded-2xl
            hover:bg-slate-100
            dark:hover:bg-slate-900
            transition-all
          "
        >
          <SlidersHorizontal
            size={18}
            className="
              text-slate-600
              dark:text-slate-400
            "
          />
        </button>

        <button
          className="
            p-3
            rounded-2xl
            hover:bg-slate-100
            dark:hover:bg-slate-900
            transition-all
            relative
          "
        >
          <Bell
            size={18}
            className="
              text-slate-600
              dark:text-slate-400
            "
          />

          <span
            className="
              absolute
              top-2
              right-2
              w-2
              h-2
              bg-red-500
              rounded-full
            "
          />
        </button>

        <button
  onClick={toggleDarkMode}
  className={`
    p-3
    rounded-2xl
    transition-all

    ${
      darkMode
        ? "bg-slate-800 hover:bg-slate-700"
        : "hover:bg-slate-100"
    }
  `}
>
  <Moon
    size={18}
    className={`
      transition-colors

      ${
        darkMode
          ? "text-yellow-400"
          : "text-slate-600"
      }
    `}
  />
</button>

        <img
          src="https://i.pravatar.cc/100"
          alt="profile"
          className="
            w-10
            h-10
            rounded-full
            object-cover
            border
            border-slate-200
            dark:border-slate-700
          "
        />
      </div>
    </header>
  );
};

export default Navbar;