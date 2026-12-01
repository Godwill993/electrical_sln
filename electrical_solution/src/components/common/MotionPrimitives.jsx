import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Word-by-word typing & deleting effect for hero headlines,
 * matching a modern institutional hero typing cadence.
 */
export function TypingWord({
  words = [],
  typingSpeed = 85,
  deletingSpeed = 48,
  pauseDuration = 1800,
  className = '',
  style = {}
}) {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const safeWords = words.length > 0 ? words : [''];
  const currentWord = safeWords[wordIndex % safeWords.length];

  useEffect(() => {
    setWordIndex(0);
    setDisplayed('');
    setIsDeleting(false);
  }, [words.join('|')]);

  useEffect(() => {
    if (!currentWord) return;

    let timer;
    if (!isDeleting && displayed === currentWord) {
      timer = setTimeout(() => setIsDeleting(true), pauseDuration);
    } else if (isDeleting && displayed === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % safeWords.length);
    } else {
      timer = setTimeout(
        () => {
          const nextLength = isDeleting ? displayed.length - 1 : displayed.length + 1;
          setDisplayed(currentWord.slice(0, nextLength));
        },
        isDeleting ? deletingSpeed : typingSpeed
      );
    }

    return () => clearTimeout(timer);
  }, [displayed, isDeleting, currentWord, safeWords.length, typingSpeed, deletingSpeed, pauseDuration]);

  return (
    <span className={`typing-word ${className}`} style={style}>
      <span>{displayed}</span>
      <span className="typing-cursor" aria-hidden="true">|</span>
    </span>
  );
}

/**
 * Smooth scroll-triggered reveal wrapper (AOS-style using Framer Motion).
 */
export function ScrollReveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.55,
  className = '',
  style = {}
}) {
  const offsets = {
    up: { y: 28, x: 0, scale: 1 },
    down: { y: -24, x: 0, scale: 1 },
    left: { y: 0, x: 32, scale: 1 },
    right: { y: 0, x: -32, scale: 1 },
    scale: { y: 12, x: 0, scale: 0.96 },
    none: { y: 0, x: 0, scale: 1 }
  };

  const initialOffset = offsets[direction] || offsets.up;

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1]
      }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

