import React from "react";
import { Link } from "react-router-dom";

function NewsSection() {

    return(
        <section className="sm:py-10 lg:py-20 px-4 sm:px-6 lg:px-8 mx-auto max-w-6xl">
            <h2 className="text-5xl font-bold items-center text-center mb-5">Our <span className="text-white"> Team </span></h2>

            <div className="flex flex-col lg:flex-row items-center lg:space-x-5 space-y-5 lg:space-y-0">
                <img src="/images/news-img.png" alt="News img" className="w-full h-[300px] sm:h-[400px] object-fill"/>

                <div className="flex flex-col text-white">
                    <h4 className="text-2xl">BLOOM Royika</h4>
                    <p className="text-sm mt-4 leading-relaxed text-white font-light tracking-wide">
                        many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there
                    </p>
                    <Link to="/news" className="mt-6 py-2 text-white hover:text-black transition text-start">
                        READ MORE
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default NewsSection;