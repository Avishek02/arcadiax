import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./styles/globals.css";
import App from "./App";
import Home from "./routes/Home";
import Login from "./routes/Login";
import Register from "./routes/Register";
import GameDetails from "./routes/GameDetails";
import ForgotPassword from "./routes/ForgotPassword";
import MyProfile from "./routes/MyProfile";
import UpdateProfile from "./routes/UpdateProfile";
import Community from "./routes/Community";
import NotFound from "./routes/NotFound";
import AuthProvider from "./context/AuthProvider";
import Menu from "./routes/Menu";


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "forgot-password", element: <ForgotPassword /> },
      { path: "my-profile", element: <MyProfile /> },
      { path: "update-profile", element: <UpdateProfile /> },
      { path: "community", element: <Community /> },
      { path: "game/:id", element: <GameDetails /> },
      { path: "menu", element: <Menu /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>
);
