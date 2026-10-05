import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";
import ProductItem from "./ProductItem";

const LatestCollection = () => {
    const { products } = useContext(ShopContext);
    const [latestProducts, setLatestProducts] = useState([]);

    useEffect(() => {
        setLatestProducts(products.slice(0, 10));
    }, [products]);

    return (
        <section className="py-16">

            {/* Heading */}
            <div className="text-center mb-10">
                <p className="text-[10px] tracking-[3px] text-gray-400 mb-3">
                    EXPLORE
                </p>

                <div className="text-3xl sm:text-4xl">
                    <Title text1="LATEST " text2="COLLECTION" />
                </div>

                <p className="text-sm text-gray-500 max-w-2xl mx-auto mt-4 leading-6">
                    Discover modern styles designed for everyday comfort,
                    confidence and effortless fashion.
                </p>
            </div>

            {/* Products */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-4 gap-y-8">
                {latestProducts.map((item) => (
                    <ProductItem
                        key={item._id}
                        id={item._id}
                        image={item.image}
                        name={item.name}
                        price={item.price}
                    />
                ))}
            </div>

        </section>
    );
};

export default LatestCollection;