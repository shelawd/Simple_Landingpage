import React from 'react';

// Data untuk link bisa diletakkan di luar agar komponen lebih bersih
const footerLinks = {
  category: ['Living Room', 'Bed Room', 'Kitchen', 'Bath Room'],
  popularProduct: ['Single Sofa Black', 'Wooden Bookcase', 'Wooden Chair', 'Luxury White Bed'],
  sitemap: ['Product', 'Services', 'Article', 'About Us'],
  followUs: ['Facebook', 'Instagram', 'TikTok', 'Youtube'],
};

// Komponen kecil untuk setiap kolom link agar kode tidak berulang
const FooterLinkColumn = ({ title, links }) => (
  <div>
    <h3 className="font-bold text-lg mb-4 text-gray-900">{title}</h3>
    <ul className="space-y-3">
      {links.map((link) => (
        <li key={link}>
          <a href="#" className="text-gray-600 hover:text-purple-700 transition-colors">
            {link}
          </a>
        </li>
      ))}
    </ul>
  </div>
);


function Footer() {
  return (
    // Mengganti mt-25 yang tidak standar dengan mt-24
    <footer className="bg-white text-gray-800 py-16 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* === Bagian Atas Footer (Grid Kolom) === */}
        {/* STRATEGI GRID BARU:
          - Mobile (default): 2 kolom, dengan logo memakan lebar penuh.
          - Desktop (lg): 6 kolom, untuk fleksibilitas penempatan.
        */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
          
          {/* Kolom 1: Logo & Deskripsi */}
          {/* Di mobile: memakan 2 kolom (lebar penuh). Di desktop: memakan 2 dari 6 kolom. */}
          <div className="col-span-2 lg:col-span-2">
            <h2 className="text-3xl font-extrabold text-black">LOGO</h2>
            <p className="mt-4 text-gray-600 max-w-xs">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
          </div>

          {/* Kolom 2: Category */}
          <FooterLinkColumn title="Category" links={footerLinks.category} />

          {/* Kolom 3: Popular Product */}
          <FooterLinkColumn title="Popular Product" links={footerLinks.popularProduct} />

          {/* Kolom 4: Sitemap */}
          <FooterLinkColumn title="Sitemap" links={footerLinks.sitemap} />

          {/* Kolom 5: Follow Us */}
          <FooterLinkColumn title="Follow Us" links={footerLinks.followUs} />

        </div>

        {/* === Bagian Bawah Footer (Garis & Copyright) === */}
        <div className="mt-12 border-t border-gray-200 pt-8">
          <p className="text-sm text-gray-500 text-center md:text-left">
            © {new Date().getFullYear()} by Logo Furniture. All rights reserved.
          </p>
        </div>
        
      </div>
    </footer>
  );
}

export default Footer;