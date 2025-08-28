
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const images = [
  "/images/photo1.jpg",
  "/images/photo2.jpg",
  "/images/photo3.jpg",
  "/images/photo4.jpg",
  "/images/photo5.jpg",
  "/images/photo6.jpg",
  "/images/photo7.jpg",
  "/images/photo8.jpg",
  "/images/photo9.jpg"
];

const loveNotes = [
  "Happiest Birthday, sweetheart!! 😘 You’re the reason I smile a little wider and dream a little bigger!!🥹💖",
  "You make ordinary days feel like little celebrations — thank you for being you!!🫂❤️",
  "I love your laugh, your warmth, and the way you hold my hand through everything!!😚😚",
  "Every moment with you is a new favorite memory. Here’s to many more!!🥂✨",
  "You’re my favorite person to be silly with, to dream with, and to grow with.😉😈",
  "Today I celebrate the wonderful, kind, crazy, brilliant you — and the magic you bring dudu jiiii!!😘😘",
  "You’ve made my life brighter in more ways than I can count — love you endlessly!!🥹🫂",
  "Forever your biggest fan and partner in crime — cheers to you, my love!!😜🥂",
  "I love you endlessly, Aryan. Happiest Birthday, Babe!! ❤️❤️"
];

export default function MagicalBirthdayStoryBook() {
  const total = Math.min(images.length, loveNotes.length);
  const [page, setPage] = useState(0);
  const [opened, setOpened] = useState(false);
  const [sparkleKey, setSparkleKey] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [music, setMusic] = useState(null);

  const startMusic = () => {
    if (!music) {
      const bgMusic = new Audio("/music/Tum Ho Toh.mp3");
      bgMusic.loop = true;
      bgMusic.play();
      setMusic(bgMusic);
    }
  };

  const next = () => {
    if (page < total - 1) {
      setPage(page + 1);
      setSparkleKey(sparkleKey + 1);
    }
  };

  const prev = () => {
    if (page > 0) {
      setPage(page - 1);
      setSparkleKey(sparkleKey + 1);
    }
  };

  // Typing effect
  useEffect(() => {
    let index = 0;
    setTypedText("");
    const interval = setInterval(() => {
      setTypedText(loveNotes[page].slice(0, index + 1));
      index++;
      if (index === loveNotes[page].length) clearInterval(interval);
    }, 40);
    return () => clearInterval(interval);
  }, [page]);

  const balloonEmojis = ["🎈","🎉","🎊","💜","💛","💙","💚","🎂","✨"];

  const createSparkles = () => {
    return [...Array(30)].map((_, i) => {
      const size = Math.random() * 6 + 2;
      return (
        <motion.div
          key={`sparkle-${sparkleKey}-${i}`}
          className="absolute bg-white rounded-full"
          style={{
            top: "50%",
            left: "50%",
            width: size,
            height: size,
            boxShadow: "0 0 15px 4px #fff"
          }}
          initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
          animate={{
            x: (Math.random() - 0.5) * 300,
            y: (Math.random() - 0.5) * 300,
            opacity: 0,
            scale: 0.5
          }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
      );
    });
  };

  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-gradient-to-br from-pink-300 via-yellow-200 to-purple-300 font-sans">
      {/* Confetti */}
      {[...Array(120)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            backgroundColor: `hsl(${Math.random() * 360}, 80%, 60%)`
          }}
          initial={{ y: -10, opacity: 1 }}
          animate={{ y: "110vh", opacity: 0 }}
          transition={{
            duration: 6 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 5
          }}
        />
      ))}

      {/* Balloons */}
      {[...Array(14)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-4xl"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`
          }}
          animate={{
            y: [-10, -900],
            x: [0, Math.random() * 50 - 25],
            rotate: [0, 15, -15, 0]
          }}
          transition={{
            duration: 14 + Math.random() * 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 5
          }}
        >
          {balloonEmojis[Math.floor(Math.random() * balloonEmojis.length)]}
        </motion.div>
      ))}

      {/* Storybook */}
      <div className="relative z-10 flex items-center justify-center min-h-screen p-6">
        <div className="w-full max-w-5xl h-[84vh] bg-white/95 rounded-3xl shadow-2xl border-4 border-gradient-to-r from-pink-400 via-yellow-300 to-purple-400 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="h-16 flex justify-center items-center border-b border-pink-300 bg-gradient-to-r from-yellow-200 via-pink-100 to-purple-200 text-2xl font-extrabold text-pink-900 shadow-lg">
            Aryan's Magical Birthday Storybook 🎂✨
          </div>

          {!opened && (
            <div className="flex-1 flex items-center justify-center p-10 text-center">
              <div className="max-w-2xl">
                <div className="text-5xl font-extrabold text-pink-900 mb-3 animate-bounce">
                  🎉Happy Birthday Aryan🎉
                </div>
                <p className="text-pink-800/90 mb-5 text-lg">
                  Click below to open your magical, colorful birthday storybook full of love and surprises!
                </p>
                <button
                  className="relative px-6 py-3 rounded-lg font-bold bg-gradient-to-r from-pink-400 to-yellow-300 shadow-lg hover:scale-110 transition-transform text-white text-lg"
                  onClick={() => { setOpened(true); startMusic(); }}
                >
                  Open Storybook 🎁
                </button>
              </div>
            </div>
          )}

          {opened && (
            <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-white to-pink-50 relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={page}
                  initial={{ x: 400, opacity: 0, scale: 0.9 }}
                  animate={{ x: 0, opacity: 1, scale: 1 }}
                  exit={{ x: -400, opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  className="w-[80%] h-[80%] bg-gradient-to-br from-pink-50 via-white to-yellow-50 rounded-3xl shadow-2xl border border-pink-400 flex overflow-hidden relative"
                >
                  {/* Left Page - Image */}
                  <div className="hidden md:flex w-1/2 items-center justify-center p-4 bg-gradient-to-b from-white to-pink-100 shadow-inner rounded-l-3xl relative">
                    <motion.img
                      src={images[page]}
                      alt={`memory-${page + 1}`}
                      className="w-full h-full object-cover rounded-2xl shadow-lg"
                      initial={{ scale: 1.05 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 1 }}
                    />
                    <motion.div
                      className="absolute inset-0 rounded-2xl border-4 border-yellow-200/50 shadow-[0_0_25px_5px_rgba(255,255,200,0.5)]"
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </div>

                  {/* Right Page - Text */}
                  <div className="flex-1 p-6 flex flex-col justify-center bg-white/90 backdrop-blur-md rounded-r-3xl relative">
                    <div className="text-sm text-pink-700/70 font-bold mb-2">
                      Page {page + 1} / {total}
                    </div>
                    <motion.p
                      className="text-2xl text-pink-900 font-semibold leading-relaxed"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8 }}
                    >
                      {typedText}
                    </motion.p>
                    <div className="absolute bottom-6 right-6 text-lg font-bold text-yellow-600 shadow-lg">
                      💌 With Love
                    </div>

                    {createSparkles()}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation */}
              <button
                onClick={prev}
                disabled={page === 0}
                className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-pink-400/90 hover:bg-pink-500 text-white text-3xl rounded-full w-14 h-14 shadow-lg"
              >
                ◀
              </button>
              <button
                onClick={next}
                disabled={page === total - 1}
                className="absolute right-6 top-1/2 transform -translate-y-1/2 bg-pink-400/90 hover:bg-pink-500 text-white text-3xl rounded-full w-14 h-14 shadow-lg"
              >
                ▶
              </button>
            </div>
          )}

          <div className="h-12 flex items-center justify-center text-pink-700/70 bg-pink-100/50 font-semibold shadow-inner">
            From only yours CHOTA DON 😎❤️
          </div>
        </div>
      </div>
    </div>
  );
}
