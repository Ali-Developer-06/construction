'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState('default');

  useEffect(() => {
    const mouseMove = (e) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
    };

    // Cursor variants change on hover
    const handleMouseOver = (e) => {
      if (e.target.tagName === 'BUTTON' || e.target.closest('button')) {
        setCursorVariant('button');
      } else if (e.target.tagName === 'A' || e.target.closest('a')) {
        setCursorVariant('link');
      } else if (e.target.tagName === 'H1' || e.target.tagName === 'H2' || 
                e.target.tagName === 'H3' || e.target.closest('h1, h2, h3, h4')) {
        setCursorVariant('text');
      } else {
        setCursorVariant('default');
      }
    };

    window.addEventListener('mousemove', mouseMove);
    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', mouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  const variants = {
    default: {
      x: mousePosition.x - 20,
      y: mousePosition.y - 20,
      height: 40,
      width: 40,
      backgroundColor: '#C9A227',
      opacity: 0.2
    },
    button: {
      x: mousePosition.x - 25,
      y: mousePosition.y - 25,
      height: 50,
      width: 50,
      backgroundColor: '#152543',
      opacity: 0.3
    },
    text: {
      x: mousePosition.x - 30,
      y: mousePosition.y - 30,
      height: 60,
      width: 60,
      backgroundColor: '#C9A227',
      opacity: 0.1
    },
    link: {
      x: mousePosition.x - 15,
      y: mousePosition.y - 15,
      height: 30,
      width: 30,
      backgroundColor: '#C9A227',
      opacity: 0.4
    }
  };

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-50 mix-blend-difference"
        variants={variants}
        animate={cursorVariant}
        transition={{ 
          type: 'spring', 
          mass: 0.5,
          stiffness: 150,
          damping: 10
        }}
      />
      <div 
        className="cursor-dot fixed top-0 left-0 rounded-full pointer-events-none z-50"
        style={{ 
          left: mousePosition.x - 4, 
          top: mousePosition.y - 4 
        }} 
      />
    </>
  );
}