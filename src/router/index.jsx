import { createBrowserRouter, redirect } from "react-router";
// import about from "../pages/about/about";
// import home from "../pages/home/home";
import PublicLayout from "../layouts/PublicLayout";
import ProtectedLayout from "../layouts/ProtectedLayout";
import http from "../utils/http";

const router = createBrowserRouter([
  {
    id: "root-user",
    loader: async () => {
      const token = localStorage.getItem("paw2-auth");

      if (!token) {
        throw redirect("/");
      }

      const currentUser = localStorage.getItem("paw2-user");
    
      return { token, currentUser: JSON.parse(currentUser) };
    },
    Component: ProtectedLayout,
    children: [
      {
        path: "/home",
        loader: async() => {
            const response = await http.get('/fakultas')

            console.log(response.data)

            return response.data.data
        },
        lazy: async () => {
          const module = await import("../pages/home/home");

          return {
            Component: module.default,
          };
        },
      },
    ],
  },
  {
    path: "/",
    Component: PublicLayout,
    children: [
    {
      index: true,
        lazy: async () => {
          const module = await import("../pages/login/login");
          return { Component: module.default };
        },
      },
      {
        path: "/about",
        lazy: async () => {
          const module = await import("../pages/about/about");

          return {
            Component: module.default,
          };
        },
      },
      {
        path: "/register",
        lazy: async () => {
          const module = await import("../pages/register/Register");

          return {
            Component: module.default,
          };
        },
      },
    ],
  },
]);

export default router;
