import { assets } from "../assets/assets";

const Navbar = ({ setToken }) => {

    const logout = () => {
        localStorage.removeItem("token");
        setToken("");
    };

    return (
        <header className="h-[72px] bg-white flex items-center justify-between px-5 sm:px-8 lg:px-10 border-b border-gray-200">

            {/* Brand */}
            <div className="flex items-center gap-3">

                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold tracking-[-1px]">
                        NIVORA
                    </h1>

                    <p className="text-[7px] sm:text-[8px] tracking-[4px] text-gray-400">
                        ADMIN PANEL
                    </p>
                </div>

            </div>


            {/* Right Side */}
            <div className="flex items-center gap-4">

                <div className="hidden sm:block text-right">
                    <p className="text-xs font-medium">
                        Administrator
                    </p>

                    <p className="text-[10px] text-gray-400">
                        NIVORA STORE
                    </p>
                </div>

                <button
                    onClick={logout}
                    className="border border-gray-300 px-5 py-2.5 text-xs tracking-[1px] hover:bg-black hover:text-white hover:border-black transition"
                >
                    LOGOUT
                </button>

            </div>

        </header>
    );
};

export default Navbar;