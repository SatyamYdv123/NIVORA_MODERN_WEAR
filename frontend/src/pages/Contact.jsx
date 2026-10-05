import { assets } from "../assets/frontend_assets/assets";
import NewsletterBox from "../components/NewsletterBox";
import Title from "../components/Title";

const Contact = () => {

    return (
        <section className="py-12">

            {/* Heading */}
            <div className="text-center mb-12">

                <p className="text-[10px] tracking-[3px] text-gray-400 mb-3">
                    GET IN TOUCH
                </p>

                <div className="text-3xl sm:text-4xl">
                    <Title text1="CONTACT " text2="US" />
                </div>

                <p className="text-sm text-gray-500 max-w-xl mx-auto mt-4 leading-6">
                    Have a question about your order, our products or NIVORA?
                    We're here to help.
                </p>

            </div>


            {/* Contact Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">

                {/* Image */}
                <div className="bg-[#f7f7f5] overflow-hidden">

                    <img
                        src={assets.contact_img}
                        alt="Contact NIVORA"
                        className="w-full h-[480px] object-cover hover:scale-105 transition duration-700"
                    />

                </div>


                {/* Details */}
                <div>

                    <p className="text-[10px] tracking-[3px] text-gray-400 mb-3">
                        VISIT US
                    </p>

                    <h2 className="text-2xl sm:text-3xl font-semibold">
                        Our Store
                    </h2>

                    <p className="text-sm text-gray-500 leading-7 mt-5">
                        64/A1 Ballia Mode
                        <br />
                        Maunath Bhanjan, Uttar Pradesh, India
                    </p>


                    {/* Contact Info */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-8">

                        <div className="border border-gray-200 p-5">

                            <p className="text-[10px] tracking-[2px] text-gray-400">
                                PHONE
                            </p>

                            <p className="text-sm font-medium mt-3">
                                +91 63670 7646
                            </p>

                        </div>


                        <div className="border border-gray-200 p-5">

                            <p className="text-[10px] tracking-[2px] text-gray-400">
                                EMAIL
                            </p>

                            <p className="text-sm font-medium mt-3 break-all">
                                satyamyadav0457@gmail.com
                            </p>

                        </div>

                    </div>


                    {/* Support */}
                    <div className="border-t border-gray-200 mt-8 pt-7">

                        <p className="text-[10px] tracking-[3px] text-gray-400">
                            CUSTOMER CARE
                        </p>

                        <h3 className="text-xl font-semibold mt-3">
                            Need some help?
                        </h3>

                        <p className="text-sm text-gray-500 leading-6 mt-3">
                            Our support team is available to help with orders,
                            payments, returns and any questions about NIVORA.
                        </p>

                        <a
                            href="mailto:satyamyadav0457@gmail.com"
                            className="inline-block bg-black text-white px-7 py-4 mt-6 text-xs tracking-[2px] hover:bg-[#b8895b] transition"
                        >
                            CONTACT SUPPORT
                        </a>

                    </div>

                </div>

            </div>


            {/* Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 mt-20">

                <div className="border border-gray-200 p-8 text-center">

                    <p className="text-[10px] tracking-[2px] text-gray-400">
                        SUPPORT
                    </p>

                    <h3 className="font-semibold mt-3">
                        Customer Care
                    </h3>

                    <p className="text-sm text-gray-500 mt-3">
                        We're here to help with your shopping experience.
                    </p>

                </div>


                <div className="border border-gray-200 p-8 text-center">

                    <p className="text-[10px] tracking-[2px] text-gray-400">
                        RETURNS
                    </p>

                    <h3 className="font-semibold mt-3">
                        Easy Returns
                    </h3>

                    <p className="text-sm text-gray-500 mt-3">
                        Simple and convenient 7-day return policy.
                    </p>

                </div>


                <div className="border border-gray-200 p-8 text-center">

                    <p className="text-[10px] tracking-[2px] text-gray-400">
                        DELIVERY
                    </p>

                    <h3 className="font-semibold mt-3">
                        Secure Delivery
                    </h3>

                    <p className="text-sm text-gray-500 mt-3">
                        Reliable delivery directly to your doorstep.
                    </p>

                </div>

            </div>


            <NewsletterBox />

        </section>
    );
};

export default Contact;