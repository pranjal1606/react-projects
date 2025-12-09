import React from "react";

function CompanytSection() { 
    return(
        <section className="px-4 sm:px-6 lg:px-8 mx-auto max-w-6xl my-20">
           <h2 className="text-5xl font-bold text-start">Architecture <span className="text-white"> And Decor </span></h2>
           <p className="text-white leading-relaxed font-light tracking-wider text-sm mt-4 mb-10 text-start">Various versions have evolved over the years, sometimes by accident,</p>

           {/* Home Design */}
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mb-10">
                <img src="/images/company-img1.png" alt="Company office 1" className="w-full h-[400px] object-fill" />
                <div className="flex flex-col items-start">
                    <h4 className="text-3xl font-bold text-start">Home <span className="text-white"> Design </span></h4>
                    <p className="text-sm mt-4 leading-relaxed text-white font-light tracking-wide">
                        alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use
                    </p>
                    <button className="mt-6  py-2  text-white hover:text-black transition">
                        READ MORE
                    </button>
                </div>
            </div>

             {/* Office Desgin  */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mb-10">
                    <div className="flex flex-col items-start">
                        <h4 className="text-3xl font-bold text-start">Office <span className="text-white"> Design </span></h4>
                        <p className="text-sm mt-4 leading-relaxed text-white font-light tracking-wide">
                            alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use
                        </p>
                        <button className="mt-6  py-2  text-white hover:text-black transition">
                            READ MORE
                        </button>
                    </div>
                    <img src="/images/company-img2.png" alt="Company office 2" className="w-full h-[400px] object-fill" />
                </div>


                {/* Future Design  */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mb-10">
                    <img src="/images/company-img3.png" alt="Company office 3" className="w-full h-[400px] object-fill" />
                    <div className="flex flex-col items-start">
                        <h4 className="text-3xl font-bold text-start">Future <span className="text-white"> Design </span></h4>
                        <p className="text-sm mt-4 leading-relaxed text-white font-light tracking-wide">
                            alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use
                        </p>
                        <button className="mt-6  py-2  text-white hover:text-black transition">
                            READ MORE
                        </button>
                    </div>
                </div>
        </section> 
    );
}

export default CompanytSection;