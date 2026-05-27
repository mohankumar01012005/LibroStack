import {
  Bell,
  Moon,
  Shield,
  Save,
} from "lucide-react";

import toast from "react-hot-toast";

import AppShell from "../components/layout/AppShell";

import PageHeader from "../components/common/PageHeader";

import Card from "../components/common/Card";

import Button from "../components/common/Button";

import { useSettingsStore } from "../store/settings.store";

const SettingsPage = () => {
  const {
    name,
    email,
    notifications,
    darkMode,
    privacyProtection,
    setName,
    setEmail,
    toggleNotifications,
    toggleDarkMode,
    togglePrivacyProtection,
  } = useSettingsStore();

  const handleSave = () => {
    toast.success(
      "Settings saved successfully"
    );
  };

  return (
    <AppShell>
      <div className="space-y-8">
        <PageHeader
          title="Settings"
          description="Manage your workspace preferences and account."
        />

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* PROFILE */}
          <Card
            className="
              p-8
              bg-white
              dark:bg-slate-950
              border-slate-200
              dark:border-slate-800
            "
          >
            <div className="flex items-center justify-between">
              <h3
                className="
                  text-2xl
                  font-bold
                  text-slate-900
                  dark:text-white
                "
              >
                Profile Settings
              </h3>

              <div
                className="
                  w-14
                  h-14
                  rounded-2xl
                  bg-blue-50
                  dark:bg-blue-500/10
                  flex
                  items-center
                  justify-center
                "
              >
                <Save className="text-blue-600 dark:text-blue-400" />
              </div>
            </div>

            <div className="space-y-6 mt-8">
              <div>
                <label
                  className="
                    text-sm
                    font-medium
                    text-slate-700
                    dark:text-slate-300
                  "
                >
                  Full Name
                </label>

                <input
                  value={name}
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                  placeholder="Your name"
                  className="
                    w-full
                    h-14
                    rounded-2xl
                    border
                    border-slate-200
                    dark:border-slate-700
                    bg-white
                    dark:bg-slate-900
                    px-5
                    mt-2
                    outline-none
                    focus:ring-2
                    focus:ring-blue-500
                    text-slate-900
                    dark:text-white
                    placeholder:text-slate-400
                    dark:placeholder:text-slate-500
                    transition-all
                  "
                />
              </div>

              <div>
                <label
                  className="
                    text-sm
                    font-medium
                    text-slate-700
                    dark:text-slate-300
                  "
                >
                  Email Address
                </label>

                <input
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  placeholder="Email address"
                  className="
                    w-full
                    h-14
                    rounded-2xl
                    border
                    border-slate-200
                    dark:border-slate-700
                    bg-white
                    dark:bg-slate-900
                    px-5
                    mt-2
                    outline-none
                    focus:ring-2
                    focus:ring-blue-500
                    text-slate-900
                    dark:text-white
                    placeholder:text-slate-400
                    dark:placeholder:text-slate-500
                    transition-all
                  "
                />
              </div>

              <Button
                onClick={handleSave}
                className="w-full mt-2"
              >
                Save Changes
              </Button>
            </div>
          </Card>

          {/* PREFERENCES */}
          <Card
            className="
              p-8
              bg-white
              dark:bg-slate-950
              border-slate-200
              dark:border-slate-800
            "
          >
            <h3
              className="
                text-2xl
                font-bold
                text-slate-900
                dark:text-white
              "
            >
              Preferences
            </h3>

            <div className="space-y-8 mt-8">
              {/* Notifications */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div
                    className="
                      w-14
                      h-14
                      rounded-2xl
                      bg-blue-50
                      dark:bg-blue-500/10
                      flex
                      items-center
                      justify-center
                    "
                  >
                    <Bell className="text-blue-600 dark:text-blue-400" />
                  </div>

                  <div>
                    <p
                      className="
                        font-semibold
                        text-slate-900
                        dark:text-white
                      "
                    >
                      Notifications
                    </p>

                    <p
                      className="
                        text-sm
                        text-slate-500
                        dark:text-slate-400
                      "
                    >
                      Receive updates and alerts
                    </p>
                  </div>
                </div>

                <input
                  type="checkbox"
                  checked={notifications}
                  onChange={toggleNotifications}
                  className="w-5 h-5"
                />
              </div>

              {/* Dark Mode */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div
                    className="
                      w-14
                      h-14
                      rounded-2xl
                      bg-purple-50
                      dark:bg-purple-500/10
                      flex
                      items-center
                      justify-center
                    "
                  >
                    <Moon className="text-purple-600 dark:text-purple-400" />
                  </div>

                  <div>
                    <p
                      className="
                        font-semibold
                        text-slate-900
                        dark:text-white
                      "
                    >
                      Dark Mode
                    </p>

                    <p
                      className="
                        text-sm
                        text-slate-500
                        dark:text-slate-400
                      "
                    >
                      Enable dark theme
                    </p>
                  </div>
                </div>

                <input
                  type="checkbox"
                  checked={darkMode}
                  onChange={toggleDarkMode}
                  className="w-5 h-5"
                />
              </div>

              {/* Privacy */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div
                    className="
                      w-14
                      h-14
                      rounded-2xl
                      bg-emerald-50
                      dark:bg-emerald-500/10
                      flex
                      items-center
                      justify-center
                    "
                  >
                    <Shield className="text-emerald-600 dark:text-emerald-400" />
                  </div>

                  <div>
                    <p
                      className="
                        font-semibold
                        text-slate-900
                        dark:text-white
                      "
                    >
                      Privacy Protection
                    </p>

                    <p
                      className="
                        text-sm
                        text-slate-500
                        dark:text-slate-400
                      "
                    >
                      Protect your account activity
                    </p>
                  </div>
                </div>

                <input
                  type="checkbox"
                  checked={privacyProtection}
                  onChange={togglePrivacyProtection}
                  className="w-5 h-5"
                />
              </div>
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
};

export default SettingsPage;