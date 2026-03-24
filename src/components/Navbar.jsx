import { NavLink } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import { auth } from "../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

function Navbar() {
  const [user, setUser] = useState(null);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef();

  // ✅ Track user
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  // ✅ Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ✅ Logout
  const handleLogout = async () => {
    await signOut(auth);
    alert("Logged out ✅");
    setOpen(false);
  };

  return (
    <nav className="bg-black text-white px-8 py-4 flex justify-between items-center">

      {/* Logo */}
      <NavLink to="/" className="text-2xl font-bold hover:text-gray-300">
        ShopEasy
      </NavLink>

      {/* Links */}
      <div className="flex gap-6 text-lg items-center">

        <NavLink to="/" className="hover:text-gray-300">
          Home
        </NavLink>

        {!user && (
          <>
            <NavLink to="/login" className="hover:text-gray-300">
              Login
            </NavLink>

            <NavLink to="/signup" className="hover:text-gray-300">
              Signup
            </NavLink>
          </>
        )}

        <NavLink to="/bag" className="hover:text-gray-300">
          Bag
        </NavLink>

        <NavLink to="/orders" className="hover:text-gray-300">
          Orders
        </NavLink>

        {/* 🔥 USER DROPDOWN */}
        {user && (
          <div className="relative" ref={dropdownRef}>

            {/* Avatar Button */}
            <div
              onClick={() => setOpen(!open)}
              className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-600"
            >
              👤
            </div>

            {/* Dropdown */}
            {open && (
              <div className="absolute right-0 mt-3 w-48 bg-white text-black rounded-lg shadow-lg overflow-hidden animate-fadeIn">

                {/* Username */}
                <div className="px-4 py-3 border-b font-semibold text-gray-700">
                  {user.displayName || user.email}
                </div>

                {/* Menu Items */}
                <NavLink
                  to="/orders"
                  className="block px-4 py-2 hover:bg-gray-100"
                  onClick={() => setOpen(false)}
                >
                  My Orders
                </NavLink>

                <NavLink
                  to="/bag"
                  className="block px-4 py-2 hover:bg-gray-100"
                  onClick={() => setOpen(false)}
                >
                  My Cart
                </NavLink>

                {/* Logout */}
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-red-500 hover:bg-gray-100 border-t"
                >
                  Logout
                </button>

              </div>
            )}
          </div>
        )}

      </div>
    </nav>
  );
}

export default Navbar;