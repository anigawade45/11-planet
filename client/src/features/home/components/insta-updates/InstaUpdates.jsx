import { useRef, useState, useEffect, useCallback } from "react";
import './instaupdates.css';
import { motion, useTransform, useMotionValue, useAnimation } from "framer-motion"; // eslint-disable-line no-unused-vars
import { FaInstagram, FaHeart, FaComment } from "react-icons/fa6";
import ShinyText from "@/components/ShinyText";
import api from '@/lib/api';

const posts = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=600&auto=format&fit=crop&q=80",
    likes: 28,
    comments: 0,
    title: "✨️ Experience History Like Never Before! ✨️ VR Masterpiece by 11 Planets"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=80",
    likes: 12,
    comments: 0,
    title: "Control IoT Devices using AR Technology #HomeIQ by 11 Planets"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=600&auto=format&fit=crop&q=80",
    likes: 19,
    comments: 0,
    title: "Project Available: Custom Engineering Models & Prototypes"
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=600&auto=format&fit=crop&q=80",
    likes: 27,
    comments: 0,
    title: "#ImagineX virtual reality engineering showcase by 11 Planets"
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1553406830-ef2513450d76?w=600&auto=format&fit=crop&q=80",
    likes: 20,
    comments: 0,
    title: "Arduino Uno Embedded Systems Design & Solutions"
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?w=600&auto=format&fit=crop&q=80",
    likes: 12,
    comments: 0,
    title: "Step into the Future With Virtual Reality! Engineering VR Solutions"
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1608564697071-ddf911d81370?w=600&auto=format&fit=crop&q=80",
    likes: 21,
    comments: 0,
    title: "What is an Arduino Uno? Educational electronics models and tutorials"
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=600&auto=format&fit=crop&q=80",
    likes: 9,
    comments: 0,
    title: "11 Planets Innovation & Solutions: Advanced Technological Prototypes"
  },
  {
    id: 9,
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&auto=format&fit=crop&q=80",
    likes: 15,
    comments: 0,
    title: "Smart Agriculture: IoT Crop Monitoring & Automated Irrigation Systems"
  },
  {
    id: 10,
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop&q=80",
    likes: 31,
    comments: 0,
    title: "Launching Planet 11: Multi-Planet Interconnected Technological Ecosystem"
  }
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
  const [livePosts, setLivePosts] = useState(posts);
  const x = useMotionValue(-3500);
  const controls = useAnimation();
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const response = await api.get('/instagram/posts');
        if (response.data && response.data.success && response.data.posts && response.data.posts.length > 0) {
          setLivePosts(response.data.posts);
        }
      } catch (err) {
        console.warn('Failed to fetch live Instagram posts, using default mock list.');
      }
    };
    loadPosts();
  }, []);

  // High-inertia infinite scroll logic
  const extendedPosts = livePosts.length > 0 
    ? [...livePosts, ...livePosts, ...livePosts] 
    : [];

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
            href="https://www.instagram.com/11.planets/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Join our journey on Instagram @11.planets"
            whileHover={{ scale: 1.05, rotate: [-1, 1, -1] }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-6 rounded-full
                       bg-[linear-gradient(to_top_right,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)]
                       text-white font-bold text-lg tracking-widest
                       shadow-[0_20px_40px_rgba(220,39,67,0.3)]
                       flex items-center gap-3 mx-auto transition-all duration-300 w-fit"
          >
            <FaInstagram className="text-2xl" aria-hidden="true" />
            JOIN THE JOURNEY @11.PLANETS
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default InstaUpdates;
