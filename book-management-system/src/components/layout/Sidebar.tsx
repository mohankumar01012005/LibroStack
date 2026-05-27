import { NavLink } from "react-router-dom";

import {
  LogOut,
  
} from "lucide-react";

import {
  navigationItems,
  bottomNavigationItems,
} from "../../constants/navigation";
import {
  useEffect,
  useRef,
  useState,
} from "react";

import ProfileDropdown from "../profile/ProfileDropdown";


const Sidebar = () => {

  const [isProfileOpen, setIsProfileOpen] =
  useState(false);

const profileRef =
  useRef<HTMLDivElement>(null);

  useEffect(() => {
  const handleClickOutside = (
    event: MouseEvent
  ) => {
    if (
      profileRef.current &&
      !profileRef.current.contains(
        event.target as Node
      )
    ) {
      setIsProfileOpen(false);
    }
  };

  document.addEventListener(
    "mousedown",
    handleClickOutside
  );

  return () => {
    document.removeEventListener(
      "mousedown",
      handleClickOutside
    );
  };
}, []);
  return (
    <aside
      className="
        hidden
        md:flex
        flex-col
        w-70
        h-screen
        fixed
        left-0
        top-0
        border-r
        border-slate-200
        dark:border-slate-800
        bg-white
        dark:bg-slate-950
        z-50
        transition-colors
        duration-300
      "
    >
      <div
  className="
    flex
    flex-col
    h-full
    px-4
    py-6
    overflow-visible
  "
>
        {/* Logo */}
        <div className="mb-10 px-3">
          <h1 className="text-3xl font-bold text-blue-600">
            LibroStack
          </h1>

          <p
            className="
              text-sm
              text-slate-500
              dark:text-slate-400
              mt-1
            "
          >
            Premium Library Workspace
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.label}
                to={item.path}
                className={({ isActive }) =>
                  `
                    flex
                    items-center
                    gap-3
                    px-4
                    py-3
                    rounded-2xl
                    transition-all
                    duration-200

                    ${
                      isActive
                        ? "bg-blue-50 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 font-semibold"
                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900"
                    }
                  `
                }
              >
                <Icon size={20} />

                <span className="text-sm">
                  {item.label}
                </span>
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom */}
        <div
          className="
            space-y-1
            pt-6
            border-t
            border-slate-200
            dark:border-slate-800
          "
        >
          {bottomNavigationItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.label}
                to={item.path}
                className="
                  flex
                  items-center
                  gap-3
                  px-4
                  py-3
                  rounded-2xl
                  text-slate-600
                  dark:text-slate-400
                  hover:bg-slate-100
                  dark:hover:bg-slate-900
                  transition-all
                "
              >
                <Icon size={20} />

                <span className="text-sm">
                  {item.label}
                </span>
              </NavLink>
            );
          })}



          {/* Profile */}
<div

 className="
 
  flex
  items-center
  justify-between
  mt-6
  px-3
  relative
  overflow-visible
"
  ref={profileRef}
>
  <button
    onClick={() =>
      setIsProfileOpen(
        !isProfileOpen
      )
    }
    className="
      flex
      items-center
      gap-3
      flex-1
      text-left
      cursor-pointer
    "
  >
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

    <div>
      <p
        className="
          text-sm
          font-medium
          text-slate-800
          dark:text-white
        "
      >
        Alex Rivera
      </p>

      <p
        className="
          text-xs
          text-slate-500
          dark:text-slate-400
        "
      >
        Product Reader
      </p>
    </div>
  </button>

  <button
    className="
      text-slate-500
      dark:text-slate-400
      hover:text-red-500
      transition-all
    "
  >
    <LogOut size={18} />
  </button>

  <ProfileDropdown
    isOpen={isProfileOpen}
    onClose={() =>
      setIsProfileOpen(false)
    }
  />
</div>

          
          </div>
        </div>
      
    </aside>
  );
};

export default Sidebar;