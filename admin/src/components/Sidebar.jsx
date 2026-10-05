import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets";

const Sidebar = () => {
    const menuItems = [
        {
            path: "/add",
            label: "Add Product",
            icon: assets.add_icon
        },
        {
            path: "/list",
            label: "Products",
            icon: assets.order_icon
        },
        {
            path: "/orders",
            label: "Orders",
            icon: assets.order_icon
        }
    ];

    return (
        <aside className="w-[220px] min-h-[calc(100vh-73px)] bg-white border-r border-gray-200 shrink-0">

            <div className="p-5">

                {/* Heading */}
                <div className="mb-7 px-2">
                    <p className="text-[9px] tracking-[3px] text-gray-400">
                        MANAGEMENT
                    </p>

                    <h2 className="text-sm font-semibold mt-2">
                        Store Panel
                    </h2>
                </div>

                {/* Navigation */}
                <nav className="flex flex-col gap-2">

                    {menuItems.map((item) => (

                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3.5 text-sm transition ${
                                    isActive
                                        ? "bg-black text-white"
                                        : "text-gray-600 hover:bg-[#f7f7f5] hover:text-black"
                                }`
                            }
                        >

                            <img
                                src={item.icon}
                                className="w-5 h-5"
                                alt=""
                            />

                            <span>
                                {item.label}
                            </span>

                        </NavLink>

                    ))}

                </nav>

            </div>

        </aside>
    );
};

export default Sidebar;