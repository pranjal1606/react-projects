import React from "react";

//Components
import Navbar from "../Components/Navbar";
import NewsSection from "../Components/NewsSection";
import Footer from "../Components/Footer";

function News() {
    return (
        <div className="bg-[#2ea0f8]">
            <Navbar />
            <NewsSection />
            <Footer />
        </div>
    );
}

export default News;
