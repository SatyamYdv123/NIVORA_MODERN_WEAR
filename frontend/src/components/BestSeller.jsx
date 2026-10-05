import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";
import ProductItem from "./ProductItem";

const BestSeller = () => {
    const { products } = useContext(ShopContext);
    const [bestSeller, setBestSeller] = useState([]);

    useEffect(() => {
        const bestProduct = products.filter(item => item.bestseller);
        setBestSeller(bestProduct.slice(0, 5));
    }, [products]);

    return (
        <section className="py-16">

            <div className="text-center mb-10">
                <p className="text-[10px] tracking-[3px] text-gray-400 mb-3">
                    MOST LOVED
                </p>

                <div className="text-3xl sm:text-4xl">
                    <Title text1="BEST " text2="SELLERS" />
                </div>

                <p className="text-sm text-gray-500 max-w-2xl mx-auto mt-4 leading-6">
                    Explore our best sellers, loved for their exceptional
                    quality, trending styles and everyday comfort.
                </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-4 gap-y-8">
                {bestSeller.map(item => (
                    <ProductItem
                        key={item._id}
                        id={item._id}
                        name={item.name}
                        image={item.image}
                        price={item.price}
                    />
                ))}
            </div>

        </section>
    );
};

export default BestSeller;