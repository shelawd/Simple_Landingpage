import React from 'react';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

// Data untuk testimoni
const testimonialsData = [
  {
    name: 'Michael Roberts',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974',
    rating: 5,
    quote: "I recently purchased a beautiful dining table and it has completely transformed our dining area. The craftsmanship and attention to detail are truly remarkable..."
  },
  {
    name: 'Marta Brown',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070',
    rating: 5,
    quote: "My experience has been consistently outstanding with their products, and every piece has exceeded my expectations..."
  },
  {
    name: 'David Chen',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974',
    rating: 4,
    quote: "I am beyond pleased with the quality of the recliner chair I ordered. The comfort it provides is beyond compare, and the modern design complements our living room..."
  },
  {
    name: 'Sarah Johnson',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974',
    rating: 5,
    quote: "The customer support team was incredibly helpful throughout the process from selection to delivery. A truly seamless experience."
  }
];

const StarRating = ({ rating }) => (
  <div className="flex items-center gap-1">
    {[...Array(5)].map((_, index) => (
      <FaStar
        key={index}
        className={index < rating ? 'text-yellow-400' : 'text-gray-300'}
      />
    ))}
  </div>
);

function Testimonials() {
  return (
    <section className="bg-gray-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* --- Header Section --- */}
        <div className="mb-12 text-center">
          <p className="inline-block rounded-full bg-[#ECECEC] px-4 py-2 font-semibold text-[#6D2E93]">
            Testimonial Section
          </p>
          <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
            What Our Customer Say
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[#505050]">
            Discover the Stories and Experiences of Our Delighted Customers
          </p>
        </div>

        {/* --- Testimonials Slider --- */}
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={30}
          loop={true}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          navigation={true}
          breakpoints={{
            640: { // Mobile (lebar 640px ke atas)
              slidesPerView: 1,
              spaceBetween: 20,
            },
            768: { // Tablet (lebar 768px ke atas)
              slidesPerView: 2,
              spaceBetween: 30,
            },
            1024: { // Desktop (lebar 1024px ke atas)
              slidesPerView: 3,
              spaceBetween: 30,
            },
          }}
          className="mySwiper"
        >
          {testimonialsData.map((testimonial, index) => (
            <SwiperSlide key={index} className="pb-12">
              <div className="flex h-full flex-col rounded-xl bg-white p-8 shadow-lg">
                <div className="text-4xl text-gray-800">
                  <FaQuoteLeft />
                </div>
                <p className="mt-6 flex-grow text-gray-700">
                  {testimonial.quote}
                </p>
                <div className="mt-8 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <img 
                      src={testimonial.avatar} 
                      alt={testimonial.name}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                    <p className="font-semibold text-gray-800">{testimonial.name}</p>
                  </div>
                  <StarRating rating={testimonial.rating} />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default Testimonials;