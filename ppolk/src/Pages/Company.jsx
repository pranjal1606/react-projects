import react from 'react';

//Components
import Navbar from '../Components/Navbar';
import CompanySection from '../Components/CompanySection';
import Footer from '../Components/Footer';

function Home() {
    return (
        <div className="bg-[#2ea0f8]">
            <Navbar />
            <CompanySection />
            <Footer />
        </div>
    );
}

export default Home;