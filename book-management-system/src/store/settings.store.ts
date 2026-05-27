import { create } from "zustand";

import { persist } from "zustand/middleware";

interface SettingsStore {
  name: string;

  email: string;

  notifications: boolean;

  darkMode: boolean;

  privacyProtection: boolean;

  setName: (
    name: string
  ) => void;

  setEmail: (
    email: string
  ) => void;

  toggleNotifications: () => void;

  toggleDarkMode: () => void;

  togglePrivacyProtection: () => void;
}
const storedDarkMode =
  localStorage.getItem(
    "darkMode"
  ) === "true";

if (storedDarkMode) {
  document.documentElement.classList.add(
    "dark"
  );
}
export const useSettingsStore =

  create<SettingsStore>()(
    persist(
      (set, get) => ({
        name: "",

        email: "",

        notifications: true,

darkMode: storedDarkMode,

        privacyProtection: true,

        setName: (
          name
        ) =>
          set({
            name,
          }),

        setEmail: (
          email
        ) =>
          set({
            email,
          }),

        toggleNotifications:
          () =>
            set(
              (state) => ({
                notifications:
                  !state.notifications,
              })
            ),

     toggleDarkMode: () => {
  const current =
    get().darkMode;

  const next = !current;

  if (next) {
    document.documentElement.classList.add(
      "dark"
    );
  } else {
    document.documentElement.classList.remove(
      "dark"
    );
  }

  localStorage.setItem(
    "darkMode",
    JSON.stringify(next)
  );

  set({
    darkMode: next,
  });
},

        togglePrivacyProtection:
          () =>
            set(
              (state) => ({
                privacyProtection:
                  !state.privacyProtection,
              })
            ),
      }),
      {
        name:
          "librostack-settings-storage",
      }
    )
  );