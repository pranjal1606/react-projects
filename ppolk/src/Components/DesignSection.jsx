import React from "react";
import { Link } from "react-router-dom";

function DesignSection() {

    const imageData = [
        { id: 1, src: "/images/img-1.png", alt: "Design Work 1", height: "h-[620px]" },
        { id: 2, src: "/images/img-2.png", alt: "Design Work 2.1", height: "h-[290px]" },
        { id: 3, src: "/images/img-3.png", alt: "Design Work 2.2", height: "h-[306px]" },
        { id: 4, src: "/images/img-4.png", alt: "Design Work 3", height: "h-[620px]" },
    ];

    return(
       <section className="px-4 sm:px-6 lg:px-8 mx-auto max-w-6xl mt-20">
            <div className="flex flex-col justify-center items-center">
                <h2 className="text-5xl font-bold text-center">
                Our Interior <span className="text-white">Design Work</span>
                </h2>
                <p className="text-white leading-relaxed font-light tracking-wider text-sm mt-4 mb-10 text-center">
                All the Lorem Ipsum generators on the Internet tend to repeat text. All the Lorem Ipsum generators on the Internet tend.
                </p>

                {/* Images */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full">

               
                    <div className="relative group overflow-hidden shadow-md">
                        <img 
                            src={imageData[0].src} 
                            alt={imageData[0].alt} 
                            className={`w-full ${imageData[0].height} object-cover transition-opacity duration-300 group-hover:opacity-50`}
                        />
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white bg-white bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <h3 className="text-3xl font-bold">DESIGN WORK</h3>
                            <p className="text-sm mt-4 max-w-xs leading-relaxed">
                                There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form
                            </p>
                            <Link to="/design" className="mt-6 px-6 py-2 border-2 border-white text-white font-semibold hover:text-black transition inline-block">
                                READ MORE
                            </Link>
                        </div>
                    </div>

                    <div className="flex flex-col gap-6">
                        
                        <div className="relative group overflow-hidden shadow-md">
                            <img 
                                src={imageData[1].src} 
                                alt={imageData[1].alt} 
                                className={`w-full ${imageData[1].height} object-cover transition-opacity duration-300 group-hover:opacity-50`}
                            />
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white bg-white bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <h3 className="text-2xl font-bold">DESIGN WORK</h3>
                                <p className="text-xs mt-2 max-w-xs leading-relaxed">
                                    There are many variations of passages of Lorem Ipsum available
                                </p>
                                <Link to="/design" className="mt-4 px-4 py-1 border-2 border-white text-white font-semibold text-sm hover:text-black transition inline-block">
                                    READ MORE
                                </Link>
                            </div>
                        </div>

                        <div className="relative group overflow-hidden shadow-md">
                            <img 
                                src={imageData[2].src} 
                                alt={imageData[2].alt} 
                                className={`w-full ${imageData[2].height} object-cover transition-opacity duration-300 group-hover:opacity-50`}
                            />
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white bg-white bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <h3 className="text-2xl font-bold">DESIGN WORK</h3>
                                <p className="text-xs mt-2 max-w-xs leading-relaxed">
                                    There are many variations of passages of Lorem Ipsum available
                                </p>
                                <Link to="/design" className="mt-4 px-4 py-1 border-2 border-white text-white font-semibold text-sm hover:text-black transition inline-block">
                                    READ MORE
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="relative group overflow-hidden shadow-md">
                        <img 
                            src={imageData[3].src} 
                            alt={imageData[3].alt} 
                            className={`w-full ${imageData[3].height} object-cover transition-opacity duration-300 group-hover:opacity-50`}
                        />
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white bg-white bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <h3 className="text-3xl font-bold">DESIGN WORK</h3>
                            <p className="text-sm mt-4 max-w-xs leading-relaxed">
                                There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form
                            </p>
                            <Link to="/design" className="mt-6 px-6 py-2 border-2 border-white text-white font-semibold hover:text-black transition inline-block">
                                READ MORE
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Button See More */}
                <div>
                    <button className="p-3 px-6 bg-gray-500 text-white tracking-wider hover:bg-white hover:text-black font-light my-12 rounded-md">
                        See More
                    </button>
                </div>
            </div>
        </section>

    );
}

export default DesignSection;