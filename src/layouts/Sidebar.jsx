import { NavLink } from "react-router";
/**
 * Sidebar de la página, contiene los botones de redirección
 * @param {boolean} open Indica si la sidebar está abierta o no.
 * @returns
 */
export default function Sidebar({ open }) {
  /**
   * Lista con todas las rutas y paginas.
   */
  const pages = [
    { route: "/", name: "Intro" },
    { route: "/Pokedex", name: "Pokedex" },
    { route: "/WarThunder", name: "War Thunder" },
    { route: "/Review", name: "Game Review" },
  ];
  return (
    <aside
      className={`fixed top-0 left-0 z-5 h-screen shadow bg-gray-500 border-gray-800 flex flex-col px-4 py-20 transform transition-transform duration-300
      ${open ? "translate-x-0" : "-translate-x-full"}`}
    >
      <nav>
        <ul>
          {pages.map((page, i) => (
            <li
              key={i}
              className="m-2 border rounded-md bg-gray-700 p-1 hover:bg-gray-400 cursor-pointer"
            >
              <NavLink
                to={page.route}
                className={"text-white grid text-center"}
              >
                <span>{page.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
