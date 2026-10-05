import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import axios from "axios";

const Orders = () => {

    const { backendUrl, token, currency } = useContext(ShopContext);
    const [orderData, setOrderData] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadOrderData = async () => {
        try {
            if (!token) return;

            const response = await axios.post(
                backendUrl + "/api/order/userorders",
                {},
                { headers: { token } }
            );

            if (response.data.success) {
                let allOrdersItem = [];

                response.data.orders.forEach((order) => {
                    order.items.forEach((item) => {
                        allOrdersItem.push({
                            ...item,
                            status: order.status,
                            payment: order.payment,
                            paymentMethod: order.paymentMethod,
                            date: order.date
                        });
                    });
                });

                setOrderData(allOrdersItem.reverse());
            }

        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadOrderData();
    }, [token]);

    return (
        <section className="py-12">

            {/* Heading */}
            <div className="mb-10">
                <p className="text-[10px] tracking-[3px] text-gray-400 mb-3">
                    ACCOUNT
                </p>

                <div className="text-3xl sm:text-4xl">
                    <Title text1="MY " text2="ORDERS" />
                </div>

                <p className="text-sm text-gray-500 mt-3">
                    Track and manage your NIVORA orders.
                </p>
            </div>

            {/* Loading */}
            {loading && (
                <div className="py-20 text-center text-sm text-gray-400">
                    Loading your orders...
                </div>
            )}

            {/* Empty Orders */}
            {!loading && orderData.length === 0 && (
                <div className="border border-gray-200 py-20 text-center">
                    <p className="text-lg font-medium">
                        No orders yet
                    </p>

                    <p className="text-sm text-gray-400 mt-2">
                        Your orders will appear here after purchase.
                    </p>
                </div>
            )}

            {/* Orders */}
            {!loading && orderData.length > 0 && (
                <div className="space-y-4">

                    {orderData.map((item, index) => (

                        <div
                            key={index}
                            className="border border-gray-200 p-5 sm:p-6 hover:border-gray-400 transition"
                        >

                            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

                                {/* Product */}
                                <div className="flex gap-5">

                                    <div className="w-24 h-28 sm:w-28 sm:h-32 bg-[#f7f7f5] shrink-0">
                                        <img
                                            src={item.image?.[0]}
                                            alt={item.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>

                                    <div>

                                        <p className="text-sm sm:text-base font-medium">
                                            {item.name}
                                        </p>

                                        <p className="text-lg font-semibold mt-2">
                                            {currency}{item.price}
                                        </p>

                                        <div className="flex flex-wrap gap-2 mt-3">

                                            <span className="border px-3 py-1 text-xs">
                                                Size: {item.size}
                                            </span>

                                            <span className="border px-3 py-1 text-xs">
                                                Qty: {item.quantity}
                                            </span>

                                        </div>

                                        <p className="text-xs text-gray-400 mt-4">
                                            Ordered on{" "}
                                            {new Date(item.date).toLocaleDateString(
                                                "en-IN",
                                                {
                                                    day: "2-digit",
                                                    month: "short",
                                                    year: "numeric"
                                                }
                                            )}
                                        </p>

                                    </div>

                                </div>

                                {/* Status + Payment + Button */}
                                <div className="flex flex-col sm:flex-row sm:items-center justify-center gap-8 lg:min-w-[500px]">

                                    {/* Order Status */}
                                    <div className="text-center min-w-[100px]">

                                        <div className="flex items-center justify-center gap-2">

                                            <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>

                                            <p className="text-sm font-medium">
                                                {item.status}
                                            </p>

                                        </div>

                                        <p className="text-xs text-gray-400 mt-2">
                                            Order Status
                                        </p>

                                    </div>

                                    {/* Payment Method */}
                                    <div className="text-center min-w-[120px] border-l border-gray-200 pl-8">

                                        <p className="text-sm font-medium">
                                            {item.paymentMethod}
                                        </p>

                                        <p className="text-xs text-gray-400 mt-2">
                                            Payment Method
                                        </p>

                                    </div>

                                    {/* Track Button */}
                                    <button
                                        onClick={loadOrderData}
                                        className="border border-gray-300 px-5 py-3 text-xs tracking-[1px] hover:bg-black hover:text-white hover:border-black transition"
                                    >
                                        TRACK ORDER
                                    </button>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>
            )}

        </section>
    );
};

export default Orders;