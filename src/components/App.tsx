import { createBrowserRouter, NavLink, Outlet, RouterProvider } from "react-router-dom";
import styles from "./App.module.css";

const router = createBrowserRouter(
  [
    {
      path: "",
      element: <Layout />,
      children: [
        { index: true, element: <div>INDEX</div> },
        { path: "pokemon", element: <div>POKEMON</div> },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL },
);

function Layout() {
  return (
    <div className={styles.root}>
      <Outlet />
      <NavLink to=".">To /</NavLink>
      <NavLink to="pokemon">To /pokemon</NavLink>
    </div>
  );
}

export default function App() {
  return <RouterProvider router={router} />;
}
