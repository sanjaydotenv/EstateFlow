import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import MainLayout from "./components/layout/MainLayout";

import Home from "./pages/Home";
import PropertyDetails from "./pages/PropertyDetails";
import PropertyListings from "./pages/PropertyListings";
import Contact from "./pages/Contact";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "properties",
        element: <PropertyListings />,
      },
      {
        path: "properties/:id",
        element: <PropertyDetails />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
