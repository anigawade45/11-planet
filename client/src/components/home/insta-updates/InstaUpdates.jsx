import { useRef, useState, useEffect, useCallback } from "react";
import './instaupdates.css';
import { motion, useTransform, useMotionValue, useAnimation } from "framer-motion"; // eslint-disable-line no-unused-vars
import { FaInstagram, FaHeart, FaComment } from "react-icons/fa6";
import ShinyText from "@/components/ShinyText";

const posts = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&fit=crop&auto=format&q=80",
    likes: 428,
    comments: 35,
    title: "Dark mode coding spree"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=400&fit=crop&auto=format&q=80",
    likes: 312,
    comments: 21,
    title: "Optimizing the core engine"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&fit=crop&auto=format&q=80",
    likes: 500,
    comments: 48,
    title: "AI/ML project success story"
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&fit=crop&auto=format&q=80",
    likes: 290,
    comments: 19,
    title: "Hardware acceleration in progress"
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&fit=crop&auto=format&q=80",
    likes: 210,
    comments: 15,
    title: "Testing on the go"
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=400&fit=crop&auto=format&q=80",
    likes: 345,
    comments: 28,
    title: "Late night refinements"
  },
];

const PostCard = ({ post, scrollX }) => {
  const cardRef = useRef(null);

  // 3D Tilt Effect based on horizontal scroll position
  const rotateY = useTransform(
    scrollX,
    () => {
      if (!cardRef.current) return 0;
      const rect = cardRef.current.getBoundingClientRect();
      const centerX = window.innerWidth / 2;
      const cardCenter = rect.left + rect.width / 2;
      const distanceFromCenter = cardCenter - centerX;
      return (distanceFromCenter / window.innerWidth) * 45; // Tilt up to 45 degrees
    }
  );

  const scale = useTransform(
    scrollX,
    () => {
      if (!cardRef.current) return 1;
      const rect = cardRef.current.getBoundingClientRect();
      const centerX = window.innerWidth / 2;
      const cardCenter = rect.left + rect.width / 2;
      const distanceFromCenter = Math.abs(cardCenter - centerX);
      return Math.max(0.8, 1.1 - (distanceFromCenter / window.innerWidth) * 0.4);
    }
  );

  return (
    <motion.div
      ref={cardRef}
      className="insta-card group"
      style={{ rotateY, scale }}
    >
      <div className="insta-card-img-wrapper">
        <img 
          src={post.image} 
          alt={`${post.title} - 11-Planet Instagram Post`} 
          width={300}
          height={300}
          loading="lazy"
          decoding="async"
        />

        <div className="insta-card-overlay">
          <div className="insta-card-info">
            <h3 className="text-xl font-bold mb-2">{post.title}</h3>
            <div className="insta-card-stats">
              <span><FaHeart /> {post.likes}</span>
              <span><FaComment /> {post.comments}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const InstaUpdates = () => {
  const x = useMotionValue(-3500);
  const controls = useAnimation();
  const [isDragging, setIsDragging] = useState(false);

  // High-inertia infinite scroll logic
  const extendedPosts = [...posts, ...posts, ...posts];

  const startAnimation = useCallback(async (currentX = x.get()) => {
    // Left to Right movement: move x from negative offset towards 0
    let startX = currentX;
    if (startX >= 0) startX = -3500;

    await controls.start({
      x: [startX, 0],
      transition: {
        duration: 25 * (Math.abs(startX) / 3500),
        ease: "linear",
      }
    });

    // Loop reset
    x.set(-3500);
    startAnimation(-3500);
  }, [x, controls]);

  useEffect(() => {
    if (!isDragging) {
      startAnimation();
    } else {
      controls.stop();
    }
    return () => controls.stop();
  }, [isDragging, startAnimation, controls]);

  return (
    <section className="relative bg-transparent pt-10 md:pt-12 pb-16 px-6 text-foreground overflow-hidden">
      <div className="max-w-7xl mx-auto text-center relative z-10">
        {/* Main Heading */}
        <h2 className="text-4xl md:text-8xl font-black mb-4 dark:text-white text-black leading-tight">
          Latest Updates
        </h2>

        <div className="max-w-xl mx-auto mb-16">
          <p className="section-subtitle">
            <ShinyText
              text="Stay Connected with our latest projects and innovations from the 11 Planets ecosystem."
              disabled={false}
              speed={3}
              className="section-subtitle text-lg! font-medium!"
            />
          </p>
        </div>

        {/* 🌠 Interactive 3D Gallery */}
        <div className="insta-scroll-container">
          <motion.div
            className="insta-scroll-track"
            style={{ x }}
            animate={controls}
            drag="x"
            dragConstraints={{ left: -3500, right: 0 }}
            onDragStart={() => setIsDragging(true)}
            onDragEnd={() => setIsDragging(false)}
          >
            {extendedPosts.map((post, index) => (
              <PostCard key={`${post.id}-${index}`} post={post} scrollX={x} />
            ))}
          </motion.div>
        </div>

        {/* 🌌 Instagram Button */}
        <div className="mt-16 md:mt-3">
          <motion.a
            href="https://instagram.com/11planet"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Join our journey on Instagram @11planet"
            whileHover={{ scale: 1.05, rotate: [-1, 1, -1] }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-6 rounded-full
                       bg-[linear-gradient(to_top_right,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)]
                       text-white font-bold text-lg tracking-widest
                       shadow-[0_20px_40px_rgba(220,39,67,0.3)]
                       flex items-center gap-3 mx-auto transition-all duration-300 w-fit"
          >
            <FaInstagram className="text-2xl" aria-hidden="true" />
            JOIN THE JOURNEY @11PLANET
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default InstaUpdates;
