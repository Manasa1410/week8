
import { NavLink } from "react-router-dom";

function Header() {
  return (
    <nav className="flex flex-col sm:flex-row justify-between items-center px-6 sm:px-10 bg-lime-200 py-4 gap-4">

      {/* Logo */}
      <img
        className="rounded-full"
        width="70"
        src="https://cdn.pixabay.com/photo/2016/04/15/18/05/computer-1331579_1280.png"
        alt="logo"
      />

      {/* Navigation Links */}
      <ul className="flex flex-wrap justify-center gap-4 sm:gap-6 text-lg sm:text-2xl">
        <li>
          <NavLink
            to=""
            className={({ isActive }) =>
              isActive
                ? "bg-lime-500 text-lime-50 rounded-xl p-2 shadow"
                : "p-2"
            }
          >
            Home
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/add-user"
            className={({ isActive }) =>
              isActive
                ? "bg-lime-500 text-lime-50 rounded-xl p-2 shadow"
                : "p-2"
            }
          >
            AddUser
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/users-list"
            className={({ isActive }) =>
              isActive
                ? "bg-lime-500 text-lime-50 rounded-xl p-2 shadow"
                : "p-2"
            }
          >
            UsersList
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Header;
