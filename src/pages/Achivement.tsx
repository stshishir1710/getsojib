import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, GraduationCap, Medal, Star, ChevronLeft, ChevronRight, Award } from 'lucide-react';

/**
 * 1. ACHIEVEMENT DATA
 */
const achievementData = [
  {
    id: 1,
    title: "GST Admission 2025-2026",
    rank: "467th Position",
    institution: "General Science & Technology",
    icon: <Trophy className="w-6 h-6 text-white" />,
    detail: "Top 2% among 25,000+ candidates (C Unit)"
  },
  {
    id: 2,
    title: "Dept. Of Accounting",
    rank: "AIS-40th",
    institution: "Islamic University, Kushtia",
    icon: <GraduationCap className="w-6 h-6 text-white" />,
    detail: "Final evaluation stage for international students."
  },
  {
    id: 3,
    title: "HSTU Admission",
    rank: "319th Position",
    institution: "Hajee Mohammad Danesh S&T University",
    icon: <Medal className="w-6 h-6 text-white" />,
    detail: "Result in the Business Studies unit."
  }
];

/**
 * 2. GALLERY DATA
 */
const galleryData = [
  { id: 1, img: "https://www.image2url.com/r2/default/images/1776479377491-de592abc-1f3b-4f5a-ae31-a324caa9744e.blob", title: "Md. Sojib Ahmed" },
  { id: 2, img: "https://www.image2url.com/r2/default/images/1776479487867-edf5f059-7581-4ba9-8abb-b5d17d06ed98.blob", title: "Coding Summit" },
  { id: 3, img: "https://www.image2url.com/r2/default/images/1776479523543-dd63d086-39a0-45f1-ad19-97f5e778ec06.blob", title: "Success Day" },
];

const AchievementPage = () => {
  // activeIndex can grow infinitely (positive or negative) to allow infinite loop
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => setActiveIndex((prev) => prev + 1);
  const handlePrev = () => setActiveIndex((prev) => prev - 1);

  // Helper to get effective index for array mapping
  const getIndex = (index) => {
    const len = galleryData.length;
    return ((index % len) + len) % len;
  };

  return (
    <div className="min-h-screen bg-transparent text-white font-sans py-16 px-4 overflow-x-hidden">
      
      {/* HEADER SECTION */}
      <header className="max-w-6xl mx-auto text-center mb-20">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-[10px] tracking-[0.3em] uppercase text-gray-400 mb-6">
            <Star className="w-3 h-3 fill-white" /> Recognition & Excellence
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent">
            HONORS<span className="text-gray-600">.</span>
          </h1>
        </motion.div>
      </header>

      {/* ACHIEVEMENT CARDS GRID */}
      <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-40">
        {achievementData.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative"
          >
            <div className="bg-white/[0.02] backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 h-full transition-all duration-500 hover:bg-white/[0.08] hover:border-white/30">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6 border border-white/5 group-hover:rotate-12 transition-transform">
                {item.icon}
              </div>
              <p className="text-gray-500 text-[10px] font-bold tracking-[0.2em] uppercase mb-2">{item.institution}</p>
              <h3 className="text-xl font-bold text-gray-300">{item.title}</h3>
              <div className="text-4xl font-black text-white my-3 tracking-tighter">{item.rank}</div>
              <p className="text-gray-500 text-sm leading-relaxed border-t border-white/5 pt-4">{item.detail}</p>
            </div>
          </motion.div>
        ))}
      </section>

      {/* INFINITE 3D GALLERY */}
      <section className="max-w-7xl mx-auto relative mb-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold tracking-tight mb-3 italic">Visual Archive</h2>
          <div className="w-20 h-1 bg-white/20 mx-auto rounded-full"></div>
        </div>

        {/* 3D Carousel Logic */}
        <div className="relative h-[400px] md:h-[500px] flex items-center justify-center">
          <div className="relative w-full max-w-[300px] md:max-w-[400px] h-full flex items-center justify-center">
            {galleryData.map((item, index) => {
              const effectiveActiveIndex = getIndex(activeIndex);
              let offset = index - effectiveActiveIndex;

              // Handle Infinite Wrapping for smooth 3D path
              const total = galleryData.length;
              if (offset > total / 2) offset -= total;
              if (offset < -total / 2) offset += total;

              const isActive = offset === 0;
              const xTranslation = offset * 110; // Gap between cards in percentage
              const rotationY = offset * -35; // Tilt for 3D effect
              const scale = isActive ? 1.1 : 0.75;
              const opacity = isActive ? 1 : 0.35;
              const zIndex = 50 - Math.abs(offset) * 10;
              const blur = isActive ? "blur(0px)" : "blur(4px)";

              return (
                <motion.div
                  key={item.id}
                  initial={false}
                  animate={{
                    x: `${xTranslation}%`,
                    scale: scale,
                    opacity: opacity,
                    zIndex: zIndex,
                    rotateY: rotationY,
                    filter: blur
                  }}
                  transition={{ type: "spring", stiffness: 200, damping: 25 }}
                  className="absolute w-full h-[350px] md:h-[450px] rounded-[2rem] overflow-hidden border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)] bg-gray-900 cursor-pointer"
                  onClick={() => setActiveIndex(activeIndex + offset)}
                >
                  <img 
                    src={item.img} 
                    alt={item.title} 
                    className="w-full h-full object-cover select-none"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`} />
                  
                  {isActive && (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute bottom-10 left-10 right-10"
                    >
                      <h4 className="text-2xl font-black text-white leading-none mb-2">{item.title}</h4>
                      <div className="flex items-center gap-2">
                        <div className="h-[1px] w-8 bg-white/40"></div>
                        <span className="text-[10px] uppercase tracking-[0.3em] text-gray-400">Captured Moment</span>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* NAVIGATION BUTTONS (Icons Only) */}
        <div className="flex justify-center items-center gap-8 mt-16">
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handlePrev}
            className="w-14 h-14 flex items-center justify-center bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </motion.button>
          
          <div className="flex gap-2">
            {galleryData.map((_, i) => (
              <div 
                key={i} 
                className={`h-1.5 rounded-full transition-all duration-500 ${getIndex(activeIndex) === i ? 'w-10 bg-white' : 'w-2 bg-white/20'}`} 
              />
            ))}
          </div>

          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleNext}
            className="w-14 h-14 flex items-center justify-center bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </motion.button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center pt-24 pb-10">
        <div className="flex flex-col items-center gap-6">
          <div className="w-px h-20 bg-gradient-to-b from-transparent via-white/20 to-transparent"></div>
          <Award className="w-6 h-6 text-gray-600" />
          <p className="text-[10px] tracking-[0.6em] uppercase text-gray-600 font-medium">
            Academic Portfolio 2026
          </p>
        </div>
      </footer>

      {/* Custom Global CSS for Perspective */}
      <style>{`
        section { perspective: 1200px; }
      `}</style>

    </div>
  );
};

export default AchievementPage;