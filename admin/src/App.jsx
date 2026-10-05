import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import { Route, Routes, Navigate } from "react-router-dom";
import Add from "./pages/Add";
import List from "./pages/List";
import Orders from "./pages/Orders";
import { useEffect, useState } from "react";
import Login from "./components/Login";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const backendUrl = import.meta.env.VITE_BACKEND_URL;
export const currency = "₹";

const App = () => {

  const [token, setToken] = useState(
    localStorage.getItem("token") || ""
  );

  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }
  }, [token]);

  return (
    <div className="bg-[#f7f7f5] min-h-screen">

      <ToastContainer
        position="top-right"
        autoClose={3000}
      />

      {token === "" ? (

        <Login setToken={setToken} />

      ) : (

        <>

          {/* Navbar */}
          <Navbar setToken={setToken} />

          <div className="border-b border-gray-200" />

          {/* Main Layout */}
          <div className="flex w-full">

            {/* Sidebar */}
            <Sidebar />

            {/* Content */}
            <main className="flex-1 min-w-0 px-5 sm:px-8 lg:px-10 py-8">

              <Routes>

                <Route
                  path="/"
                  element={<Navigate to="/list" replace />}
                />

                <Route
                  path="/add"
                  element={<Add token={token} />}
                />

                <Route
                  path="/list"
                  element={<List token={token} />}
                />

                <Route
                  path="/orders"
                  element={<Orders token={token} />}
                />

              </Routes>

            </main>

          </div>

        </>
      )}

    </div>
  );
};

export default App;