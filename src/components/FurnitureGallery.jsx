import React from "react";

const GalleryItem = ({ src, alt, className = "" }) => (
  <div className={`group relative h-full w-full overflow-hidden rounded-2xl ${className}`}>
    <img
      src={src}
      alt={alt}
      className="h-full w-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
  </div>
);

function FurnitureGallery() {
  const galleryImages = [
    { src: "/src/assets/images/Gallery1.png", alt: "Modern living room with stylish sofa" },
    { src: "/src/assets/images/Gallery2.png", alt: "Minimalist wooden dining table" },
    { src: "/src/assets/images/Gallery3.png", alt: "Cozy bedroom with elegant lighting" },
    { src: "/src/assets/images/Gallery4.png", alt: "Sleek office desk setup" },
    { src: "/src/assets/images/Gallery5.png", alt: "Comfortable armchair in a reading nook" },
    { src: "/src/assets/images/Gallery6.png", alt: "Outdoor patio furniture set" },
  ];

  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* --- Header --- */}
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="inline-block w-auto rounded-full bg-[#F5F5F5] px-4 py-2 font-semibold text-[#6D2E93]">
            Check Our Collection
          </p>
          <h1 className="text-3xl font-semibold md:text-4xl">Our Furniture Gallery</h1>
          <p className="text-[#505050]">Explore Our Gallery of Inspiring Designs</p>
        </div>

        {/* --- Galeri--- */}
        <div className="mt-12 grid auto-rows-[250px] grid-cols-2 gap-4 md:grid-cols-4">
          <GalleryItem {...galleryImages[0]} className="md:col-span-2 md:row-span-2" />
          <GalleryItem {...galleryImages[1]} className="md:col-span-1" />
          <GalleryItem {...galleryImages[2]} className="md:col-span-1" />
          <GalleryItem {...galleryImages[3]} className="md:col-span-1" />
          <GalleryItem {...galleryImages[4]} className="md:col-span-1" />
          <GalleryItem {...galleryImages[5]} className="md:col-span-2" />
        </div>
      </div>
    </section>
  );
}

export default FurnitureGallery;