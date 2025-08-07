import React from "react";
import { FaStar } from "react-icons/fa";
import imageSofa from "../assets/images/ImageSofa.png"
import ImageNightStand from "../assets/images/ImageNightStand.png"
import imageBedroom from "../assets/images/ImageBedroom.png"
import imageSubtract from "../assets/icons/Subtract.png"
import imageFrame1 from "../assets/images/Frame1.png"
import imageFrame2 from "../assets/images/Frame2.png"
import iconSofa from "../assets/icons/icon-sofa.png"
import iconHammer from "../assets/icons/icon-hammer.png"
import iconCommand from "../assets/icons/icon-command.png"

const Rating = ({ stars, score, label }) => (
  <div>
    <div className="flex items-center gap-1">
      {/* Membuat 5 bintang berdasarkan nilai 'stars' */}
      {[...Array(stars)].map((_, index) => (
        <FaStar key={index} className="text-yellow-400 text-left" />
      ))}
    </div>
    <p className="mt-2 text-sm text-gray-300 text-left">
      <strong>{score}</strong> / 5 rating
    </p>
    <p className="mt-1 font-semibold text-white text-left">{label}</p>
  </div>
);

const ProductCard = ({ title, imageSrc, imageAlt }) => (
  <div className="flex flex-col items-center gap-4 rounded-3xl bg-[#EDEDED] p-6 mt-12 text-center sm:flex-row sm:text-left">
    <div className="flex flex-col items-center space-y-4 sm:items-start">
      <p className="text-xl font-semibold text-black sm:text-2xl">{title}</p>
      <button className="w-fit rounded-full bg-white px-6 py-2 text-sm text-black shadow-sm transition hover:shadow-md">
        See More
      </button>
    </div>
    <div className="w-3/5 flex-shrink-0 sm:w-2/5">
      <img
        src={imageSrc}
        alt={imageAlt}
        className="h-auto w-full object-contain"
      />
    </div>
  </div>
);

// Data produk
const products = [
  {
    title: "Sofa",
    imageSrc: imageSofa,
    imageAlt: "Sofa",
  },
  {
    title: "Nightstand",
    imageSrc: ImageNightStand,
    imageAlt: "Nightstand",
  },
  {
    title: "Bedroom",
    imageSrc: imageBedroom,
    imageAlt: "Bedroom",
  },
];

