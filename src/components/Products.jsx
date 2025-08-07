import React from "react";
import image1 from "../assets/images/ImageProduct-1.png"
import image2 from "../assets/images/ImageProduct-2.png"
import image3 from "../assets/images/ImageProduct-3.png"
import image4 from "../assets/images/ImageProduct-4.png"
import image5 from "../assets/images/ImageProduct-5.png"
import image6 from "../assets/images/ImageProduct-6.png"
import image7 from "../assets/images/ImageProduct-7.png"
import image8 from "../assets/images/ImageProduct-8.png"

function ProductCard({ product }) {
  return (
    <div className="group relative overflow-hidden">
      {/* Gambar Produk */}
      <div className="overflow-hidden rounded-xl bg-[#F5F5F5]">
        <img
          src={product.image}
          alt={product.title}
          className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Info Produk */}
      <div className="mt-4">
        <h3 className="text-left font-semibold text-[#505050]">{product.title}</h3>
        <div className="mt-1 flex items-baseline gap-2">
          <p className="text-xs font-semibold text-[#9C9C9C] line-through">
            {product.price}
          </p>
          <p className="text-sm font-semibold text-[#121212]">
            {product.priceDiscount}
          </p>
        </div>
      </div>

      {/* Tombol Keranjang (Muncul saat hover) */}
      <div className="absolute top-4 right-4 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition hover:bg-gray-100">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </button>
      </div>
    </div>
  );
}


function Products() {
  const productData = [
    { image: image1, title: "Fabric Chair", price: "$105.00", priceDiscount: "$95.00" },
    { image: image2, title: "Wooden Table", price: "$120.00", priceDiscount: "$110.00" },
    { image: image3, title: "Modern Lamp", price: "$50.00", priceDiscount: "$40.00" },
    { image: image4, title: "Sleek Sofa", price: "$450.00", priceDiscount: "$425.00" },
    { image: image5, title: "Minimalist Bed", price: "$550.00", priceDiscount: "$500.00" },
    { image: image6, title: "Office Desk", price: "$250.00", priceDiscount: "$220.00" },
    { image: image7, title: "Cozy Armchair", price: "$180.00", priceDiscount: "$165.00" },
    { image: image8, title: "Bookshelf", price: "$130.00", priceDiscount: "$115.00" },
  ];

  return (
    <div className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* --- Bagian Header --- */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          
          {/* Kiri: Judul */}
          <div className="text-left">
            <p className="w-fit rounded-full bg-[#F5F5F5] px-4 py-2 font-semibold text-[#6D2E93]">
              Check Our Product
            </p>
            <h2 className="mt-3 text-3xl font-bold text-gray-800 lg:text-4xl">
              Crafted with excellence
            </h2>
          </div>

          {/* Kanan: Filter Tombol */}
          <div className="flex flex-wrap items-center justify-start gap-x-4 gap-y-2 lg:justify-end">
            <button className="rounded-full bg-black px-5 py-2 text-sm font-semibold text-white">
              Best Seller
            </button>
            <button className="rounded-full px-5 py-2 text-sm font-medium text-gray-500 hover:bg-gray-100">Chair</button>
            <button className="rounded-full px-5 py-2 text-sm font-medium text-gray-500 hover:bg-gray-100">Table</button>
            <button className="rounded-full px-5 py-2 text-sm font-medium text-gray-500 hover:bg-gray-100">Bed</button>
            <button className="rounded-full px-5 py-2 text-sm font-medium text-gray-500 hover:bg-gray-100">Closet</button>
          </div>
        </div>

        {/* --- Grid Produk --- */}
        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {productData.map((product, index) => (
            <ProductCard key={index} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Products;