import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";

const Profile = () => {
    const { backendUrl, token, navigate } = useContext(ShopContext);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const getProfile = async () => {
        try {
            const res = await fetch(`${backendUrl}/api/user/profile`, {
                headers: { token }
            });

            const data = await res.json();

            if (data.success) setUser(data.user);
            else console.log(data.message);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!token) {
            navigate("/login");
            return;
        }

        getProfile();
    }, [token]);

    if (loading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                Loading profile...
            </div>
        );
    }

    if (!user) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                Profile not found
            </div>
        );
    }

    return (
        <section className="py-12">
            <p className="text-xs tracking-[3px] text-gray-400">ACCOUNT</p>

            <h1 className="text-3xl font-semibold mt-2 mb-10">
                My Profile
            </h1>

            <div className="grid md:grid-cols-[280px_1fr] gap-6">

                {/* Profile Card */}
                <div className="bg-[#f7f7f5] p-7">
                    <div className="w-24 h-24 rounded-full bg-black text-white flex items-center justify-center text-3xl">
                        {user.name?.charAt(0).toUpperCase()}
                    </div>

                    <h2 className="text-xl font-semibold mt-6">
                        {user.name}
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                        {user.email}
                    </p>

                    <button
                        onClick={() => navigate("/orders")}
                        className="bg-black text-white px-6 py-3 text-xs mt-7"
                    >
                        MY ORDERS
                    </button>
                </div>

                {/* Information */}
                <div className="border p-7">
                    <p className="text-xs tracking-[2px] text-gray-400">
                        PERSONAL INFORMATION
                    </p>

                    <div className="grid md:grid-cols-2 gap-5 mt-7">

                        <div className="border p-5">
                            <p className="text-xs text-gray-400">NAME</p>
                            <p className="font-medium mt-2">{user.name}</p>
                        </div>

                        <div className="border p-5">
                            <p className="text-xs text-gray-400">EMAIL</p>
                            <p className="font-medium mt-2 break-all">
                                {user.email}
                            </p>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
};

export default Profile;