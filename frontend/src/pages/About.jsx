import { assets } from "../assets/frontend_assets/assets";
import NewsletterBox from "../components/NewsletterBox";
import Title from "../components/Title";

const About = () => {
    const features = [
        {
            number: "01",
            title: "QUALITY ASSURANCE",
            text: "Every piece is carefully selected with attention to quality, comfort and lasting style."
        },
        {
            number: "02",
            title: "EFFORTLESS SHOPPING",
            text: "A clean and simple shopping experience designed to make finding your style easy."
        },
        {
            number: "03",
            title: "CUSTOMER FIRST",
            text: "From your first visit to your final delivery, we focus on making every experience better."
        }
    ];

    return (
        <section className="py-12">

            {/* Heading */}
            <div className="text-center mb-12">
                <p className="text-[10px] tracking-[3px] text-gray-400 mb-3">
                    THE BRAND
                </p>

                <div className="text-3xl sm:text-4xl">
                    <Title text1="ABOUT " text2="NIVORA" />
                </div>

                <p className="text-sm text-gray-500 max-w-xl mx-auto mt-4 leading-6">
                    Modern fashion, thoughtful design and everyday essentials
                    made for the way you live.
                </p>
            </div>


            {/* Brand Story */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">

                <div className="bg-[#f7f7f5] overflow-hidden">
                    <img
                        src={assets.about_img}
                        alt="NIVORA"
                        className="w-full h-[450px] object-cover hover:scale-105 transition duration-700"
                    />
                </div>

                <div>

                    <p className="text-[10px] tracking-[3px] text-gray-400 mb-4">
                        OUR STORY
                    </p>

                    <h2 className="text-3xl sm:text-4xl font-semibold leading-tight">
                        Fashion that feels
                        <br />
                        <span className="text-gray-400">
                            naturally yours.
                        </span>
                    </h2>

                    <p className="text-sm text-gray-500 leading-7 mt-6">
                        Welcome to NIVORA — a modern fashion destination
                        created for people who believe great style should feel
                        effortless.
                    </p>

                    <p className="text-sm text-gray-500 leading-7 mt-4">
                        We bring together contemporary designs, everyday
                        essentials and timeless pieces to create a collection
                        that fits naturally into your lifestyle.
                    </p>

                    <div className="border-l-2 border-black pl-5 mt-7">
                        <p className="text-sm font-medium">
                            "Style is not about being noticed.
                            It's about being remembered."
                        </p>
                    </div>

                </div>

            </div>


            {/* Mission */}
            <div className="bg-[#f7f7f5] mt-20 py-16 px-6 sm:px-12 text-center">

                <p className="text-[10px] tracking-[3px] text-gray-400 mb-4">
                    OUR MISSION
                </p>

                <h2 className="text-2xl sm:text-3xl font-semibold">
                    Redefining everyday fashion.
                </h2>

                <p className="text-sm text-gray-500 max-w-2xl mx-auto mt-5 leading-7">
                    Our mission is simple — to make modern fashion accessible,
                    enjoyable and effortless. We focus on thoughtful designs,
                    quality products and a shopping experience that puts you
                    first.
                </p>

            </div>


            {/* Why NIVORA */}
            <div className="mt-20">

                <div className="text-center mb-10">

                    <p className="text-[10px] tracking-[3px] text-gray-400 mb-3">
                        THE NIVORA STANDARD
                    </p>

                    <div className="text-3xl sm:text-4xl">
                        <Title text1="WHY " text2="CHOOSE US" />
                    </div>

                </div>


                <div className="grid grid-cols-1 md:grid-cols-3">

                    {features.map((item) => (
                        <div
                            key={item.number}
                            className="border border-gray-200 p-8 sm:p-10 hover:bg-[#f7f7f5] transition"
                        >

                            <p className="text-xs text-gray-400 tracking-[2px]">
                                {item.number}
                            </p>

                            <h3 className="text-sm font-semibold tracking-[1px] mt-8">
                                {item.title}
                            </h3>

                            <p className="text-sm text-gray-500 leading-6 mt-4">
                                {item.text}
                            </p>

                        </div>
                    ))}

                </div>

            </div>


            {/* Newsletter */}
            <NewsletterBox />

        </section>
    );
};

export default About;