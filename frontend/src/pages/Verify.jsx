import { useContext, useEffect } from "react";
import { ShopContext } from "../context/ShopContext";
import { useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";

const Verify = () => {

    const {
        navigate,
        token,
        setCartItems,
        backendUrl
    } = useContext(ShopContext);

    const [searchParams] = useSearchParams();

    const success = searchParams.get("success");
    const orderId = searchParams.get("orderId");

    const verifyPayment = async () => {
        try {

            if (!token || !orderId) {
                navigate("/cart");
                return;
            }

            const response = await axios.post(
                backendUrl + "/api/order/verifyStripe",
                {
                    success,
                    orderId
                },
                {
                    headers: {
                        token
                    }
                }
            );

            if (response.data.success) {

                setCartItems({});

                toast.success("Payment successful!");

                navigate("/orders");

            } else {

                toast.error("Payment failed");

                navigate("/cart");
            }

        } catch (error) {

            console.log(error);

            toast.error(
                error.response?.data?.message || error.message
            );

            navigate("/cart");
        }
    };

    useEffect(() => {
        if (token) {
            verifyPayment();
        }
    }, [token]);

    return (
        <section className="min-h-[60vh] flex items-center justify-center">

            <div className="text-center">

                <div className="w-14 h-14 border-2 border-gray-200 border-t-black rounded-full animate-spin mx-auto"></div>

                <p className="text-[10px] tracking-[3px] text-gray-400 mt-7">
                    NIVORA
                </p>

                <h1 className="text-xl font-medium mt-2">
                    Verifying Payment
                </h1>

                <p className="text-sm text-gray-400 mt-3">
                    Please wait while we confirm your payment.
                </p>

            </div>

        </section>
    );
};

export default Verify;