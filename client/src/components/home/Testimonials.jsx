import React from 'react';
import { Star } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';
import './Testimonials.css';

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
    <section className="py-20 overflow-hidden bg-background relative">
      <div className="container mx-auto px-4 mb-16 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
          What Our Users Say
        </h2>
        <p className="testimonial-subtitle">
          Read trusted reviews from our satisfied students who have experienced our exceptional services firsthand.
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
          spaceBetween={30}
          slidesPerView="auto"
          loop={true}
          speed={6000} // Slow continuous scroll
          freeMode={true} // Allow manual dragging/scrolling
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
          }}
          className="testimonial-swiper py-10"
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index} className="!w-auto">
              <div className="testimonial-card shadow-lg hover:shadow-xl cursor-grab active:cursor-grabbing">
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
