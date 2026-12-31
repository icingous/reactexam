import { createBrowserRouter } from "react-router";
import MoviesPage from "../pages/MoviesPage";
import MainLayout from "../layouts/MainLayout";
import MoviePage from "../pages/MoviePage";
// import { redirect } from "react-router";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <MoviesPage />,
      },
      {
        path: "movie/:id",
        element: <MoviePage />,
      },
      {
        path: "*",
        element: <MoviesPage />,
      },
    ],
  },
]);

export default router;
