import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/frontend_assets/assets";
import RelatedProducts from "../components/RelatedProducts";

const Product = () => {
    const { productId } = useParams();
    const { products, currency, addToCart } = useContext(ShopContext);

    const [productData, setProductData] = useState(false);
    const [image, setImage] = useState("");
    const [size, setSize] = useState("");

    useEffect(() => {
        products.forEach(item => {
            if (item._id === productId) {
                setProductData(item);
                setImage(item.image[0]);
            }
        });
    }, [productId, products]);

    return productData ? (
        <section className="py-12">

            {/* Product */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-14">

                {/* Images */}
                <div className="flex flex-col-reverse sm:flex-row gap-3">
                    <div className="flex sm:flex-col gap-3 overflow-auto sm:w-20">
                        {productData.image.map((item, index) => (
                            <img
                                key={index}
                                src={item}
                                onClick={() => setImage(item)}
                                className={`w-20 sm:w-full cursor-pointer border ${
                                    image === item
                                        ? "border-black"
                                        : "border-transparent"
                                }`}
                                alt=""
                            />
                        ))}
                    </div>

                    <div className="flex-1 bg-[#f7f7f5]">
                        <img
                            src={image}
                            className="w-full"
                            alt={productData.name}
                        />
                    </div>
                </div>

                {/* Info */}
                <div className="py-2">

                    <p className="text-[10px] tracking-[3px] text-gray-400">
                        NIVORA / COLLECTION
                    </p>

                    <h1 className="text-2xl sm:text-3xl font-semibold mt-3">
                        {productData.name}
                    </h1>

                    <div className="flex items-center gap-1 mt-4">
                        {[1, 2, 3, 4].map(item => (
                            <img
                                key={item}
                                src={assets.star_icon}
                                className="w-3"
                                alt=""
                            />
                        ))}
                        <img
                            src={assets.star_dull_icon}
                            className="w-3"
                            alt=""
                        />
                        <span className="text-xs text-gray-400 ml-2">
                            (122)
                        </span>
                    </div>

                    <p className="text-2xl font-semibold mt-6">
                        {currency}{productData.price}
                    </p>

                    <p className="text-sm text-gray-500 leading-6 mt-5 max-w-lg">
                        {productData.description}
                    </p>

                    {/* Size */}
                    <div className="mt-8">
                        <p className="text-xs font-semibold tracking-[2px] mb-4">
                            SELECT SIZE
                        </p>

                        <div className="flex gap-2">
                            {productData.sizes.map((item, index) => (
                                <button
                                    key={index}
                                    onClick={() => setSize(item)}
                                    className={`px-5 py-3 text-sm border ${
                                        item === size
                                            ? "border-black bg-black text-white"
                                            : "border-gray-200"
                                    }`}
                                >
                                    {item}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button
                        onClick={() => addToCart(productData._id, size)}
                        className="w-full sm:w-auto bg-black text-white px-10 py-4 text-xs tracking-[2px] mt-8 hover:bg-[#b8895b] transition"
                    >
                        ADD TO CART
                    </button>

                    <div className="border-t mt-8 pt-5 text-xs text-gray-500 space-y-2">
                        <p>✓ 100% Original Product</p>
                        <p>✓ Cash on delivery available</p>
                        <p>✓ Easy 7 days return & exchange</p>
                    </div>

                </div>
            </div>

            {/* Description */}
            <div className="mt-16">

                <div className="flex">
                    <div className="border px-6 py-3 text-sm font-medium">
                        Description
                    </div>

                    <div className="border px-6 py-3 text-sm text-gray-500">
                        Reviews (122)
                    </div>
                </div>

                <div className="border border-t-0 p-6 text-sm text-gray-500 leading-7">
                    <p>
                        An e-commerce website is an online shopping platform
                        designed to provide users with a convenient and seamless
                        way to purchase products over the internet.
                    </p>

                    <p className="mt-4">
                        The platform allows users to explore products, check
                        prices and availability, manage their cart and complete
                        the checkout process through a responsive interface.
                    </p>
                </div>

            </div>

            {/* Related */}
            <RelatedProducts
                category={productData.category}
                subcategory={productData.subCategory}
            />

        </section>
    ) : (
        <div className="min-h-[60vh]" />
    );
};

export default Product;