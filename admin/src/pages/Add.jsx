import { useState } from "react";
import { assets } from "../assets/assets";
import axios from "axios";
import { backendUrl } from "../App";
import { toast } from "react-toastify";

const Add = ({ token }) => {

    const [image1, setImage1] = useState(false);
    const [image2, setImage2] = useState(false);
    const [image3, setImage3] = useState(false);
    const [image4, setImage4] = useState(false);

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");

    const [category, setCategory] = useState("Men");
    const [subCategory, setSubCategory] = useState("Topwear");

    const [bestseller, setBestseller] = useState(false);
    const [sizes, setSizes] = useState([]);


    const onSubmitHandler = async (e) => {
        e.preventDefault();

        try {

            const formData = new FormData();

            formData.append("name", name);
            formData.append("description", description);
            formData.append("price", price);
            formData.append("category", category);
            formData.append("subCategory", subCategory);
            formData.append("bestseller", bestseller);
            formData.append("sizes", JSON.stringify(sizes));

            image1 && formData.append("image1", image1);
            image2 && formData.append("image2", image2);
            image3 && formData.append("image3", image3);
            image4 && formData.append("image4", image4);

            const response = await axios.post(
                backendUrl + "/api/product/add",
                formData,
                {
                    headers: {
                        token
                    }
                }
            );

            if (response.data.success) {

                toast.success(response.data.message);

                setName("");
                setDescription("");
                setPrice("");

                setImage1(false);
                setImage2(false);
                setImage3(false);
                setImage4(false);

                setCategory("Men");
                setSubCategory("Topwear");
                setSizes([]);
                setBestseller(false);

            } else {

                toast.error(response.data.message);

            }

        } catch (error) {

            console.log(error);
            toast.error(error.message);

        }
    };


    const toggleSize = (size) => {

        setSizes((prev) =>
            prev.includes(size)
                ? prev.filter((item) => item !== size)
                : [...prev, size]
        );

    };


    const inputClass =
        "w-full border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-black transition";


    return (

        <section className="max-w-5xl">

            {/* Header */}
            <div className="mb-8">

                <p className="text-[10px] tracking-[3px] text-gray-400">
                    PRODUCT MANAGEMENT
                </p>

                <h1 className="text-2xl sm:text-3xl font-semibold mt-2">
                    Add New Product
                </h1>

                <p className="text-sm text-gray-500 mt-2">
                    Add a new product to your NIVORA collection.
                </p>

            </div>


            <form
                onSubmit={onSubmitHandler}
                className="bg-white border border-gray-200 p-6 sm:p-8"
            >

                {/* Images */}
                <div>

                    <p className="text-xs font-semibold tracking-[1px] mb-4">
                        PRODUCT IMAGES
                    </p>

                    <div className="flex flex-wrap gap-4">

                        {[

                            {
                                id: "image1",
                                image: image1,
                                setImage: setImage1
                            },

                            {
                                id: "image2",
                                image: image2,
                                setImage: setImage2
                            },

                            {
                                id: "image3",
                                image: image3,
                                setImage: setImage3
                            },

                            {
                                id: "image4",
                                image: image4,
                                setImage: setImage4
                            }

                        ].map((item) => (

                            <label
                                key={item.id}
                                htmlFor={item.id}
                                className="w-24 h-28 border border-gray-200 bg-[#f7f7f5] cursor-pointer overflow-hidden hover:border-black transition"
                            >

                                <img
                                    src={
                                        !item.image
                                            ? assets.upload_area
                                            : URL.createObjectURL(item.image)
                                    }
                                    className="w-full h-full object-cover"
                                    alt=""
                                />

                                <input
                                    id={item.id}
                                    type="file"
                                    hidden
                                    accept="image/*"
                                    onChange={(e) =>
                                        item.setImage(e.target.files[0])
                                    }
                                />

                            </label>

                        ))}

                    </div>

                    <p className="text-[11px] text-gray-400 mt-3">
                        Upload up to 4 product images.
                    </p>

                </div>


                {/* Product Information */}
                <div className="border-t border-gray-200 mt-8 pt-8">

                    <p className="text-xs font-semibold tracking-[1px] mb-5">
                        PRODUCT INFORMATION
                    </p>


                    {/* Name */}
                    <div className="mb-5">

                        <label className="text-xs text-gray-500">
                            PRODUCT NAME
                        </label>

                        <input
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className={`${inputClass} mt-2`}
                            type="text"
                            placeholder="Enter product name"
                            required
                        />

                    </div>


                    {/* Description */}
                    <div className="mb-5">

                        <label className="text-xs text-gray-500">
                            DESCRIPTION
                        </label>

                        <textarea
                            value={description}
                            onChange={(e) =>
                                setDescription(e.target.value)
                            }
                            className={`${inputClass} mt-2 min-h-[120px] resize-none`}
                            placeholder="Write product description"
                            required
                        />

                    </div>


                    {/* Category + Price */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

                        <div>

                            <label className="text-xs text-gray-500">
                                CATEGORY
                            </label>

                            <select
                                value={category}
                                onChange={(e) =>
                                    setCategory(e.target.value)
                                }
                                className={`${inputClass} mt-2`}
                            >
                                <option value="Men">Men</option>
                                <option value="Women">Women</option>
                                <option value="Kids">Kids</option>
                            </select>

                        </div>


                        <div>

                            <label className="text-xs text-gray-500">
                                SUB CATEGORY
                            </label>

                            <select
                                value={subCategory}
                                onChange={(e) =>
                                    setSubCategory(e.target.value)
                                }
                                className={`${inputClass} mt-2`}
                            >
                                <option value="Topwear">Topwear</option>
                                <option value="Bottomwear">Bottomwear</option>
                                <option value="Winterwear">Winterwear</option>
                            </select>

                        </div>


                        <div>

                            <label className="text-xs text-gray-500">
                                PRICE (₹)
                            </label>

                            <input
                                value={price}
                                onChange={(e) =>
                                    setPrice(e.target.value)
                                }
                                className={`${inputClass} mt-2`}
                                type="number"
                                placeholder="999"
                                min="0"
                                required
                            />

                        </div>

                    </div>

                </div>


                {/* Sizes */}
                <div className="border-t border-gray-200 mt-8 pt-8">

                    <p className="text-xs font-semibold tracking-[1px] mb-4">
                        AVAILABLE SIZES
                    </p>

                    <div className="flex flex-wrap gap-2">

                        {["S", "M", "L", "XL", "XXL"].map((size) => (

                            <button
                                key={size}
                                type="button"
                                onClick={() => toggleSize(size)}
                                className={`w-12 h-10 border text-xs font-medium transition ${sizes.includes(size)
                                        ? "bg-black text-white border-black"
                                        : "bg-white border-gray-200 hover:border-black"
                                    }`}
                            >
                                {size}
                            </button>

                        ))}

                    </div>

                </div>


                {/* Bestseller */}
                <div className="border-t border-gray-200 mt-8 pt-8">

                    <label className="flex items-center gap-3 cursor-pointer">

                        <input
                            type="checkbox"
                            checked={bestseller}
                            onChange={() =>
                                setBestseller((prev) => !prev)
                            }
                            className="w-4 h-4 accent-black"
                        />

                        <div>

                            <p className="text-sm font-medium">
                                Add to Best Sellers
                            </p>

                            <p className="text-xs text-gray-400 mt-1">
                                Show this product in the NIVORA Best Sellers section.
                            </p>

                        </div>

                    </label>

                </div>


                {/* Submit */}
                <div className="border-t border-gray-200 mt-8 pt-8">

                    <button
                        type="submit"
                        className="bg-black text-white px-10 py-4 text-xs tracking-[2px] hover:bg-[#b8895b] transition"
                    >
                        ADD PRODUCT
                    </button>

                </div>

            </form>

        </section>

    );
};

export default Add;