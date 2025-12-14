import { createBrowserRouter } from "react-router-dom";
import Login from "./pages/Login";
import Board from "./pages/Board";

export const router = createBrowserRouter([
  {
    path:'/',
    element:<h1>NeoCare Health</h1>
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/board",
    element: <Board />,
  },
]);