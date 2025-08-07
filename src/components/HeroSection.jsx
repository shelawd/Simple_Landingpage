import React from "react";
import heroImage from "../assets/images/Rectangle1.png"
import icon1 from "../assets/icons/Icon1.svg"
import icon2 from "../assets/icons/Icon2.svg"
import icon3 from "../assets/icons/Icon3.svg"
import icon4 from "../assets/icons/Icon4.svg"

function HeroSection() {
  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* --- Hero Main Section (Responsive) --- */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
          {/* Left Text Section */}
          <div className="md:w-1/2 space-y-6 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
              Flawless
              <br />
              Synchrony:
              <br />
              Comfort and Style
            </h1>
            <p className="text-base md:text-lg text-gray-500 max-w-xl mx-auto md:mx-0">
              Discover furniture that seamlessly blends comfort and elegance,
              enhancing the ambiance of your living space.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start pt-2">
              <button className="h-14 w-56 flex items-center justify-center rounded-full border border-black px-8 font-semibold hover:bg-black hover:text-white transition duration-200">
                Explore Our Offers
              </button>
              <button className="h-14 w-56 flex items-center justify-center gap-2 shadow-md rounded-full px-4 bg-white hover:bg-gray-100 transition">
                <div className="bg-white text-black rounded-full p-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <span className="text-gray-600 font-medium">Watch Video</span>
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="md:w-1/2 mt-10 md:mt-0">
            <img
              src={heroImage}
              alt="Comfortable yellow chair in a bright room"
              className="rounded-3xl lg:rounded-[48px] object-cover w-full h-auto shadow-xl"
            />
          </div>
        </div>

        {/* --- Features Floating Bar (Responsive) --- */}
        <div className="mt-16 flex justify-center px-4 lg:mt-24">
          <div className="flex w-full max-w-md flex-col items-stretch gap-y-6 rounded-3xl bg-white p-6 shadow-lg sm:p-8 lg:w-auto lg:max-w-none lg:flex-row lg:items-center lg:gap-x-8 lg:rounded-full lg:py-5 lg:px-8">
            {/* Feature 1 */}
            <div className="flex items-center gap-4">
              <img
                src={icon1}
                alt="Comfort icon"
                className="h-10 w-10 flex-shrink-0"
              />
              <div>
                <h4 className="font-semibold text-gray-800">Comfort</h4>
                <p className="text-sm text-gray-500">Cozy Seating</p>
              </div>
            </div>

            {/* Pembatas: hanya muncul di desktop */}
            <div className="hidden h-10 w-px bg-gray-200 lg:block" />

            {/* Feature 2 */}
            <div className="flex items-center gap-4">
              <img
                src={icon2}
                alt="Quality icon"
                className="h-10 w-10 flex-shrink-0"
              />
              <div>
                <h4 className="font-semibold text-gray-800">
                  Quality Assurance
                </h4>
                <p className="text-sm text-gray-500">Durable Materials</p>
              </div>
            </div>

            <div className="hidden h-10 w-px bg-gray-200 lg:block" />

            {/* Feature 3 */}
            <div className="flex items-center gap-4">
              <img
                src={icon3}
                alt="Shipping icon"
                className="h-10 w-10 flex-shrink-0"
              />
              <div>
                <h4 className="font-semibold text-gray-800">Free Shipping</h4>
                <p className="text-sm text-gray-500">No-Cost Delivery</p>
              </div>
            </div>

            <div className="hidden h-10 w-px bg-gray-200 lg:block" />

            {/* Feature 4 */}
            <div className="flex items-center gap-4">
              <img
                src={icon4}
                alt="Checkout icon"
                className="h-10 w-10 flex-shrink-0"
              />
              <div>
                <h4 className="font-semibold text-gray-800">Secure Checkout</h4>
                <p className="text-sm text-gray-500">Secure Payments</p>
              </div>
            </div>

            {/* Tombol "See More" */}
            <div className="w-full border-t border-gray-100 pt-6 lg:w-auto lg:border-none lg:pt-0 lg:pl-4">
              <button className="w-full rounded-full border border-gray-300 px-6 py-2 text-sm font-medium text-black transition hover:bg-black hover:text-white">
                See More
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;
