
import { NavLink } from "react-router"

function Header() {
  return (
    <div className="bg-gray-400 flex flex-col sm:flex-row justify-between items-center px-4 sm:px-6">
      
      <img
        src="https://www.freepnglogos.com/uploads/company-logo-png/company-logo-transparent-png-19.png"
        width="100px"
      />

      <nav className="p-4 sm:p-8">
        <ul className="flex flex-wrap justify-center gap-6 sm:gap-10 text-lg sm:text-xl">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "text-blue-100 bg-blue-500 p-2 rounded" : "p-2"
              }
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="productlist"
              className={({ isActive }) =>
                isActive ? "text-blue-100 bg-blue-500 p-2 rounded" : "p-2"
              }
            >
              ProductList
            </NavLink>
          </li>

          <li>
            <NavLink
              to="contactus"
              className={({ isActive }) =>
                isActive ? "text-blue-100 bg-blue-500 p-2 rounded" : "p-2"
              }
            >
              ContactUs
            </NavLink>
          </li>
        </ul>
      </nav>
    </div>
  )
}

export default Header

