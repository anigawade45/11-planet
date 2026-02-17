import React, { useEffect } from "react";
import '@/css/instaupdates.css';
import { motion } from "framer-motion";
import { FaHeart, FaComment } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import Lenis from "@studio-freight/lenis";
import { useTheme } from "../../context/ThemeContext";
import CircularGallery from "./CircularGallery";
import ShinyText from "@/components/ShinyText";

const posts = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000",
    likes: 428,
    comments: 35,
    title: "Dark mode coding spree"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=1000",
    likes: 312,
    comments: 21,
    title: "Optimizing the core engine"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=1000",
    likes: 500,
    comments: 48,
    title: "AI/ML project success story"
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000",
    likes: 290,
    comments: 19,
    title: "Hardware acceleration in progress"
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1000",
    likes: 210,
    comments: 15,
    title: "Testing on the go"
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=1000",
    likes: 345,
    comments: 28,
    title: "Late night refinements"
  },
];

const InstaUpdates = () => {
  const { theme } = useTheme();
  useEffect(() => {
    const lenis = new Lenis();
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }, []);

  return (
    <section className="relative transition-colors duration-500 bg-background pt-32 pb-8 px-6 text-foreground overflow-hidden">

      {/* 🌌 Background Glow Effects - Removed for consistency */}
      {/* <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-afb/10 blur-[150px] rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-bs/10 blur-[150px] rounded-full translate-x-1/2 translate-y-1/2"></div> */}

      <div className="max-w-7xl mx-auto text-center relative z-10">

        {/* Top Small Label */}
        <div className="flex items-center justify-center gap-2 mb-8 cursor-pointer group">
          <div className="p-2 rounded-lg bg-afb/10 text-afb group-hover:scale-110 transition-transform duration-300">
            <FaInstagram size={18} />
          </div>
          <p className="text-afb uppercase tracking-[4px] text-xs font-bold">
            FOLLOW OUR JOURNEY
          </p>
        </div>



        {/* Main Heading */}
        <h1 className="text-3xl md:text-7xl font-black mb-2 md:mb-4 dark:text-white text-black leading-tight animate-fade-in">
          Latest Updates
        </h1>

        <p className="section-subtitle">
          <ShinyText
            text="Stay connected with our latest projects and innovations from the 11 Planets ecosystem."
            disabled={false}
            speed={3}
            className="section-subtitle"
          />
        </p>

        {/* 🌠 Interactive Circular Gallery */}
        <div className="relative h-[550px] w-full mt-[-40px] mb-[-60px]">
          <CircularGallery
            items={posts.map(post => ({
              image: post.image,
              text: post.title,
              likes: post.likes,
              comments: post.comments
            }))}
            bend={0.2}
            textColor={theme === 'dark' ? '#ffffff' : '#1a1a1a'}
            borderRadius={0.05}
            scrollEase={0.05}
            scrollSpeed={4.5}
            autoScrollSpeed={0.12}
          />
        </div>

        {/* 🌌 Instagram Button */}
        <div className="mt-16 md:mt-20">

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="px-10 py-5 rounded-full
                       bg-gradient-to-tr from-[#f09433] via-[#e6683c] via-[#dc2743] via-[#cc2366] to-[#bc1888]
                       text-white font-bold text-sm tracking-widest
                       shadow-xl shadow-afb/20
                       flex items-center gap-2 mx-auto transition-all duration-300"
          >
            <FaInstagram className="text-xl" />
            FOLLOW @11PLANET ON INSTAGRAM
          </motion.button>
        </div>

      </div>
    </section>
  );
};

export default InstaUpdates;
