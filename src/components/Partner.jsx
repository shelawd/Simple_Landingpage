import React from "react";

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
    imageSrc: "/src/assets/images/ImageTable.png",
    imageAlt: "Dining Table",
  },
  {
    title: "Chairs",
    imageSrc: "/src/assets/images/ImageChair.png",
    imageAlt: "Chair",
  },
  {
    title: "Office Desks",
    imageSrc: "/src/assets/images/ImageDesks.png",
    imageAlt: "Office Desk",
  },
];

function Partner() {
  return (
    <div className="py-16 lg:py-24">
      {/* --- Bagian Logo Partner --- */}
      <div className="mb-16 flex flex-wrap items-center justify-center gap-x-10 gap-y-8 px-4 md:gap-x-16 lg:mb-24">
        <img src="/src/assets/icons/Lowe’s.png" alt="Lowe's logo" className="h-7 object-contain md:h-8" />
        <img src="/src/assets/icons/DeWalt.png" alt="DeWalt logo" className="h-7 object-contain md:h-8" />
        <img src="/src/assets/icons/Home Depot.png" alt="Home Depot logo" className="h-7 object-contain md:h-8" />
        <img src="/src/assets/icons/IKEA.png" alt="IKEA logo" className="h-7 object-contain md:h-8" />
        <img src="/src/assets/icons/Makita.png" alt="Makita logo" className="h-7 object-contain md:h-8" />
        <img src="/src/assets/icons/3M.png" alt="3M logo" className="h-7 object-contain md:h-8" />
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