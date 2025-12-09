import React,{ useState} from "react";
import {Menu, X } from 'lucide-react';

function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    

    const navLinks = [
        { name: 'HOME', href: '/' },
        { name: 'ABOUT', href: '/about' },
        { name: 'DESIGN', href: '/design' },
        { name: 'COMPANY', href: '/company' },
        { name: 'NEWS', href: '/news' },
        { name: 'CONTACT US', href: '/contactus' },
       
    ];

  return (
    <nav className=" px-4 sm:px-6 lg:px-8  mx-auto">
        <div className="flex items-center justify-between mx-auto p-2">
            {/* Logo */}
            <div className="">
                <a href="/">
                    <img src="/images/logo.png" alt="logo" className="w-[100px] h-[30px] object-fill" />
                </a>
            </div>

            {/* Desktop Nav */}
            <div className="hidden lg:flex space-x-8 text-sm font-light tracking-wide items-center">
                {navLinks.map((link) => (
                    <a key={link.name} href={link.href} className="hover:bg-black text-white rounded-md p-2 transition">
                        {link.name}
                    </a>
                ))}
            </div>

            {/* Desktop search input */}
            <div className="hidden lg:flex items-center space-x-4">
                <div className="relative w-64">
                    <input
                        type="text"
                        className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
                        placeholder="Search..."
                    />
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z" />
                        </svg>
                    </span>
                </div>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden">
                <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-gray-800 hover:text-gray-600 focus:outline-none">
                    {mobileMenuOpen ? <X className="h-6 w-6"/> : <Menu className="h-6 w-6"/>}
                </button>
            </div>

            {/* Mobile menu */}
            {mobileMenuOpen && (
                <div className="absolute left-0 right-0 top-20 w-full bg-[#2ea0f8] shadow-lg p-4 z-40 lg:hidden">
                    <div className="space-y-2">
                        {navLinks.map((link) => (
                            <a key={link.name} href={link.href} className="block hover:bg-black text-white rounded-md p-2 transition">
                                {link.name}
                            </a>
                        ))}
                        
                        <div className="pt-4">
                            <div className="relative w-full">
                                <input
                                    type="text"
                                    className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
                                    placeholder="Search..."
                                />
                                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z" />
                                    </svg>
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    </nav>
  );
};

export default Navbar;
