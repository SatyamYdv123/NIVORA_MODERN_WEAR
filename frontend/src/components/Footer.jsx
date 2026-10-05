import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer className="mt-20">

            <div className="border-t border-gray-200 py-14 grid grid-cols-1 sm:grid-cols-[2fr_1fr_1fr] gap-10">

                {/* Brand */}
                <div>
                    <Link to="/">
                        <h1 className="text-3xl font-bold tracking-[-2px]">
                            NIVORA
                        </h1>
                    </Link>

                    <p className="text-sm text-gray-500 leading-6 mt-5 max-w-md">
                        Discover premium fashion, modern styles and everyday
                        essentials crafted with quality and comfort.
                    </p>
                </div>

                {/* Company */}
                <div>
                    <h3 className="text-sm font-semibold tracking-[2px] mb-5">
                        COMPANY
                    </h3>

                    <ul className="flex flex-col gap-3 text-sm text-gray-500">
                        <li><Link to="/" className="hover:text-black">Home</Link></li>
                        <li><Link to="/about" className="hover:text-black">About Us</Link></li>
                        <li><Link to="/contact" className="hover:text-black">Contact</Link></li>
                        <li className="hover:text-black cursor-pointer">Privacy Policy</li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="text-sm font-semibold tracking-[2px] mb-5">
                        GET IN TOUCH
                    </h3>

                    <ul className="flex flex-col gap-3 text-sm text-gray-500">
                        <li>+91 98765 43210</li>
                        <li>contact@nivora.com</li>
                        <li>Kanpur, India</li>
                    </ul>
                </div>

            </div>

            {/* Bottom */}
            <div className="border-t border-gray-200 py-5">
                <p className="text-xs text-gray-400 text-center">
                    © 2026 NIVORA. All rights reserved.
                </p>
            </div>

        </footer>
    );
};

export default Footer;