import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/css";
import "swiper/css/pagination";

// Partner data
const partners = [
  { name: "Kangaroo Cargo", image: "/dd1.png" },
  { name: "National Skill Development Corporation", image: "/dd1.png" },
  { name: "Ramaiah Medical College", image: "/dd1.png" },
  { name: "Ramaiah Institute of Technology", image: "/dd1.png" },
  { name: "Kangaroo Cargo", image: "/dd1.png" },
  { name: "National Skill Development Corporation", image: "/dd1.png" },
  { name: "Ramaiah Medical College", image: "/dd1.png" },
  { name: "Ramaiah Institute of Technology", image: "/dd1.png" },
];

const PartnersCarousel = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16 ">
      {/* Heading with animation */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
          Travellers
        </h2>
        <p className="text-gray-500 text-lg">Partners in the Journey</p>
      </motion.div>

      {/* Swiper carousel */}
      <div className="relative">
        <Swiper
          modules={[Pagination]}
          spaceBetween={30}
          slidesPerView={4}
          pagination={{ clickable: true, el: ".custom-swiper-pagination" }}
          breakpoints={{
            320: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 4 },
          }}
          className="pb-12"
        >
          {partners.map((partner, index) => (
            <SwiperSlide key={index}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group w-full h-72 sm:h-80 max-w-xs mx-auto bg-white hover:bg-blue-600 p-6 sm:p-8 rounded-2xl shadow hover:shadow-lg transition duration-300 flex flex-col items-center justify-center text-center mb-5 "
              >
                <img
                  src={partner.image}
                  alt={partner.name}
                  className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full object-contain mb-4"
                />
                <p className="font-semibold text-purple-900 group-hover:text-white text-sm sm:text-base px-2">
                  {partner.name}
                </p>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Pagination */}
        <div className="custom-swiper-pagination flex justify-center mt-6"></div>
      </div>

      {/* Inline styles for pagination bullets */}
      <style>{`
        .custom-swiper-pagination .swiper-pagination-bullet {
          width: 20px;
          height: 20px;
          background-color:gray;
          opacity: 0.5;
          
          border-radius: 9999px;
          margin: 0 6px;
          transition: all 0.3s ease;
        }
        .custom-swiper-pagination .swiper-pagination-bullet-active {
          background-color: #1D4ED8;
          opacity: 1;
          transform: scale(1.2);
        }
      `}</style>
    </div>
  );
};

export default PartnersCarousel;
