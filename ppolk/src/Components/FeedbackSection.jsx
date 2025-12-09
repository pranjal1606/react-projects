import React, { useState, useEffect } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

function FeedbackSection() {
    const testimonials = [
        {
            id: 1,
            name: "JOY MARO",
            image: "/images/client-img1.png",
            text: "ipsium dolor sit amet, consectetur adipiscing elit, sed veniam, quis nostrud exercitation ullamco"
        },
        {
            id: 2,
            name: "KINPA LOMI",
            image: "/images/client-img2.png",
            text: "ipsium dolor sit amet, consectetur adipiscing elit, sed veniam, quis nostrud exercitation ullamco"
        },
    ];

    const [index, setIndex] = useState(0);
    const [direction, setDirection] = useState("next");

    // Always show exactly 2 items
    const visibleCount = 2;

    // Duplicate list so loop never breaks (fix for small arrays)
    const loopedList = [...testimonials, ...testimonials];

    const nextSlide = () => {
        setDirection("next");
        setIndex((prev) => prev + 1);
    };

    const prevSlide = () => {
        setDirection("prev");
        setIndex((prev) => (prev - 1 + loopedList.length) % loopedList.length);
    };

    // Auto slide
    useEffect(() => {
        const timer = setInterval(nextSlide, 4000);
        return () => clearInterval(timer);
    }, []);

    // Get exactly 2 items continuously
    const current = [
        loopedList[index % loopedList.length],
        loopedList[(index + 1) % loopedList.length],
    ];

    return (
        <section className="px-4 sm:px-6 lg:px-8 mx-auto max-w-8xl py-20 bg-white">
            <style>{`
                @keyframes slideInRight {
                    0% { opacity: 0; transform: translateX(80px); }
                    100% { opacity: 1; transform: translateX(0); }
                }
                @keyframes slideInLeft {
                    0% { opacity: 0; transform: translateX(-80px); }
                    100% { opacity: 1; transform: translateX(0); }
                }
                .slide-next {
                    animation: slideInRight 0.6s ease-out;
                }
                .slide-prev {
                    animation: slideInLeft 0.6s ease-out;
                }
            `}</style>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-start mb-10 p-4">
                Client <span className="text-[#2ea0f8]"> Says </span>
            </h2>

            <div className="w-full max-w-6xl mx-auto flex items-center justify-between gap-3 sm:gap-6">

                <button onClick={prevSlide} className="text-2xl sm:text-4xl text-gray-700 hover:text-black transition flex-shrink-0">
                    <FiChevronLeft />
                </button>

                <div className="flex-1 overflow-hidden">
                    <div
                        className={`flex flex-col lg:flex-row justify-between gap-6 lg:gap-10 ${
                            direction === "next" ? "slide-next" : "slide-prev"
                        }`}
                    >
                        {current.map((item, idx) => (
                            <div key={`${item.id}-${idx}`} className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 flex-1">
                                <div className="p-3 flex-shrink-0">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-24 h-24 sm:w-30 sm:h-30 object-fill rounded"
                                    />
                                </div>

                                <div className="flex-1 text-center sm:text-left">
                                    <h3 className="text-lg sm:text-xl font-bold text-gray-900">{item.name}</h3>
                                    <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mt-2">
                                        {item.text}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <button
                    onClick={nextSlide}
                    className="text-2xl sm:text-4xl text-gray-700 hover:text-black transition flex-shrink-0"
                >
                    <FiChevronRight />
                </button>

            </div>
        </section>
    );
}

export default FeedbackSection;
