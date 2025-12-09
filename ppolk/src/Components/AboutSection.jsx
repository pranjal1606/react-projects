import React from "react";
import { FiPlay } from "react-icons/fi";

function AboutSection() {
  return (
    <section className="px-4 sm:px-6 lg:px-8  mx-auto max-w-6xl mt-20">
         <div className="grid lg:grid-cols-4 grid-cols-2 gap-6 items-center">
            <div className="col-span-2 flex flex-col items-start space-y-4 p-3">
                <h2 className="text-5xl font-bold">About <span className="text-white">Company </span></h2>
                <p className="text-white leading-relaxed font-light tracking-wide mb-10">there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefinedthere isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined</p>
                {/* Play Button  */}
                <div className="relative flex items-center justify-center">
                    {/* Outer Pulse Ring */}
                    <span className="absolute w-10 h-10 rounded-full bg-white animate-ping opacity-70"></span>

                    {/* Main Black Button */}
                    <button className="relative w-12 h-12 rounded-full bg-black text-white flex items-center justify-center shadow-xl">
                        <FiPlay size={24} className="ml-1" />
                    </button>
                </div>
            </div>
            <div className="col-span-2 items-center justify-center flex mb-10">
                <img src="/images/about-img.png" alt="About Company" className="w-full h-[400px] object-fill" />
            </div>
        </div>    
    </section>
  );
}

export default AboutSection;