function Quality() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white py-16 px-4 sm:px-8">
      <div>
        {/* Section pertama */}
        <div className="flex flex-col md:flex-row items-center gap-12 max-w-7xl mx-auto">
          <div className="md:w-1/2 space-y-6">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 leading-tight text-left">
              Elevate the Quality of Your Space without Compromise
            </h1>
            <p className="text-gray-600 text-left">
              Indulge in the pinnacle of furniture quality. Our offerings are
              artfully fashioned with an unwavering dedication to excellence.
              From the most exquisite materials to masterful craftsmanship, each
              creation exudes durability, comfort, and enduring elegance.
              Enhance your space with the confidence of unparalleled quality and
              timeless beauty.
            </p>
            <div>
              <ul className="mt-8 space-y-4">
                <li className="flex items-center">
                  <img src={imageSubtract} alt="" />
                  <span className="ms-4 text-[#191A15] font-semibold">
                    Experience Unparalleled Quality
                  </span>
                </li>
                <li className="flex items-center">
                  <img src={imageSubtract} alt="" />
                  <span className="ms-4 text-[#191A15] font-semibold">
                    Built to Last for Generations
                  </span>
                </li>
                <li className="flex items-center">
                  <img src={imageSubtract} alt="" />
                  <span className="ms-4 text-[#191A15] font-semibold">
                    Loved by Customers Worldwide
                  </span>
                </li>
              </ul>
              <div className="mt-8 text-left">
                <a
                  href="#"
                  className="inline-block bg-black text-white font-semibold py-3 px-8 rounded-full shadow-md hover:bg-gray-800 transition-colors"
                >
                  Shop Now
                </a>
              </div>
            </div>
          </div>
          <div className="md:w-1/2">
            <img
              className="w-full h-auto rounded-lg"
              src={imageFrame1}
              alt="High-quality bedroom furniture with elegant design"
            />
          </div>
        </div>

        {/* Section kedua */}
        <div className="grid grid-cols-1 gap-6 px-4 md:grid-cols-2 lg:grid-cols-3 xl:px-6">
          {products.map((product, index) => (
            <ProductCard
              key={index}
              title={product.title}
              imageSrc={product.imageSrc}
              imageAlt={product.imageAlt}
            />
          ))}
        </div>

        {/* Section ketiga */}
        <div className="flex flex-col md:flex-row items-center gap-12 max-w-7xl mx-auto mt-25">
          {/* Kiri */}
          <div className="md:w-1/2">
            <img
              className="w-full h-auto rounded-lg"
              src={imageFrame2}
              alt="High-quality bedroom furniture with elegant design"
            />
          </div>
          {/* Kanan */}
          <div className="md:w-1/2 space-y-6">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 leading-tight text-left">
              Elevate Your Spirits with Cozy Furniture.
            </h1>
            <p className="text-gray-600 text-left">
              Your environment wields a deep influence on your emotional state.
              Uncover the power of our premium furniture to metamorphose your
              surroundings into a sanctuary of contentment and joy. Craft an
              atmosphere that fosters your well-being and uplifts your mood with
              a harmonious fusion of style and comfort.
            </p>
            <div>
              <ul className="mt-8 space-y-4">
                <li className="flex items-center">
                  <img src={imageSubtract} alt="" />
                  <span className="ms-4 text-[#191A15] font-semibold">
                    Unmatched Comfort
                  </span>
                </li>
                <li className="flex items-center">
                  <img src={imageSubtract} alt="" />
                  <span className="ms-4 text-[#191A15] font-semibold">
                    Crafted for Quality
                  </span>
                </li>
                <li className="flex items-center">
                  <img src={imageSubtract} alt="" />
                  <span className="ms-4 text-[#191A15] font-semibold">
                    Stylish Elegance
                  </span>
                </li>
              </ul>
              <div className="mt-8 text-left">
                <a
                  href="#"
                  className="inline-block bg-black text-white font-semibold py-3 px-8 rounded-full shadow-md hover:bg-gray-800 transition-colors"
                >
                  Shop Now
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Section keempat */}
        <div className="bg-black text-white p-8 sm:p-16 mt-25">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 lg:gap-16">
            {/* Kiri */}
            <div className="md:w-1/2 flex flex-col">
              <h1 className="text-3xl font-semibold text-left">
                Our Commitment to Ensuring Your Satisfaction
              </h1>
              <p className="text-left mt-10">
                We proudly uphold an unswerving dedication to both quality and
                ensuring your satisfaction. With a history of excellence, we
                offer you the finest furniture and a trustworthy service you can
                rely on.
              </p>
              <div className="mt-10 flex gap-8 sm:gap-12">
                <Rating stars={5} score="4.9" label="Quality" />
                <Rating stars={5} score="4.8" label="Customer Satisfaction" />
              </div>
            </div>

            {/* Kanan */}
            <div className="md:w-1/2 flex flex-col gap-10">
              {/* Item 1 */}
              <div className="flex items-start gap-5">
                <img
                  src={iconSofa}
                  alt="Sofa Icon"
                  className="w-8 h-8 shrink-0 mt-1"
                />
                <div>
                  <h4 className="font-bold text-xl text-white text-left">
                    Quality Craftsmanship
                  </h4>
                  <p className="mt-1 text-gray-300 text-left">
                    Our furniture is meticulously handcrafted to stand the test
                    of time, ensuring it can be enjoyed for generations to come.
                  </p>
                </div>
              </div>

              {/* Item 2 */}
              <div className="flex items-start gap-5">
                <img
                  src={iconHammer}
                  alt="Hammer Icon"
                  className="w-8 h-8 shrink-0 mt-1"
                />
                <div>
                  <h4 className="font-bold text-xl text-white text-left">
                    Extensive Selection
                  </h4>
                  <p className="mt-1 text-gray-300 text-left">
                    Discover a wide variety of styles and options to suit your
                    unique preferences and needs.
                  </p>
                </div>
              </div>

              {/* Item 3 */}
              <div className="flex items-start gap-5">
                <img
                  src={iconCommand}
                  alt="Support Icon"
                  className="w-8 h-8 shrink-0 mt-1"
                />
                <div>
                  <h4 className="font-bold text-xl text-white text-left">
                    Dedicated Customer Support
                  </h4>
                  <p className="mt-1 text-gray-300 text-left">
                    Quickly navigate you and engage with your audience.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Quality;
