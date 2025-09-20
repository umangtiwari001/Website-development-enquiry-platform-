import { NavLink, Outlet } from "react-router-dom";
import { FaUser, FaAddressBook,FaServicestack, FaHome } from "react-icons/fa";


export const AdminLayout = () => {
  return (
    <>
      <header>
        <div className="container">
          <nav>
            <ul>
              <li>
                <NavLink to="/admin/users">
                  <FaUser /> Users
                </NavLink>
              </li>
              <li>
                <NavLink to="/admin/contacts">
                  <FaAddressBook /> Contacts
                </NavLink>
              </li>
              <li>
                <NavLink to="/admin/services">
                  <FaServicestack /> Services
                </NavLink>
              </li>
              <li>
                <NavLink to="/">
                  <FaHome /> Home
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Nested Routes ka content yahan render hoga */}
      <main>
        <Outlet />
      </main>
    </>
  );
};
