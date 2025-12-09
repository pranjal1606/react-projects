import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

function Footer() {
    const Links = [
        { name: "Home", href: "/" },
        { name: "About", href: "/about" },
        { name: "Services", href: "/" },
        { name: "Testimonial", href: "/" },
        { name: "Contact Us", href: "/contactus" },
    ];

    return(
        <footer>
            <section className="px-4 sm:px-6 lg:px-8 mx-auto max-w-6xl py-6 mt-10 text-white">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 justify-center space-x-4">

                    {/* Col-1 */}
                    <div className="flex flex-col">
                        <img src="/images/logo.png" alt="Company Logo" className="w-32 mb-4" />
                        <p className="text-sm leading-relaxed font-light tracking-wide">
                            There are many variations of passages of Lorem Ipsum
                        </p>
                    </div>

                    {/* Col-2 */}
                    <div className="flex flex-col justify-start">
                        <h4 className="text-2xl font-bold tracking-wide mb-4">LET US HELP YOU</h4>
                        <p className="text-sm leading-relaxed font-light tracking-wide">There are many variations of passages of Lorem Ipsum available</p>
                    </div>

                    {/* Col-3 */}
                    <div className="flex flex-col justify-start">
                        <h4 className="text-2xl font-bold tracking-wide mb-4">INFORMATION</h4>
                        {Links.map((link, idx) => (
                            <a 
                                key={idx} 
                                href={link.href} 
                                className="text-md leading-relaxed font-light tracking-wide hover:text-black transition mb-1"
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>

                    {/* Col-4 */}
                    <div className="flex flex-col justify-start">
                        <h4 className="text-2xl font-bold tracking-wide mb-4">CONTACT US</h4>
                        <div className="flex items-center gap-3 mb-4 hover:text-black transition">
                            <FaMapMarkerAlt className="text-md flex-shrink-0" />
                            <a href="https://maps.google.com/?q=123+Design+Street,+City" target="_blank" rel="noopener noreferrer" className="text-md  ">Page when looking at its</a>
                        </div>
                        <div className="flex items-center gap-3 mb-4 hover:text-black transition">
                            <FaPhoneAlt className="text-md flex-shrink-0" />
                            <a href="tel:+011234567890" className="text-md">+01 1234567890</a>
                        </div>
                        <div className="flex items-center gap-3 hover:text-black transition">
                            <FaEnvelope className="text-md flex-shrink-0" />
                            <a href="mailto:demo@gmail.com" className="text-md">demo@gmail.com</a>
                        </div>
                    </div>
                </div>

                {/* Subscribe */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 justify-center space-x-4 mt-10">
                    <form className="flex gap-6 border-b-2 border-white">
                        <input type="email" placeholder="Enter Your Email" className=" w-full py-4 px-4 focus:outline-none bg-transparent text-white placeholder-gray-300"/>
                        <button className="w-40 py-4 text-white font-semibold hover:text-black transition">
                        SUBSCRIBE
                        </button>
                    </form>

                    {/* Social Media  */}
                    <div className="flex justify-center gap-6">

                        {/* Facebook */}
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-black transition">
                            <FaFacebookF className="text-[#31A8FF] text-2xl" />
                        </a>

                        {/* Twitter */}
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-black transition">
                            <FaTwitter className="text-[#31A8FF] text-2xl" />
                        </a>

                        {/* LinkedIn */}
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-black transition">
                            <FaLinkedinIn className="text-[#31A8FF] text-2xl" />
                        </a>

                        {/* Instagram */}
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-black transition">
                            <FaInstagram className="text-[#31A8FF] text-2xl" />
                        </a>
                    </div>
                </div>
            </section>

            {/* Copyright */}
            <section className="container-fluid text-sm text-gray-500 mt-10 text-center bg-white mx-auto py-4">
                2020 All Rights Reserved. Design by Free Html Templates Distributed by ThemeWagon
            </section>
        </footer>
    );
}

export default Footer;