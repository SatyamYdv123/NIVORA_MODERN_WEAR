import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/frontend_assets/assets";
import Title from "../components/Title";
import ProductItem from "../components/ProductItem";

const Collection = () => {
    const { products, search, showSearch } = useContext(ShopContext);

    const [showFilter, setShowFilter] = useState(false);
    const [filterProducts, setFilterProducts] = useState([]);
    const [category, setCategory] = useState([]);
    const [subCategory, setSubCategory] = useState([]);
    const [sortType, setSortType] = useState("relavent");

    const toggleCategory = (e) => {
        setCategory(prev =>
            prev.includes(e.target.value)
                ? prev.filter(item => item !== e.target.value)
                : [...prev, e.target.value]
        );
    };

    const toggleSubCategory = (e) => {
        setSubCategory(prev =>
            prev.includes(e.target.value)
                ? prev.filter(item => item !== e.target.value)
                : [...prev, e.target.value]
        );
    };

    const applyFilter = () => {
        let productsCopy = [...products];

        if (showSearch && search) {
            productsCopy = productsCopy.filter(item =>
                item.name.toLowerCase().includes(search.toLowerCase())
            );
        }

        if (category.length) {
            productsCopy = productsCopy.filter(item =>
                category.includes(item.category)
            );
        }

        if (subCategory.length) {
            productsCopy = productsCopy.filter(item =>
                subCategory.includes(item.subCategory)
            );
        }

        if (sortType === "low-high") {
            productsCopy.sort((a, b) => a.price - b.price);
        }

        if (sortType === "high-low") {
            productsCopy.sort((a, b) => b.price - a.price);
        }

        setFilterProducts(productsCopy);
    };

    useEffect(() => {
        applyFilter();
    }, [category, subCategory, search, showSearch, products, sortType]);

    return (
        <section className="py-12">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
                <div>
                    <p className="text-[10px] tracking-[3px] text-gray-400 mb-3">
                        DISCOVER
                    </p>

                    <div className="text-3xl sm:text-4xl">
                        <Title text1="ALL " text2="COLLECTIONS" />
                    </div>

                    <p className="text-sm text-gray-500 mt-3">
                        Explore our collection and find your perfect style.
                    </p>
                </div>

                <select
                    onChange={(e) => setSortType(e.target.value)}
                    className="border border-gray-300 px-4 py-3 text-xs outline-none"
                >
                    <option value="relavent">Sort by: Relevant</option>
                    <option value="low-high">Price: Low to High</option>
                    <option value="high-low">Price: High to Low</option>
                </select>
            </div>

            <div className="flex flex-col sm:flex-row gap-8">

                {/* Filters */}
                <aside className="sm:w-56 shrink-0">

                    <button
                        onClick={() => setShowFilter(!showFilter)}
                        className="flex items-center gap-2 text-sm font-semibold tracking-wider sm:hidden"
                    >
                        FILTER
                        <img
                            src={assets.dropdown_icon}
                            className={`w-3 transition ${showFilter ? "rotate-90" : ""}`}
                        />
                    </button>

                    <div className={`${showFilter ? "block" : "hidden"} sm:block mt-4 sm:mt-0`}>

                        <div className="border border-gray-200 p-5">
                            <p className="text-xs font-semibold tracking-[2px] mb-5">
                                CATEGORY
                            </p>

                            {["Men", "Women", "Kids"].map(item => (
                                <label
                                    key={item}
                                    className="flex items-center gap-3 text-sm text-gray-600 mb-3 cursor-pointer"
                                >
                                    <input
                                        type="checkbox"
                                        value={item}
                                        onChange={toggleCategory}
                                    />
                                    {item}
                                </label>
                            ))}
                        </div>

                        <div className="border border-gray-200 p-5 mt-4">
                            <p className="text-xs font-semibold tracking-[2px] mb-5">
                                TYPE
                            </p>

                            {["Topwear", "Bottomwear", "Winterwear"].map(item => (
                                <label
                                    key={item}
                                    className="flex items-center gap-3 text-sm text-gray-600 mb-3 cursor-pointer"
                                >
                                    <input
                                        type="checkbox"
                                        value={item}
                                        onChange={toggleSubCategory}
                                    />
                                    {item}
                                </label>
                            ))}
                        </div>

                    </div>
                </aside>

                {/* Products */}
                <div className="flex-1">
                    <p className="text-xs text-gray-400 mb-5">
                        {filterProducts.length} PRODUCTS
                    </p>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8">
                        {filterProducts.map(item => (
                            <ProductItem
                                key={item._id}
                                name={item.name}
                                id={item._id}
                                price={item.price}
                                image={item.image}
                            />
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Collection;