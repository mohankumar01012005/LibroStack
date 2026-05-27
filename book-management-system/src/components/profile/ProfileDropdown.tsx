import {
  Settings,
  LogOut,
  Moon,
  Sun,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

import { Link } from "react-router-dom";

import { useSettingsStore } from "../../store/settings.store";
import { useState } from "react";

import { useNavigate } from "react-router-dom";

import toast from "react-hot-toast";

import LogoutModal from "../modals/LogoutModal";
interface Props {
  isOpen: boolean;

  onClose: () => void;
}

const ProfileDropdown = ({
  isOpen,
  onClose,
}: Props) => {
  const {
    name,
    email,
    darkMode,
    toggleDarkMode,
  } = useSettingsStore();


  const navigate = useNavigate();

const [isLogoutOpen, setIsLogoutOpen] =
  useState(false);

  const handleLogout = () => {
  localStorage.removeItem(
    "darkMode"
  );

  document.documentElement.classList.remove(
    "dark"
  );

  toast.success(
    "Logged out successfully"
  );

  setIsLogoutOpen(false);

  onClose();

  navigate("/");
};
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{
            opacity: 0,
            y: -10,
            scale: 0.96,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            y: -10,
            scale: 0.96,
          }}
          transition={{
            duration: 0.18,
          }}
        className="
  absolute
  left-0
  bottom-16

  w-80

  rounded-3xl
  border
  border-slate-200
  dark:border-slate-800

  bg-white
  dark:bg-slate-950

  shadow-2xl

  overflow-hidden

  z-999
"
        >
          {/* Header */}
          <div
            className="
              p-5
              border-b
              border-slate-200
              dark:border-slate-800
            "
          >
            <div className="flex items-center gap-4">
              <img
                src="https://i.pravatar.cc/100"
                alt="profile"
                className="
                  w-14
                  h-14
                  rounded-full
                  object-cover
                "
              />

              <div>
                <h3
                  className="
                    font-semibold
                    text-slate-900
                    dark:text-white
                  "
                >
                  {name ||
                    "Alex Rivera"}
                </h3>

                <p
                  className="
                    text-sm
                    text-slate-500
                    dark:text-slate-400
                  "
                >
                  {email ||
                    "alex@example.com"}
                </p>
              </div>
            </div>
          </div>

          {/* Menu */}
          <div className="p-3">
            {/* Settings */}
            <Link
              to="/settings"
              onClick={onClose}
              className="
                flex
                items-center
                gap-3
                px-4
                py-3
                rounded-2xl
                text-slate-700
                dark:text-slate-300
                hover:bg-slate-100
                dark:hover:bg-slate-900
                transition-all
              "
            >
              <Settings size={18} />

              <span>
                Account Settings
              </span>
            </Link>

            {/* Theme */}
            <button
              onClick={
                toggleDarkMode
              }
              className="
                w-full
                flex
                items-center
                justify-between
                px-4
                py-3
                rounded-2xl
                text-slate-700
                dark:text-slate-300
                hover:bg-slate-100
                dark:hover:bg-slate-900
                transition-all
              "
            >
              <div className="flex items-center gap-3">
                {darkMode ? (
                  <Moon
                    size={18}
                  />
                ) : (
                  <Sun
                    size={18}
                  />
                )}

                <span>
                  {darkMode
                    ? "Dark Mode"
                    : "Light Mode"}
                </span>
              </div>

              <div
                className={`
                  w-11
                  h-6
                  rounded-full
                  transition-all
                  relative

                  ${
                    darkMode
                      ? "bg-blue-600"
                      : "bg-slate-300"
                  }
                `}
              >
                <div
                  className={`
                    absolute
                    top-1
                    w-4
                    h-4
                    rounded-full
                    bg-white
                    transition-all

                    ${
                      darkMode
                        ? "left-6"
                        : "left-1"
                    }
                  `}
                />
              </div>
            </button>

            {/* Logout */}
          <button
  onClick={() =>
    setIsLogoutOpen(true)
  }
  className="
    w-full
    flex
    items-center
    gap-3
    px-4
    py-3
    rounded-2xl
    text-red-500
    hover:bg-red-50
    dark:hover:bg-red-500/10
    transition-all
    cursor-pointer
  "
>
  <LogOut size={18} />

  <span>Logout</span>
</button>
          </div>
        </motion.div>
      )}

      <LogoutModal
  isOpen={isLogoutOpen}
  onClose={() =>
    setIsLogoutOpen(false)
  }
  onConfirm={handleLogout}
/>
    </AnimatePresence>
  );
};

export default ProfileDropdown;