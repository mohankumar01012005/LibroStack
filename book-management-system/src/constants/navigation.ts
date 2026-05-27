import {
  LayoutDashboard,
  BookOpen,
  Library,
  Heart,
  BarChart3,
  History,
  Settings,
  HelpCircle,
} from "lucide-react";

export const navigationItems = [
  {
    label: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    label: "My Library",
    path: "/library",
    icon: BookOpen,
  },
  {
    label: "Collections",
    path: "/collections",
    icon: Library,
  },
  {
    label: "Favorites",
    path: "/favorites",
    icon: Heart,
  },
  {
    label: "Analytics",
    path: "/analytics",
    icon: BarChart3,
  },
  {
    label: "Recently Viewed",
    path: "/recently-viewed",
    icon: History,
  },
];

export const bottomNavigationItems = [
  {
    label: "Settings",
    path: "/settings",
    icon: Settings,
  },
  {
    label: "Help",
    path: "/help",
    icon: HelpCircle,
  },
];