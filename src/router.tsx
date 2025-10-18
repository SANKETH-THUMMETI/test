import { createBrowserRouter } from "react-router-dom";

import Login from "@/pages/login";
import Sdt from "@/pages/test";
import Joke from "./pages/cart";
import Xxy from "./pages/view";

const route = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/s",
    element: <Sdt />,
  },

  {
    path: "/joke",
    element: <Joke />,
  },

  {
    path: "/json",
    element: <Xxy />,
  },
]);

export default route;
