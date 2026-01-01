import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { motion } from "framer-motion";

export default function Banner() {
  const slides = [
    { id: 1, title: "Discover Indie Worlds", img: "https://i.ibb.co.com/39pvtpKG/codm-black-ops.webp" },
    { id: 2, title: "Play. Rate. Support.", img: "https://i.ibb.co.com/BVb9bW3W/shadow-fight-arena-banner.jpgp" },
    { id: 3, title: "Own Your Library", img: "https://i.ibb.co.com/m5jfFx7d/coc-banner.webpop" }
  ];
  return (
    <div className="relative grad-hero">
      <Swiper
        modules={[Autoplay, Pagination]}
        slidesPerView={1}
        loop
        speed={800}
        autoplay={{ delay: 3200, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        className="h-[56vh] sm:h-[68vh]"
      >
        {slides.map(s => (
          <SwiperSlide key={s.id}>
            <div className="w-full h-full relative">
              <img src={s.img} alt={s.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-white/10 backdrop-blur-[1px]" />


              <div className="absolute inset-0 flex items-center justify-center">


                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="text-center px-6 relative z-10"
                >
                  <motion.h1
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.6 }}
                    className="text-5xl sm:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-sky-400 via-violet-500 to-pink-500 animate-gradient drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)]"

                  >
                    {s.title}
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="mt-3 text-lg bg-clip-text text-transparent bg-gradient-to-r from-sky-300 via-purple-400 to-pink-400 animate-gradient drop-shadow-[0_1px_6px_rgba(0,0,0,0.3)]"
                  >
                    Gamehub — ArcadiaX
                  </motion.p>
                  <motion.a
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.45 }}
                    href="#popular"
                    className="inline-block mt-6 px-8 py-3 rounded-2xl bg-gradient-to-r from-sky-400 via-violet-500 to-pink-500 text-white font-semibold shadow-xl hover:scale-105 hover:shadow-2xl transition-transform"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    Explore Now
                  </motion.a>
                </motion.div>


              </div>

            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
