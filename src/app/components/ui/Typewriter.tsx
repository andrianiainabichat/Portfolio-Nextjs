"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface TypewriterProps {
  texts: string[];
  delay?: number;
  infinite?: boolean;
}

export default function Typewriter({ texts, delay = 100, infinite = true }: TypewriterProps) {
  const [currentText, setCurrentText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    const currentString = texts[textIndex];

    if (isDeleting) {
      // Effacement du texte
      timeout = setTimeout(() => {
        setCurrentText(currentString.substring(0, currentIndex - 1));
        setCurrentIndex(currentIndex - 1);
      }, delay / 2);
    } else {
      // Écriture du texte
      timeout = setTimeout(() => {
        setCurrentText(currentString.substring(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      }, delay);
    }

    // Passage au texte suivant ou précédent
    if (!isDeleting && currentIndex === currentString.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && currentIndex === 0) {
      setIsDeleting(false);
      setTextIndex((prevIndex) => (prevIndex + 1) % texts.length);
    }

    return () => clearTimeout(timeout);
  }, [currentIndex, delay, isDeleting, textIndex, texts]);

  return (
    <div className="inline-flex items-center">
      <span className="text-white">
        {currentText}
      </span>
      <motion.span
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.8, repeat: Infinity }}
        className="w-1 h-8 bg-blue-400 ml-1"
      />
    </div>
  );
}