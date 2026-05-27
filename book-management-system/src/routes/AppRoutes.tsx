import { createBrowserRouter } from "react-router-dom";

import DashboardPage from "../pages/DashboardPage";
import LibraryPage from "../pages/LibraryPage";
import AnalyticsPage from "../pages/AnalyticsPage";
import CollectionsPage from "../pages/CollectionsPage";
import FavoritesPage from "../pages/FavoritesPage";
import SettingsPage from "../pages/SettingsPage";
import HelpPage from "../pages/HelpPage";

import RecentlyViewedPage from "../pages/RecentlyViewedPage";




import NotFoundPage from "../pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <DashboardPage />,
  },

  {
    path: "/library",
    element: <LibraryPage />,
  },

  {
    path: "/analytics",
    element: <AnalyticsPage />,
  },

  {
    path: "/collections",
    element: <CollectionsPage />,
  },

  {
    path: "/favorites",
    element: <FavoritesPage />,
  },

  {
    path: "/settings",
    element: <SettingsPage />,
  },

  {
    path: "/help",
    element: <HelpPage />,
  },

  {
    path: "*",
    element: <NotFoundPage />,
  },
  {
  path: "/dashboard",
  element: <DashboardPage />,
},

{
  path: "/favorites",
  element: <FavoritesPage />,
},

{
  path: "/recently-viewed",
  element: <RecentlyViewedPage />,
},

{
  path: "/collections",
  element: <CollectionsPage />,
},
{
  path: "/analytics",
  element: <AnalyticsPage />,
},

{
  path: "/settings",
  element: <SettingsPage />,
},

{
  path: "/help",
  element: <HelpPage />,
},
]);