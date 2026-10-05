import { useContext, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/frontend_assets/assets";

const SearchBar = () => {
    const { search, setSearch, showSearch, setShowSearch } =
        useContext(ShopContext);

    const [visible, setVisible] = useState(false);
    const location = useLocation();

    useEffect(() => {
        setVisible(location.pathname.includes("collection"));
    }, [location.pathname]);

    if (!showSearch || !visible) return null;

    return (
        <div className="border-b border-gray-200 bg-[#f7f7f5]">
            <div className="flex items-center justify-center gap-3 py-5 px-4">
                <div className="flex items-center w-full max-w-xl bg-white border border-gray-300 px-5 py-3">
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        type="text"
                        placeholder="Search products..."
                        className="flex-1 outline-none text-sm bg-transparent"
                        autoFocus
                    />

                    <img
                        src={assets.search_icon}
                        className="w-4 opacity-60"
                        alt="Search"
                    />
                </div>

                <button
                    onClick={() => {
                        setShowSearch(false);
                        setSearch("");
                    }}
                    className="w-9 h-9 flex items-center justify-center border border-gray-300 bg-white hover:bg-black hover:border-black transition group"
                >
                    <img
                        src={assets.cross_icon}
                        className="w-3 group-hover:invert transition"
                        alt="Close"
                    />
                </button>
            </div>
        </div>
    );
};

export default SearchBar;