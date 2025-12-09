import React from "react";

//Components
import Navbar from "../Components/Navbar";
import AboutSection from "../Components/AboutSection";
import Footer from "../Components/Footer";

function About() {
    return (
        <div className="bg-[#2ea0f8]">
            <Navbar />
            <AboutSection />
            <Footer />
        </div>
    );
}

export default About;