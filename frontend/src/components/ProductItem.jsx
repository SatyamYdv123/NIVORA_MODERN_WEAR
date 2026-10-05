import { useContext } from "react";
import { Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const ProductItem = ({ id, image, name, price }) => {
    const { currency } = useContext(ShopContext);

    return (
        <Link
            to={`/product/${id}`}
            className="group block text-gray-800"
        >
            <div className="overflow-hidden bg-[#f7f7f5]">
                <img
                    src={image?.[0]}
                    alt={name}
                    className="w-full aspect-[4/5] object-cover group-hover:scale-105 transition duration-500"
                />
            </div>

            <div className="pt-3">
                <p className="text-sm font-medium truncate">
                    {name}
                </p>

                <p className="text-sm text-gray-500 mt-1">
                    {currency}{price}
                </p>
            </div>
        </Link>
    );
};

export default ProductItem;