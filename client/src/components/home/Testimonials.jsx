import React from 'react';
import { Star } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';
import '@/css/testimonials.css';
import ShinyText from "@/components/ShinyText";

// Updated data structure as requested: Name, Quote, Stars only.
const testimonials = [
  {
    name: "Raj Nikam",
    quote: "The AI-powered interview prep was a game-changer. Landed my dream job at a top tech company!",
    stars: 5,
  },
  {
    name: "Parvej Mulani",
    quote: "The industry insights helped me pivot my career successfully. The salary data was spot-on!",
    stars: 5,
  },
  {
    name: "Joyti Gawade",
    quote: "My resume's ATS score improved significantly. Got more interviews in two weeks than in six months!",
    stars: 5,
  },
  {
    name: "Arjun Mehta",
    quote: "The guidance I received here was exceptional. Completing my final year project seemed daunting, but their clear roadmap made it achievable.",
    stars: 5,
  },
  {
    name: "Sneha Kapoor",
    quote: "Fantastic service! The team is incredibly knowledgeable and supportive. They helped me understand complex concepts with ease.",
    stars: 5,
  },
  {
    name: "Vikram Reddy",
    quote: "A reliable platform that genuinely cares about student success. The resources provided were top-notch.",
    stars: 5,
  }
];

const Testimonials = () => {
  const swiperRef = React.useRef(null);
  const timeoutRef = React.useRef(null);

  const handleInteractionStart = () => {
    if (swiperRef.current && swiperRef.current.autoplay) {
      swiperRef.current.autoplay.stop();
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    }
  };

  const handleInteractionEnd = () => {
    if (swiperRef.current && swiperRef.current.autoplay) {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);

      timeoutRef.current = setTimeout(() => {
        if (swiperRef.current && swiperRef.current.autoplay) {
          swiperRef.current.autoplay.start();
        }
      }, 3000);
    }
  };

  return (
    <section className="py-12 md:py-20 overflow-hidden bg-transparent relative">
      <div className="container mx-auto px-4 mb-10 md:mb-16 text-center">
        <h1 className="text-4xl md:text-7xl font-black mb-2 md:mb-4 dark:text-white text-black leading-tight animate-fade-in">
          What Our Users Say
        </h1>
        <p className="section-subtitle">
          <ShinyText
            text="Read trusted reviews from our satisfied students who have experienced our exceptional services firsthand."
            disabled={false}
            speed={3}
            className="section-subtitle"
          />
        </p>
      </div>

      <div className="testimonial-container relative w-full"
        onMouseEnter={handleInteractionStart}
        onMouseLeave={handleInteractionEnd}
      >
        <Swiper
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onTouchStart={handleInteractionStart}
          onTouchEnd={handleInteractionEnd}
          modules={[Autoplay, FreeMode]}
          spaceBetween={20}
          slidesPerView="auto"
          centeredSlides={true}
          loop={true}
          speed={8000}
          freeMode={true}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
            waitForTransition: false,
          }}
          breakpoints={{
            768: {
              spaceBetween: 40,
              centeredSlides: false
            }
          }}
          className="testimonial-swiper py-12 md:py-24"
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index} className="w-auto!">
              <div className="testimonial-card unified-card shadow-lg hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_20px_50px_rgba(0,224,255,0.1)] hover:scale-[1.03] cursor-grab active:cursor-grabbing">
                <div className="flex flex-col h-full justify-between">

                  {/* Top Section: Stars & Quote */}
                  <div>
                    <div className="testimonial-stars mb-4">
                      {[...Array(testimonial.stars)].map((_, i) => (
                        <Star key={i} size={20} fill="currentColor" stroke="none" />
                      ))}
                    </div>
                    <p className="testimonial-quote">
                      "{testimonial.quote}"
                    </p>
                  </div>

                  {/* Bottom Section: Name only */}
                  <div className="mt-6 pt-4 border-t border-border/20">
                    <h4 className="testimonial-name">{testimonial.name}</h4>
                  </div>

                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;
