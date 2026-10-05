import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export const ShopContext = createContext();

const ShopContextProvider = ({ children }) => {
    const currency = "₹";
    const delivery_fee = 10;
    const backendUrl = import.meta.env.VITE_BACKEND_URL;

    const [search, setSearch] = useState("");
    const [showSearch, setShowSearch] = useState(false);
    const [cartItems, setCartItems] = useState({});
    const [products, setProducts] = useState([]);
    const [token, setToken] = useState("");

    const navigate = useNavigate();

    // ADD TO CART
    const addToCart = async (itemId, size) => {
        if (!size) {
            toast.error("Select Product Size");
            return;
        }

        const cartData = structuredClone(cartItems);

        if (!cartData[itemId]) {
            cartData[itemId] = {};
        }

        cartData[itemId][size] = (cartData[itemId][size] || 0) + 1;

        setCartItems(cartData);

        if (!token) return;

        try {
            await axios.post(
                `${backendUrl}/api/cart/add`,
                { itemId, size },
                { headers: { token } }
            );
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || error.message);
        }
    };

    // CART COUNT
    const getCartCount = () => {
        let totalCount = 0;

        for (const itemId in cartItems) {
            for (const size in cartItems[itemId]) {
                if (cartItems[itemId][size] > 0) {
                    totalCount += cartItems[itemId][size];
                }
            }
        }

        return totalCount;
    };

    // UPDATE QUANTITY
    const updateQuantity = async (itemId, size, quantity) => {
        const cartData = structuredClone(cartItems);

        if (!cartData[itemId]?.[size]) return;

        if (quantity <= 0) {
            delete cartData[itemId][size];

            if (Object.keys(cartData[itemId]).length === 0) {
                delete cartData[itemId];
            }
        } else {
            cartData[itemId][size] = quantity;
        }

        setCartItems(cartData);

        if (!token) return;

        try {
            await axios.post(
                `${backendUrl}/api/cart/update`,
                { itemId, size, quantity: Math.max(quantity, 0) },
                { headers: { token } }
            );
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || error.message);
        }
    };

    // CART AMOUNT
    const getCartAmount = () => {
        let totalAmount = 0;

        for (const itemId in cartItems) {
            const product = products.find(
                item => item._id === itemId
            );

            if (!product) continue;

            for (const size in cartItems[itemId]) {
                const quantity = cartItems[itemId][size];

                if (quantity > 0) {
                    totalAmount += product.price * quantity;
                }
            }
        }

        return totalAmount;
    };

    // GET PRODUCTS
    const getProductsData = async () => {
        try {
            const response = await axios.get(
                `${backendUrl}/api/product/list`
            );

            if (response.data.success) {
                setProducts(response.data.products);
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(
                error.response?.data?.message || error.message
            );
        }
    };

    // GET USER CART
    const getUserCart = async (userToken) => {
        try {
            const response = await axios.post(
                `${backendUrl}/api/cart/get`,
                {},
                { headers: { token: userToken } }
            );

            if (response.data.success) {
                setCartItems(response.data.cartData || {});
            } else {
                console.log(response.data.message);
            }
        } catch (error) {
            console.log(error);
        }
    };

    // LOAD PRODUCTS
    useEffect(() => {
        getProductsData();
    }, []);

    // RESTORE TOKEN
    useEffect(() => {
        const savedToken = localStorage.getItem("token");

        if (savedToken) {
            setToken(savedToken);
        }
    }, []);

    // RESTORE CART AFTER TOKEN
    useEffect(() => {
        if (token) {
            getUserCart(token);
        }
    }, [token]);

    const value = {
        products,
        currency,
        delivery_fee,

        search,
        setSearch,

        showSearch,
        setShowSearch,

        cartItems,
        addToCart,
        setCartItems,

        getCartCount,
        updateQuantity,
        getCartAmount,

        navigate,

        backendUrl,
        token,
        setToken
    };

    return (
        <ShopContext.Provider value={value}>
            {children}
        </ShopContext.Provider>
    );
};

export default ShopContextProvider;