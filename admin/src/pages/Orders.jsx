import { useEffect, useState } from "react";
import axios from "axios";
import { backendUrl, currency } from "../App";
import { toast } from "react-toastify";

const Orders = ({ token }) => {
    const [orders, setOrders] = useState([]);

    const fetchOrders = async () => {
        try {
            const { data } = await axios.post(
                backendUrl + "/api/order/list",
                {},
                { headers: { token } }
            );

            if (data.success) setOrders(data.orders.reverse());
            else toast.error(data.message);
        } catch (error) {
            toast.error(error.message);
        }
    };

    const updateStatus = async (e, orderId) => {
        try {
            const { data } = await axios.post(
                backendUrl + "/api/order/status",
                { orderId, status: e.target.value },
                { headers: { token } }
            );

            if (data.success) {
                toast.success("Status updated");
                fetchOrders();
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    };

    useEffect(() => {
        if (token) fetchOrders();
    }, [token]);

    return (
        <section>
            <div className="mb-8">
                <p className="text-[10px] tracking-[3px] text-gray-400">
                    ORDER MANAGEMENT
                </p>
                <h1 className="text-2xl font-semibold mt-2">Orders</h1>
                <p className="text-sm text-gray-500 mt-2">
                    Manage customer orders and delivery status.
                </p>
            </div>

            <div className="bg-white border border-gray-200 p-4 mb-5">
                <p className="text-[10px] tracking-[2px] text-gray-400">
                    TOTAL ORDERS
                </p>
                <p className="text-2xl font-semibold">{orders.length}</p>
            </div>

            <div className="space-y-5">
                {orders.map((order) => (
                    <div
                        key={order._id}
                        className="bg-white border border-gray-200 p-5"
                    >
                        {/* Header */}
                        <div className="flex justify-between gap-4 border-b pb-5">
                            <div>
                                <p className="text-[10px] tracking-[2px] text-gray-400">
                                    ORDER ID
                                </p>
                                <p className="text-sm font-semibold mt-1 break-all">
                                    #{order._id}
                                </p>
                                <p className="text-xs text-gray-400 mt-1">
                                    {new Date(order.date).toLocaleDateString(
                                        "en-IN",
                                        { day: "2-digit", month: "short", year: "numeric" }
                                    )}
                                </p>
                            </div>

                            <div className="text-right">
                                <p className="text-[10px] tracking-[2px] text-gray-400">
                                    TOTAL
                                </p>
                                <p className="text-xl font-semibold">
                                    {currency}{order.amount}
                                </p>
                            </div>
                        </div>

                        {/* Details */}
                        <div className="grid lg:grid-cols-[1.5fr_1fr_180px] gap-8 pt-6">

                            {/* Product + Customer */}
                            <div>
                                <p className="label">PRODUCTS</p>

                                <div className="space-y-3 mt-4">
                                    {order.items.map((item, i) => (
                                        <div
                                            key={i}
                                            className="flex gap-3 border p-3"
                                        >
                                            <img
                                                src={item.image?.[0]}
                                                className="w-16 h-20 object-cover bg-gray-50"
                                                alt=""
                                            />

                                            <div>
                                                <p className="text-sm font-medium">
                                                    {item.name}
                                                </p>

                                                <div className="flex gap-4 mt-3 text-xs text-gray-500">
                                                    <span>Size: {item.size}</span>
                                                    <span>Qty: {item.quantity}</span>
                                                    <span>
                                                        {currency}{item.price}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="border-t mt-5 pt-5">
                                    <p className="label">CUSTOMER</p>

                                    <p className="text-sm font-medium mt-3">
                                        {order.address.firstName}{" "}
                                        {order.address.lastName}
                                    </p>

                                    <p className="text-sm text-gray-500 mt-1">
                                        {order.address.street}, {order.address.city},{" "}
                                        {order.address.state}
                                    </p>

                                    <p className="text-sm text-gray-500">
                                        {order.address.country} - {order.address.zipcode}
                                    </p>

                                    <p className="text-sm text-gray-500 mt-1">
                                        {order.address.phone}
                                    </p>
                                </div>
                            </div>

                            {/* Payment */}
                            <div className="border-t lg:border-t-0 lg:border-l pt-5 lg:pt-0 lg:pl-6">
                                <p className="label">PAYMENT</p>

                                <div className="space-y-5 mt-5">
                                    <div>
                                        <p className="text-xs text-gray-400">
                                            METHOD
                                        </p>
                                        <p className="text-sm font-medium mt-1">
                                            {order.paymentMethod}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-gray-400">
                                            STATUS
                                        </p>
                                        <p className="text-sm font-medium mt-1">
                                            {order.payment ? "Paid" : "Pending"}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-gray-400">
                                            TOTAL ITEMS
                                        </p>
                                        <p className="text-sm font-medium mt-1">
                                            {order.items.reduce(
                                                (sum, item) => sum + item.quantity,
                                                0
                                            )}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Status */}
                            <div className="border-t lg:border-t-0 lg:border-l pt-5 lg:pt-0 lg:pl-6">
                                <p className="label">ORDER STATUS</p>

                                <select
                                    value={order.status}
                                    onChange={(e) =>
                                        updateStatus(e, order._id)
                                    }
                                    className="w-full border px-3 py-3 mt-4 text-sm outline-none focus:border-black"
                                >
                                    <option>Order Placed</option>
                                    <option>Packing</option>
                                    <option>Shipped</option>
                                    <option>Out for delivery</option>
                                    <option>Delivered</option>
                                </select>

                                <div className="bg-[#f7f7f5] p-3 mt-4">
                                    <p className="text-xs text-gray-400">
                                        CURRENT STATUS
                                    </p>
                                    <p className="text-sm font-medium mt-1">
                                        {order.status}
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>
                ))}
            </div>

            <style>{`
                .label {
                    font-size: 10px;
                    letter-spacing: 2px;
                    color: #9ca3af;
                }
            `}</style>
        </section>
    );
};

export default Orders;