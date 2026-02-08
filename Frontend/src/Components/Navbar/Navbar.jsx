import { useEffect, useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import {
  ShoppingCartIcon,
  BookOpenIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/solid";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLogin, setIsLogin] = useState(false);
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const checkLogin = () => {
      const token = localStorage.getItem("token");
      setIsLogin(!!token);
    };

    setEmail(localStorage.getItem("userEmail"));
    setUserName(localStorage.getItem("userName"));
    checkLogin();

    window.addEventListener("storage", checkLogin);
    return () => window.removeEventListener("storage", checkLogin);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLogin(false);
    navigate("/");
  };

  const handleSearch = (e) => {
    if (e.key === "Enter" && search.trim()) {
      navigate(`/browse?search=${encodeURIComponent(search)}`);
    }
  };

  return (
    <header
      className="fixed top-0 z-50 shadow-md backdrop-blur-md w-full"
      style={{ backgroundColor: "rgb(96,28,15)", opacity: 0.9 }}
    >
      <nav>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <BookOpenIcon className="w-8 h-8 mr-2 text-amber-600" />
              <Link to="/" className="text-2xl font-bold text-white">
                Book On Desk
              </Link>
            </div>

            {/* Search */}
           
            <div className="hidden md:block w-72 relative">
              <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e)=>{setSearch(e.target.value)}}
                onKeyDown={handleSearch}
                className="w-full p-2 ps-10 text-sm text-black border border-gray-200 rounded-md bg-gray-50 focus:ring-1 focus:ring-red-300 outline-none"
              />
              <div className="absolute left-3 top-2.5 text-gray-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
                </svg>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-7">
              <NavLink to="/browse" className="text-white hover:underline">
                Browse
              </NavLink>

              <NavLink to="/bookForm" className="text-white hover:underline">
                Add Book
              </NavLink>

              <Link to="/cart">
                <ShoppingCartIcon className="w-6 h-6 text-white" />
              </Link>

              {email === "vikasvermagupta2@gmail.com" && (
                <Link to="/admin">
                  <ShieldCheckIcon className="w-7 h-7 text-red-400" />
                </Link>
              )}

              {!isLogin ? (
                <Link to="/login">
                  <button className="bg-red-800 text-white px-4 py-1.5 rounded-md">
                    Login
                  </button>
                </Link>
              ) : (
                <Menu as="div" className="relative">
                  <MenuButton>
                    <img
                      className="w-8 h-8 rounded-full"
                      src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                        userName
                      )}`}
                      alt="profile"
                    />
                  </MenuButton>

                  <MenuItems className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg">
                    <div className="px-4 py-3 text-sm">
                      <p className="font-medium">{userName}</p>
                      <p className="text-gray-500">{email}</p>
                    </div>

                    <MenuItem>
                      {({ active }) => (
                        <NavLink
                          to="/profile"
                          className={`block px-4 py-2 ${
                            active ? "bg-gray-100" : ""
                          }`}
                        >
                          Profile
                        </NavLink>
                      )}
                    </MenuItem>

                    <MenuItem>
                      {({ active }) => (
                        <button
                          onClick={handleLogout}
                          className={`w-full text-left px-4 py-2 ${
                            active ? "bg-gray-100" : ""
                          }`}
                        >
                          Sign out
                        </button>
                      )}
                    </MenuItem>
                  </MenuItems>
                </Menu>
              )}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
