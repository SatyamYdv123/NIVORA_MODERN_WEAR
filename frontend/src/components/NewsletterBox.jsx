const NewsletterBox = () => {

    const onSubmitHandler = (e) => {
        e.preventDefault();
    };

    return (
        <section className="py-20 text-center">

            <p className="text-[10px] tracking-[3px] text-gray-400 mb-3">
                JOIN NIVORA
            </p>

            <h2 className="text-2xl sm:text-3xl font-semibold">
                Get 20% off your first order
            </h2>

            <p className="text-sm text-gray-400 mt-3 max-w-lg mx-auto leading-6">
                Subscribe today and enjoy exclusive offers, new arrivals
                and updates from NIVORA.
            </p>

            <form
                onSubmit={onSubmitHandler}
                className="flex w-full sm:w-[500px] mx-auto mt-7 border border-gray-300"
            >
                <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-4 outline-none text-sm"
                    required
                />

                <button
                    type="submit"
                    className="bg-black text-white px-6 sm:px-8 text-xs tracking-[1px] hover:bg-[#b8895b] transition"
                >
                    SUBSCRIBE
                </button>
            </form>

        </section>
    );
};

export default NewsletterBox;