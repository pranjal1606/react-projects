import React from "react";

//Components
import Navbar from "../Components/Navbar";
import HeroSection from "../Components/HeroSection";
import AboutSection from "../Components/AboutSection";
import DesignSection from "../Components/DesignSection";
import CompanySection from "../Components/CompanySection";
import FeedbackSection from "../Components/FeedbackSection";
import NewsSection from "../Components/NewsSection";
import ContactSection from "../Components/ContactSection";
import Footer from "../Components/Footer";

function Home() {
    return (
        <div className="bg-[#2ea0f8]">
            <Navbar />
            <HeroSection />
            <AboutSection />
            <DesignSection />
            <CompanySection />
            <FeedbackSection />
            <NewsSection />
            <ContactSection />
            <Footer />
        </div>
    );
}

export default Home;
