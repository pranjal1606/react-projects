import { useState } from "react";
import { FiArrowRight, FiArrowLeft } from "react-icons/fi";

 function HeroSection() {
  const images = [
    "/images/banner-img1.png",
    "/images/banner-img2.png"
  ];

  const [index, setIndex] = useState(0);

  const nextImg = () => setIndex((index + 1) % images.length);
  const prevImg = () =>
    setIndex((index - 1 + images.length) % images.length);

  return (
    <section className="w-full bg-[#2ea0f8] py-10 px-4">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-4 grid-cols-2 gap-6 items-center">
          
          {/* LEFT TEXT */}
          <div className="flex flex-col text-white font-bold text-4xl tracking-wider leading-tight rotate-90">
            <span>DESIGN</span>
            <span>FOR</span>
            <span className="text-black">YOUR</span>
            <span className="text-black">HOUSE</span>
          </div>

          {/* IMAGE SLIDER BOX - spans 3 columns */}
          <div className="col-span-3 relative bg-blue-300 p-3 rounded-3xl">
            <div className="grid grid-cols-2 gap-4">
              {/* FIRST IMAGE */}
              <div className="overflow-hidden rounded-3xl bg-white shadow-md">
                <img
                  src={images[index]}
                  alt=""
                  className="w-full h-[420px] object-cover transition-opacity duration-700"
                />
              </div>

              {/* SECOND IMAGE */}
              <div className="overflow-hidden rounded-3xl bg-white shadow-md">
                <img
                  src={images[(index + 1) % images.length]}
                  alt=""
                  className="w-full h-[420px] object-cover transition-opacity duration-700"
                />
              </div>
            </div>

            {/* BUTTONS */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col gap-3">
              <button
                onClick={nextImg}
                className="w-12 h-12 flex items-center justify-center bg-white text-black rounded-full shadow-lg hover:bg-blue-300 transition"
              >
                <FiArrowRight size={22} />
              </button>

              <button
                onClick={prevImg}
                className="w-12 h-12 flex items-center justify-center bg-white text-black rounded-full shadow-lg hover:bg-blue-300 transition"
              >
                <FiArrowLeft size={22} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;