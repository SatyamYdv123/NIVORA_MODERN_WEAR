import axios from "axios";
import { useState } from "react";
import { backendUrl } from "../App";
import { toast } from "react-toastify";

const Login = ({ setToken }) => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const onSubmitHandler = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                backendUrl + "/api/user/admin",
                { email, password }
            );

            if (response.data.success) {
                setToken(response.data.token);
            } else {
                toast.error(response.data.message);
            }

        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    };

    return (
        <section className="min-h-screen bg-[#f7f7f5] flex items-center justify-center px-5">

            <div className="w-full max-w-md">

                {/* Brand */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold tracking-[-1px]">
                        NIVORA
                    </h1>

                    <p className="text-[8px] tracking-[4px] text-gray-400 mt-1">
                        ADMIN PANEL
                    </p>
                </div>


                {/* Login Card */}
                <div className="bg-white border border-gray-200 p-7 sm:p-9">

                    <div className="mb-7">
                        <p className="text-[10px] tracking-[3px] text-gray-400">
                            ADMINISTRATION
                        </p>

                        <h2 className="text-2xl font-semibold mt-2">
                            Welcome Back
                        </h2>

                        <p className="text-sm text-gray-400 mt-2">
                            Sign in to manage your NIVORA store.
                        </p>
                    </div>


                    <form
                        onSubmit={onSubmitHandler}
                        className="flex flex-col gap-5"
                    >

                        {/* Email */}
                        <div>
                            <label className="text-xs text-gray-500">
                                EMAIL ADDRESS
                            </label>

                            <input
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                type="email"
                                placeholder="admin@example.com"
                                className="w-full border border-gray-200 px-4 py-3 mt-2 text-sm outline-none focus:border-black transition"
                                required
                            />
                        </div>


                        {/* Password */}
                        <div>
                            <label className="text-xs text-gray-500">
                                PASSWORD
                            </label>

                            <input
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                type="password"
                                placeholder="Enter your password"
                                className="w-full border border-gray-200 px-4 py-3 mt-2 text-sm outline-none focus:border-black transition"
                                required
                            />
                        </div>


                        {/* Button */}
                        <button
                            type="submit"
                            className="w-full bg-black text-white py-4 mt-2 text-xs tracking-[2px] hover:bg-[#b8895b] transition"
                        >
                            SIGN IN
                        </button>

                    </form>

                </div>


                <p className="text-center text-xs text-gray-400 mt-6">
                    NIVORA · MODERN WEAR
                </p>

            </div>

        </section>
    );
};

export default Login;