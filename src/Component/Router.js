import { createBrowserRouter } from "react-router";
import Root from "./Root";
import Home from "./Home";
import Sidbar from "./Sidbar";
import Login from "./Login";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        path: "/home",
        Component: Home,
      },
      {
        path: "/sidbar",
        Component: Sidbar,
      },
      {
        path: "/login",
        Component:Login
      },
    ],
  },
]);