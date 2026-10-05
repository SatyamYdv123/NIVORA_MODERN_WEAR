import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";

const Login = () => {

  const [currentState, setCurrentState] = useState("Login");

  const {
    token,
    setToken,
    navigate,
    backendUrl
  } = useContext(ShopContext);

  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {

      if (currentState === "Sign Up") {

        const response = await axios.post(
          backendUrl + "/api/user/register",
          {
            name,
            email,
            password
          }
        );

        if (response.data.success) {

          setToken(response.data.token);

          localStorage.setItem(
            "token",
            response.data.token
          );

        } else {

          toast.error(response.data.message);

        }

      } else {

        const response = await axios.post(
          backendUrl + "/api/user/login",
          {
            email,
            password
          }
        );

        if (response.data.success) {

          setToken(response.data.token);

          localStorage.setItem(
            "token",
            response.data.token
          );

        } else {

          toast.error(response.data.message);

        }
      }

    } catch (error) {

      console.log(error);

      toast.error(
        error.response?.data?.message || error.message
      );
    }
  };


  useEffect(() => {

    if (token) {
      navigate("/");
    }

  }, [token]);


  return (
    <section className="min-h-[70vh] flex items-center justify-center py-16">

      <div className="w-full max-w-md">

        {/* Heading */}
        <div className="text-center mb-8">

          <p className="text-[10px] tracking-[3px] text-gray-400 mb-3">
            WELCOME TO
          </p>

          <h1 className="text-3xl font-bold tracking-[-1px]">
            NIVORA
          </h1>

          <p className="text-xs tracking-[4px] text-gray-400 mt-1">
            MODERN WEAR
          </p>

        </div>


        {/* Form Card */}
        <div className="border border-gray-200 p-7 sm:p-9">

          <div className="flex items-center justify-between mb-7">

            <div>

              <p className="text-[10px] tracking-[2px] text-gray-400">
                ACCOUNT
              </p>

              <h2 className="text-2xl font-semibold mt-2">
                {currentState}
              </h2>

            </div>

            <div className="w-10 h-[1px] bg-black"></div>

          </div>


          <form
            onSubmit={onSubmitHandler}
            className="flex flex-col gap-4"
          >

            {/* Name */}
            {currentState === "Sign Up" && (
              <div>

                <label className="text-xs text-gray-500">
                  FULL NAME
                </label>

                <input
                  onChange={(e) => setName(e.target.value)}
                  value={name}
                  type="text"
                  placeholder="Enter your name"
                  className="w-full border border-gray-200 px-4 py-3 mt-2 text-sm outline-none focus:border-black transition"
                  required
                />

              </div>
            )}


            {/* Email */}
            <div>

              <label className="text-xs text-gray-500">
                EMAIL ADDRESS
              </label>

              <input
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                type="email"
                placeholder="Enter your email"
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
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                type="password"
                placeholder="Enter your password"
                className="w-full border border-gray-200 px-4 py-3 mt-2 text-sm outline-none focus:border-black transition"
                required
              />

            </div>


            {/* Links */}
            <div className="flex justify-between items-center text-xs mt-1">

              <button
                type="button"
                className="text-gray-400 hover:text-black transition"
              >
                Forgot Password?
              </button>

              {currentState === "Login" ? (

                <button
                  type="button"
                  onClick={() => setCurrentState("Sign Up")}
                  className="font-medium hover:underline"
                >
                  Create Account
                </button>

              ) : (

                <button
                  type="button"
                  onClick={() => setCurrentState("Login")}
                  className="font-medium hover:underline"
                >
                  Login Here
                </button>

              )}

            </div>


            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-black text-white py-4 mt-4 text-xs tracking-[2px] hover:bg-[#b8895b] transition"
            >
              {currentState === "Login"
                ? "SIGN IN"
                : "CREATE ACCOUNT"}
            </button>

          </form>

        </div>


        {/* Bottom Text */}
        <p className="text-center text-xs text-gray-400 mt-6">
          By continuing, you agree to NIVORA's terms and privacy policy.
        </p>

      </div>

    </section>
  );
};

export default Login;