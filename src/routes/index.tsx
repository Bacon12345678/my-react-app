import type { RouteObject } from "react-router-dom"
import NavBar from '../views/navbar'

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <NavBar />,
  },
];
