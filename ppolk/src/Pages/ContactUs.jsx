import React from "react";

//Components
import Navbar from "../Components/Navbar";
import ContactSection from "../Components/ContactSection";
import Footer from "../Components/Footer";

function ContactUs() {
    return (
        <div className="bg-[#2ea0f8]">
            <Navbar />
            <ContactSection />
            <Footer />
        </div>
    );
}

export default ContactUs;