import { useEffect, useState } from "react";
import axios from "axios";
import { backendUrl, currency } from "../App";
import { toast } from "react-toastify";

const List = ({ token }) => {

    const [list, setList] = useState([]);

    const fetchList = async () => {
        try {

            const response = await axios.get(
                backendUrl + "/api/product/list"
            );

            if (response.data.success) {
                setList(response.data.products);
            } else {
                toast.error(response.data.message);
            }

        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    };


    const removeProduct = async (id) => {
        try {

            const response = await axios.post(
                backendUrl + "/api/product/remove",
                { id },
                {
                    headers: { token }
                }
            );

            if (response.data.success) {

                toast.success(response.data.message);

                await fetchList();

            } else {

                toast.error(response.data.message);

            }

        } catch (error) {

            console.log(error);
            toast.error(error.message);

        }
    };


    useEffect(() => {
        fetchList();
    }, []);


    return (
        <section>

            {/* Header */}
            <div className="mb-8">

                <p className="text-[10px] tracking-[3px] text-gray-400">
                    PRODUCT MANAGEMENT
                </p>

                <h1 className="text-2xl sm:text-3xl font-semibold mt-2">
                    Products
                </h1>

                <p className="text-sm text-gray-500 mt-2">
                    Manage all products available in your NIVORA store.
                </p>

            </div>


            {/* Product Count */}
            <div className="bg-white border border-gray-200 px-5 py-4 mb-5">

                <p className="text-xs text-gray-400 tracking-[1px]">
                    TOTAL PRODUCTS
                </p>

                <p className="text-2xl font-semibold mt-1">
                    {list.length}
                </p>

            </div>


            {/* Table */}
            <div className="bg-white border border-gray-200">

                {/* Header */}
                <div className="hidden md:grid grid-cols-[80px_2.5fr_1fr_1fr_100px] items-center gap-4 px-5 py-4 border-b bg-[#f7f7f5] text-[10px] tracking-[1px] text-gray-500">

                    <p>IMAGE</p>
                    <p>PRODUCT</p>
                    <p>CATEGORY</p>
                    <p>PRICE</p>
                    <p className="text-center">ACTION</p>

                </div>


                {/* Products */}
                <div>

                    {list.length === 0 ? (

                        <div className="py-20 text-center">

                            <p className="text-sm font-medium">
                                No products found
                            </p>

                            <p className="text-xs text-gray-400 mt-2">
                                Add your first product from the Add Product section.
                            </p>

                        </div>

                    ) : (

                        list.map((item) => (

                            <div
                                key={item._id}
                                className="grid grid-cols-[70px_1fr_auto] md:grid-cols-[80px_2.5fr_1fr_1fr_100px] items-center gap-4 px-5 py-4 border-b border-gray-100 hover:bg-[#fafafa] transition"
                            >

                                {/* Image */}
                                <div className="w-16 h-20 bg-[#f7f7f5]">

                                    <img
                                        src={item.image?.[0]}
                                        alt={item.name}
                                        className="w-full h-full object-cover"
                                    />

                                </div>


                                {/* Name */}
                                <div>

                                    <p className="text-sm font-medium">
                                        {item.name}
                                    </p>

                                    <p className="text-xs text-gray-400 mt-1 md:hidden">
                                        {item.category} · {currency}{item.price}
                                    </p>

                                </div>


                                {/* Category */}
                                <p className="hidden md:block text-sm text-gray-500">
                                    {item.category}
                                </p>


                                {/* Price */}
                                <p className="hidden md:block text-sm font-medium">
                                    {currency}{item.price}
                                </p>


                                {/* Remove */}
                                <button
                                    onClick={() => removeProduct(item._id)}
                                    className="text-xs border border-gray-300 px-3 py-2 hover:bg-black hover:text-white hover:border-black transition"
                                >
                                    REMOVE
                                </button>

                            </div>

                        ))

                    )}

                </div>

            </div>

        </section>
    );
};

export default List;