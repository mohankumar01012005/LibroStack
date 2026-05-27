import { create } from "zustand";

import { persist } from "zustand/middleware";

const initialDarkMode =
  localStorage.getItem(
    "darkMode"
  ) === "true";

if (initialDarkMode) {
  document.documentElement.classList.add(
    "dark"
  );
} else {
  document.documentElement.classList.remove(
    "dark"
  );
}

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

export const useSettingsStore =
  create<SettingsStore>()(
    persist(
      (set, get) => ({
        name: "",

        email: "",

        notifications: true,

        darkMode:
          initialDarkMode,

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

        toggleDarkMode:
          () => {
            const next =
              !get().darkMode;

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
              JSON.stringify(
                next
              )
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