import { useContext, useState } from "react";
import { assets } from "../assets/frontend_assets/assets";
import { NavLink, Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const Navbar = () => {

  const [visible, setVisible] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const { setShowSearch, getCartCount, navigate, token, setToken, setCartItems } = useContext(ShopContext);

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    setCartItems({});
    setVisible(false);
    navigate("/login");
  };

  // Close mobile menu
  const closeMobileMenu = () => {
    setVisible(false);
  };

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
        <div className="flex items-center justify-between h-[76px]">

          {/* ================= LOGO ================= */}
          <Link to="/" className="flex flex-col leading-none">
            <h1 className="text-[27px] sm:text-[30px] font-bold tracking-[-1.8px]">NIVORA</h1>
            <span className="text-[7px] sm:text-[8px] tracking-[4px] text-gray-400 mt-[5px]">
              MODERN WEAR
            </span>
          </Link>

          {/* ================= DESKTOP NAV ================= */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-10">
            <NavLink to="/" className="group flex flex-col items-center gap-[6px] text-[12px] font-medium tracking-[1.2px]">
              <span className="group-hover:text-gray-500 transition">HOME</span>
              <span className="w-5 h-[1.5px] bg-black opacity-0 group-[.active]:opacity-100 transition" />
            </NavLink>

            <NavLink to="/collection" className="group flex flex-col items-center gap-[6px] text-[12px] font-medium tracking-[1.2px]">
              <span className="group-hover:text-gray-500 transition">COLLECTION</span>
              <span className="w-5 h-[1.5px] bg-black opacity-0 group-[.active]:opacity-100 transition" />
            </NavLink>

            <NavLink to="/about" className="group flex flex-col items-center gap-[6px] text-[12px] font-medium tracking-[1.2px]">
              <span className="group-hover:text-gray-500 transition">ABOUT</span>
              <span className="w-5 h-[1.5px] bg-black opacity-0 group-[.active]:opacity-100 transition" />
            </NavLink>

            <NavLink to="/contact" className="group flex flex-col items-center gap-[6px] text-[12px] font-medium tracking-[1.2px]">
              <span className="group-hover:text-gray-500 transition">CONTACT</span>
              <span className="w-5 h-[1.5px] bg-black opacity-0 group-[.active]:opacity-100 transition" />
            </NavLink>
          </nav>

          {/* ================= RIGHT ACTIONS ================= */}
          <div className="flex items-center gap-5 sm:gap-6">

            {/* SEARCH */}
            <button onClick={() => setShowSearch(true)} className="hover:scale-110 transition-transform">
              <img src={assets.search_icon} alt="Search" className="w-[20px]" />
            </button>

            {/* ================= PROFILE ================= */}
            <div className="relative">

              {/* PROFILE ICON */}
              <button className="hover:scale-110 transition-transform" onClick={() => {
                if (!token) {
                  navigate("/login");
                  return;
                }
                setProfileOpen((prev) => !prev);
              }}>
                <img src={assets.profile_icon} alt="Profile" className="w-[20px]" />
              </button>

              {/* PROFILE DROPDOWN */}
              {token && profileOpen && (
                <div className="absolute right-0 top-full pt-4 z-[80]">
                  <div className="w-[210px] bg-white border border-gray-100 shadow-[0_10px_35px_rgba(0,0,0,0.10)] p-2">

                    {/* MY PROFILE */}
                    <button onClick={() => {
                      setProfileOpen(false);
                      navigate("/profile");
                    }} className="w-full text-left px-4 py-3 hover:bg-gray-50 transition">
                      <p className="text-sm font-medium text-black">My Profile</p>
                      <p className="text-[11px] text-gray-400 mt-1"> Account details</p>
                    </button>

                    {/* MY ORDERS */}
                    <button onClick={() => {
                      setProfileOpen(false);
                      navigate("/orders");
                    }} className="w-full text-left px-4 py-3 hover:bg-gray-50 transition">
                      <p className="text-sm font-medium text-black">My Orders</p>
                      <p className="text-[11px] text-gray-400 mt-1"> Track your orders</p>
                    </button>

                    {/* DIVIDER */}
                    <div className="h-px bg-gray-100 my-1" />

                    {/* LOGOUT */}
                    <button
                      onClick={() => {
                        setProfileOpen(false);
                        logout();
                      }} className="w-full text-left px-4 py-3 hover:bg-red-50 text-red-500 transition">
                      <p className="text-sm font-medium">Logout</p>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* CART */}
            <Link to="/cart" className="relative hover:scale-110 transition-transform">
              <img src={assets.cart_icon} alt="Cart" className="w-[20px]" />
              <span className="absolute -right-[7px] -bottom-[7px] w-[17px] h-[17px] flex items-center justify-center bg-black text-white rounded-full text-[9px]">
                {getCartCount()}
              </span>
            </Link>

            {/* MOBILE MENU BUTTON */}
            <button onClick={() => setVisible(true)} className="md:hidden">
              <img src={assets.menu_icon} alt="Menu" className="w-[20px]" />
            </button>
          </div>
        </div>
      </header>

      {/* ========================== MOBILE MENU ========================= */}

      {visible && (
        <div className="fixed inset-0 z-[100] bg-white md:hidden">

          {/* MOBILE HEADER */}
          <div className="h-[76px] px-4 sm:px-6 flex items-center justify-between border-b border-gray-100">
            <Link to="/" onClick={closeMobileMenu} className="flex flex-col leading-none">
              <h1 className="text-[27px] font-bold tracking-[-1.8px]">NIVORA</h1>
              <span className="text-[7px] tracking-[4px] text-gray-400 mt-[5px]">MODERN WEAR</span>
            </Link>

            {/* CLOSE BUTTON */}
            <button onClick={closeMobileMenu} className="w-10 h-10 flex items-center justify-center text-3xl font-light">×</button>
          </div>

          {/* MOBILE LINKS */}
          <div className="flex flex-col">
            <NavLink to="/" onClick={closeMobileMenu} className="px-6 py-5 border-b border-gray-100 text-[13px] font-semibold tracking-[1.5px]">HOME</NavLink>

            <NavLink to="/collection" onClick={closeMobileMenu} className="px-6 py-5 border-b border-gray-100 text-[13px] font-semibold tracking-[1.5px]">COLLECTION</NavLink>

            <NavLink to="/about" onClick={closeMobileMenu} className="px-6 py-5 border-b border-gray-100 text-[13px] font-semibold tracking-[1.5px]">ABOUT</NavLink>

            <NavLink to="/contact" onClick={closeMobileMenu} className="px-6 py-5 border-b border-gray-100 text-[13px] font-semibold tracking-[1.5px]">CONTACT</NavLink>

            {token && (
              <>
                <button className="px-6 py-5 border-b border-gray-100 text-left text-[13px] font-semibold tracking-[1.5px]"
                  onClick={() => {
                    closeMobileMenu();
                    navigate("/profile");
                  }}>MY PROFILE</button>

                <button className="px-6 py-5 border-b border-gray-100 text-left text-[13px] font-semibold tracking-[1.5px]"
                  onClick={() => {
                    closeMobileMenu();
                    navigate("/orders");
                  }}>MY ORDERS</button>

                <button onClick={logout} className="px-6 py-5 text-left text-[13px] font-semibold tracking-[1.5px] text-red-500">LOGOUT</button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;