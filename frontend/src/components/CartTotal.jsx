import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";

const CartTotal = () => {
    const { currency, delivery_fee, getCartAmount } = useContext(ShopContext);

    const subtotal = getCartAmount();
    const total = subtotal === 0 ? 0 : subtotal + delivery_fee;

    return (
        <div className="w-full">
            <div className="text-xl sm:text-2xl mb-6">
                <Title text1="CART " text2="TOTALS" />
            </div>

            <div className="text-sm">
                <div className="flex justify-between py-3">
                    <p className="text-gray-500">Subtotal</p>
                    <p className="font-medium">
                        {currency}{subtotal}.00
                    </p>
                </div>

                <div className="border-t border-gray-200" />

                <div className="flex justify-between py-3">
                    <p className="text-gray-500">Shipping Fee</p>
                    <p className="font-medium">
                        {currency}{delivery_fee}.00
                    </p>
                </div>

                <div className="border-t border-gray-200" />

                <div className="flex justify-between pt-5">
                    <p className="font-semibold">Total</p>
                    <p className="text-lg font-semibold">
                        {currency}{total}.00
                    </p>
                </div>
            </div>
        </div>
    );
};

export default CartTotal;