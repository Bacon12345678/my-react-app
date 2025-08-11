import type { RouteObject } from "react-router-dom"
import Counter from "../components/counter"
import App from "../App"

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Counter /> }
    ],
  },
];
