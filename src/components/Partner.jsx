import React from "react";
import tableImage from "../assets/images/ImageTable.png";
import chairImage from "../assets/images/ImageChair.png";
import deskImage from "../assets/images/ImageDesks.png";
import lowesLogo from "../assets/icons/Lowe’s.png"; 
import dewaltLogo from "../assets/icons/DeWalt.png";
import homeDepotLogo from "../assets/icons/Home Depot.png";
import ikeaLogo from "../assets/icons/IKEA.png";
import makitaLogo from "../assets/icons/Makita.png";
import mLogo from "../assets/icons/3M.png";

function ProductCard({ title, imageSrc, imageAlt }) {
  return (
    // KARTU PRODUK:
    <div className="flex flex-col items-center gap-4 rounded-3xl bg-[#EDEDED] p-6 text-center sm:flex-row sm:text-left">
      {/* Kiri: Teks + Tombol */}
      <div className="flex flex-col items-center space-y-4 sm:items-start">
        <p className="text-xl font-semibold text-black sm:text-2xl">{title}</p>
        <button className="w-fit rounded-full bg-white px-6 py-2 text-black shadow-sm transition hover:shadow-md">
          See More
        </button>
      </div>

      {/* Kanan: Gambar */}
      <div className="w-3/5 flex-shrink-0 sm:w-2/5">
        <img
          src={imageSrc}
          alt={imageAlt}
          className="h-auto w-full object-contain"
        />
      </div>
    </div>
  );
}

const products = [
  {
    title: "Dining Tables",
    imageSrc: tableImage,
    imageAlt: "Dining Table",
  },
  {
    title: "Chairs",
    imageSrc: chairImage,
    imageAlt: "Chair",
  },
  {
    title: "Office Desks",
    imageSrc: deskImage,
    imageAlt: "Office Desk",
  },
];

function Partner() {
  return (
    <div className="py-16 lg:py-24">
      {/* --- Bagian Logo Partner --- */}
      <div className="mb-16 flex flex-wrap items-center justify-center gap-x-10 gap-y-8 px-4 md:gap-x-16 lg:mb-24">
        <img src={lowesLogo} alt="Lowe's logo" className="h-7 object-contain md:h-8" />
        <img src={dewaltLogo} alt="DeWalt logo" className="h-7 object-contain md:h-8" />
        <img src={homeDepotLogo} alt="Home Depot logo" className="h-7 object-contain md:h-8" />
        <img src={ikeaLogo} alt="IKEA logo" className="h-7 object-contain md:h-8" />
        <img src={makitaLogo} alt="Makita logo" className="h-7 object-contain md:h-8" />
        <img src={mLogo} alt="3M logo" className="h-7 object-contain md:h-8" />
      </div>

      {/* --- Bagian Produk --- */}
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
    </div>
  );
}

export default Partner;