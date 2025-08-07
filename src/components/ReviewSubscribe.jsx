import React from 'react';
import ImageSubscribe from "../assets/images/ImageSubscribe.png"

function ReviewSubscribe() {
  return (
    <section className="mt-24">
      <div className="relative bg-gray-800 text-white">
        {/* Gambar Latar Belakang */}
        <img
          src={ImageSubscribe}
          alt="Living room with a large sofa"
          className="absolute inset-0 h-full w-full object-cover"
        />
        
        {/* Overlay Gelap */}
        <div className="absolute inset-0 bg-black opacity-40"></div>
        
        {/* Konten Teks */}
        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:px-8 sm:py-32 lg:px-12">
          <div className="text-center md:w-1/2 md:text-left lg:w-5/12">
            <h1 className="text-4xl font-bold md:text-5xl">
              Our Furniture Review
            </h1>
            <p className="mt-4 text-lg text-gray-200">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-[#2C2C2C] text-white">
        <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
            
            {/* Teks di Kiri */}
            <div className="text-center md:text-left">
              <h2 className="text-2xl font-semibold leading-snug lg:text-3xl">
                Subscribe to get attractive offers on our products
              </h2>
            </div>
            
            {/* Form Input di Kanan */}
            <div>
              <form className="flex w-full max-w-lg mx-auto md:mx-0">
                <input
                  type="email"
                  placeholder="E.g, youremail@mail.com"
                  className="w-full rounded-l-md border-none bg-white px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  required
                />
                <button
                  type="submit"
                  className="rounded-r-md bg-[#6D2E93] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#582575] focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  Subscribe
                </button>
              </form>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}

export default ReviewSubscribe;