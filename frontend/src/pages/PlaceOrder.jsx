import { useContext, useState } from "react";
import { assets } from "../assets/frontend_assets/assets";
import CartTotal from "../components/CartTotal";
import Title from "../components/Title";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";

const PlaceOrder = () => {
    const [method, setMethod] = useState("cod");

    const {
        navigate,
        backendUrl,
        token,
        cartItems,
        setCartItems,
        getCartAmount,
        delivery_fee,
        products
    } = useContext(ShopContext);

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        street: "",
        city: "",
        state: "",
        zipcode: "",
        country: "",
        phone: ""
    });

    const onChangeHandler = (e) => {
        setFormData(data => ({
            ...data,
            [e.target.name]: e.target.value
        }));
    };

    const initPay = (order) => {
        const options = {
            key: import.meta.env.VITE_RAZORPAY_KEY_ID,
            amount: order.amount,
            currency: order.currency,
            name: "NIVORA",
            description: "Order Payment",
            order_id: order.id,
            receipt: order.receipt,

            handler: async (response) => {
                try {
                    const { data } = await axios.post(
                        backendUrl + "/api/order/verifyRazorpay",
                        response,
                        { headers: { token } }
                    );

                    if (data.success) {
                        setCartItems({});
                        navigate("/orders");
                    }
                } catch (error) {
                    toast.error(error.message);
                }
            }
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
    };

    const onSubmitHandler = async (e) => {
        e.preventDefault();

        try {
            const orderItems = [];

            for (const items in cartItems) {
                for (const item in cartItems[items]) {
                    if (cartItems[items][item] > 0) {
                        const product = products.find(
                            product => product._id === items
                        );

                        if (product) {
                            const itemInfo = structuredClone(product);
                            itemInfo.size = item;
                            itemInfo.quantity = cartItems[items][item];
                            orderItems.push(itemInfo);
                        }
                    }
                }
            }

            const orderData = {
                address: formData,
                items: orderItems,
                amount: getCartAmount() + delivery_fee
            };

            if (method === "cod") {
                const { data } = await axios.post(
                    backendUrl + "/api/order/place",
                    orderData,
                    { headers: { token } }
                );

                if (data.success) {
                    setCartItems({});
                    navigate("/orders");
                } else {
                    toast.error(data.message);
                }
            }

            if (method === "stripe") {
                const { data } = await axios.post(
                    backendUrl + "/api/order/stripe",
                    orderData,
                    { headers: { token } }
                );

                if (data.success) {
                    window.location.replace(data.session_url);
                } else {
                    toast.error(data.message);
                }
            }

            if (method === "razorpay") {
                const { data } = await axios.post(
                    backendUrl + "/api/order/razorpay",
                    orderData,
                    { headers: { token } }
                );

                if (data.success) {
                    initPay(data.order);
                } else {
                    toast.error(data.message);
                }
            }

        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    };

    const inputClass =
        "w-full border border-gray-200 px-4 py-3 text-sm outline-none focus:border-black";

    return (
        <form
            onSubmit={onSubmitHandler}
            className="py-12 grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12"
        >

            {/* Delivery */}
            <div>
                <p className="text-[10px] tracking-[3px] text-gray-400 mb-3">
                    CHECKOUT
                </p>

                <div className="text-2xl mb-8">
                    <Title text1="DELIVERY " text2="INFORMATION" />
                </div>

                <div className="grid grid-cols-2 gap-4">

                    <input
                        required
                        name="firstName"
                        value={formData.firstName}
                        onChange={onChangeHandler}
                        placeholder="First name"
                        className={inputClass}
                    />

                    <input
                        required
                        name="lastName"
                        value={formData.lastName}
                        onChange={onChangeHandler}
                        placeholder="Last name"
                        className={inputClass}
                    />

                    <input
                        required
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={onChangeHandler}
                        placeholder="Email address"
                        className={`${inputClass} col-span-2`}
                    />

                    <input
                        required
                        name="street"
                        value={formData.street}
                        onChange={onChangeHandler}
                        placeholder="Street address"
                        className={`${inputClass} col-span-2`}
                    />

                    <input
                        required
                        name="city"
                        value={formData.city}
                        onChange={onChangeHandler}
                        placeholder="City"
                        className={inputClass}
                    />

                    <input
                        required
                        name="state"
                        value={formData.state}
                        onChange={onChangeHandler}
                        placeholder="State"
                        className={inputClass}
                    />

                    <input
                        required
                        name="zipcode"
                        value={formData.zipcode}
                        onChange={onChangeHandler}
                        placeholder="Pincode"
                        className={inputClass}
                    />

                    <input
                        required
                        name="country"
                        value={formData.country}
                        onChange={onChangeHandler}
                        placeholder="Country"
                        className={inputClass}
                    />

                    <input
                        required
                        name="phone"
                        value={formData.phone}
                        onChange={onChangeHandler}
                        placeholder="Phone number"
                        className={`${inputClass} col-span-2`}
                    />

                </div>
            </div>

            {/* Summary */}
            <div>

                <div className="border border-gray-200 p-6">
                    <div className="text-xl mb-6">
                        <Title text1="ORDER " text2="SUMMARY" />
                    </div>

                    <CartTotal />
                </div>

                {/* Payment */}
                <div className="mt-10">
                    <div className="text-xl mb-5">
                        <Title text1="PAYMENT " text2="METHOD" />
                    </div>

                    <div className="space-y-3">

                        {[
                            ["stripe", assets.stripe_logo],
                            ["razorpay", assets.razorpay_logo],
                            ["cod", null]
                        ].map(([type, logo]) => (
                            <div
                                key={type}
                                onClick={() => setMethod(type)}
                                className={`flex items-center gap-4 border p-4 cursor-pointer ${
                                    method === type
                                        ? "border-black"
                                        : "border-gray-200"
                                }`}
                            >
                                <span
                                    className={`w-4 h-4 rounded-full border ${
                                        method === type
                                            ? "bg-black"
                                            : ""
                                    }`}
                                />

                                {logo ? (
                                    <img
                                        src={logo}
                                        className="h-5"
                                        alt={type}
                                    />
                                ) : (
                                    <span className="text-xs font-medium tracking-wider">
                                        CASH ON DELIVERY
                                    </span>
                                )}
                            </div>
                        ))}

                    </div>

                    <button
                        type="submit"
                        className="w-full bg-black text-white py-4 mt-6 text-xs tracking-[2px] hover:bg-[#b8895b] transition"
                    >
                        PLACE ORDER
                    </button>
                </div>

            </div>

        </form>
    );
};

export default PlaceOrder;