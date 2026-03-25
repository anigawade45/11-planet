import { useRef, useEffect, useState } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';

const SplitText = ({
  text = '',
  className = '',
  delay = 0.03,
  duration = 0.5,
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  threshold = 0.1,
  rootMargin = '0px',
  textAlign = 'left',
  tag = 'span'
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: threshold, margin: rootMargin });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [isInView, controls]);

  const words = text.split(' ');

  const normalizedDelay = delay > 1 ? delay / 1000 : delay;

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: normalizedDelay,
      },
    },
  };

  const childVariants = {
    hidden: from,
    visible: {
      ...to,
      transition: {
        duration: duration,
        ease: 'easeOut',
      },
    },
  };

  const Tag = motion[tag] || motion.span;

  return (
    <Tag
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={containerVariants}
      className={`whitespace-normal ${className}`}
      style={{ 
        textAlign, 
        display: textAlign === 'center' || textAlign === 'right' ? 'block' : 'inline-block', 
        width: '100%' 
      }}
    >
      {words.map((word, wordIndex) => (
        <span key={wordIndex} className="inline-block whitespace-nowrap">
          {word.split('').map((char, charIndex) => (
            <motion.span
              key={charIndex}
              variants={childVariants}
              className="inline-block"
              style={{ display: 'inline-block' }}
            >
              {char}
            </motion.span>
          ))}
          {wordIndex < words.length - 1 && (
            <span className="inline-block">&nbsp;</span>
          )}
        </span>
      ))}
    </Tag>
  );
};

export default SplitText;
