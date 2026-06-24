import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ShinyText from "@/components/ShinyText";
import { expertises } from "@/features/home/data/expertise";
import ExpertiseCard from "./ExpertiseCard";

const Expertise = () => {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    setIsTouchDevice(typeof window !== "undefined" && window.matchMedia("(hover: none)").matches);
  }, []);

  const handleCardClick = (index, title) => {
    if (!isTouchDevice) {
      navigate(`/team?filter=${encodeURIComponent(title)}`);
      return;
    }
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="pt-16 md:pt-24 pb-3 md:pb-6 relative overflow-hidden bg-transparent transition-colors duration-300" id="expertise">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-afb/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center mb-12 md:mb-20">
          <h2 className="text-3xl md:text-7xl font-black mb-2 md:mb-4 dark:text-white text-black leading-tight animate-fade-in">
            Our Expertise
          </h2>

          <div className="max-w-xl mx-auto">
            <p className="section-subtitle">
              <ShinyText
                text="Our multidisciplinary approach blends raw engineering power with cosmic design principles to navigate the complex digital landscape."
                disabled={false}
                speed={3}
                className="section-subtitle"
              />
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8 justify-center">
          {expertises.map((item, index) => (
            <ExpertiseCard
              key={index}
              item={item}
              index={index}
              isActive={activeIndex === index}
              isTouchDevice={isTouchDevice}
              handleCardClick={handleCardClick}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;
