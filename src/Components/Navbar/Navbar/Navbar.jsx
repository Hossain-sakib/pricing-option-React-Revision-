import { useState, useEffect, useRef } from "react";
import { AiOutlineMenuUnfold } from "react-icons/ai";
import { CiCircleRemove } from "react-icons/ci";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  const routes = [
    { id: 1, name: "Home", path: "/" },
    { id: 2, name: "About", path: "/about" },
    { id: 3, name: "Services", path: "/services" },
    { id: 4, name: "Blog", path: "/blog" },
    { id: 5, name: "Contact", path: "/contact" },
  ];
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="navbar bg-base-100 shadow-sm sticky">
      <div className="navbar-start">
        {/* Mobile Dropdown */}
        <div className="dropdown" ref={menuRef}>
          <button
            onClick={() => setOpen(!open)}
            className="btn btn-ghost lg:hidden"
          >
            {open ? (
              <CiCircleRemove className="text-2xl" />
            ) : (
              <AiOutlineMenuUnfold className="text-2xl" />
            )}
          </button>

          {open && (
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-2 shadow"
            >
              {routes.map((route) => (
                <li key={route.id}>
                  <a href={route.path} onClick={() => setOpen(false)}>
                    {route.name}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <a className="btn btn-ghost text-xl">daisyUI</a>
      </div>

      {/* Desktop Menu */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          {routes.map((route) => (
            <li key={route.id}>
              <a href={route.path}>{route.name}</a>
            </li>
          ))}
        </ul>
      </div>

      <div className="navbar-end">
        <a className="btn">Button</a>
      </div>
    </nav>
  );
};

export default Navbar;
