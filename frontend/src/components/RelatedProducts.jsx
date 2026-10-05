import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";
import ProductItem from "./ProductItem";

const RelatedProducts = ({ category, subcategory }) => {
    const { products } = useContext(ShopContext);
    const [related, setRelated] = useState([]);

    useEffect(() => {
        if (products.length) {
            const data = products.filter(
                item =>
                    item.category === category &&
                    item.subCategory === subcategory
            );

            setRelated(data.slice(0, 5));
        }
    }, [products, category, subcategory]);

    return (
        <section className="mt-20">
            <div className="text-center mb-10">
                <div className="text-3xl">
                    <Title text1="RELATED " text2="PRODUCTS" />
                </div>

                <p className="text-sm text-gray-500 mt-3">
                    You may also like these products.
                </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-4 gap-y-8">
                {related.map(item => (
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

export default RelatedProducts;