import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";
import Home from "../pages/home/Home";
import About from "../pages/about/About";
import { ScrollToTop } from "../components/common";

const router = createBrowserRouter([
  {
    element: (
      <>
        <ScrollToTop />
        <Outlet />
      </>
    ),
    children: [
      {
        path: "/",
        element: <MainLayout />,
        children: [
          { index: true, element: <Home /> },
          { path: "about", element: <About /> },
        ],
      },
      { path: "*", element: <Home /> },
    ],
  },
]);

export default function Router() {
  return <RouterProvider router={router} />;
}