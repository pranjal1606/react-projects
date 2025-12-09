import React from "react";

function ContactSection() {
  return (
    <section className="w-full py-16 px-4">
        <div className="max-w-7xl mx-auto">
            <h2 className="text-center text-4xl font-bold text-black mb-12"> 
                Contact <span className="text-white">Us</span>
            </h2>

            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <form className="flex flex-col gap-6">

                    <input type="text" placeholder="Name" className="w-full py-4 px-4 rounded-md bg-white text-gray-700 shadow-md focus:outline-none"/>
                    <input type="email" placeholder="Email" className="w-full py-4 px-4 rounded-md bg-white text-gray-700 shadow-md focus:outline-none"/>
                    <input type="text" placeholder="Phone Number" className="w-full py-4 px-4 rounded-md bg-white text-gray-700 shadow-md focus:outline-none"/>
                    <textarea placeholder="Massage" rows="5" className="w-full py-4 px-4 rounded-md bg-white text-gray-700 shadow-md focus:outline-none"> </textarea>
                    <button className="w-40 py-4 bg-black text-white font-semibold rounded-md shadow-md">
                    SEND
                    </button>
                </form>

                {/* Map */}
                <div className="w-full h-[450px]">
                    <iframe className="w-full h-full rounded-md shadow-md" loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" title="Google Map of Eiffel Tower" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.9810825274003!2d2.2922929156746453!3d48.85837397928768!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66fdebdf5b98d%3A0xdd54d39313718fc0!2sEiffel%20Tower!5e0!3m2!1sen!2sin!4v1684320000000!5m2!1sen!2sin"
                    > </iframe>
                </div>

            </div>
        </div>
    </section>
  );
}

export default ContactSection;