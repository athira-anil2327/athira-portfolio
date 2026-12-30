import { useState, useEffect, useRef } from 'react';
import { Award, Trophy, Medal, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';


export default function Achievements() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024);
  
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const isDragEnabled = useRef(true);
  

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const achievements = [
    {
      title: "FIRST PRIZE — EVOKE PROJECT EXPO",
      subtitle: "VENTURE '26",
      description: "Won First Prize at the EVOKE Project Expo — Venture '26 after 16 hours of building, debugging, refining and presenting the project.",
      year: "2026",
      institution: "Mar Athanasius College of Engineering, Kothamangalam",
      icon: Trophy,
    },
    {
      title: "TOP 10 FINALIST — EUPHORIA '24",
      description: "Selected among the Top 10 finalists in the UG Coding Event at Euphoria '24, a national-level tech fest.",
      icon: Trophy,
    },
    {
      title: "MACHINE LEARNING AND DEEP LEARNING",
      subtitle: "Fundamentals and Applications — NPTEL Certification",
      icon: Award,
    },
    {
      title: "INTEL UNNATI INDUSTRIAL TRAINING",
      subtitle: "Machine Learning Internship Certification",
      icon: Medal,
    },
    {
      title: "TechA Data Visualization using Power BI Certification",
      subtitle: "Infosys Springboard · December 20, 2025",
      icon: Award,
    },
    {
      title: "Agile Scrum Certification",
      subtitle: "Infosys Springboard · December 14, 2025",
      icon: Award,
    },
    {
      title: "Power BI for Business Professionals",
      subtitle: "Infosys Springboard · December 8, 2025",
      icon: Award,
    }
  ];

  const nextItem = () => setCurrentIndex(prev => (prev + 1) % achievements.length);
  const prevItem = () => setCurrentIndex(prev => (prev - 1 + achievements.length) % achievements.length);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextItem();
      if (e.key === 'ArrowLeft') prevItem();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex]);

  

  const getCardStyle = (index: number) => {
    const l = achievements.length;
    
    const dragThreshold = windowWidth < 768 ? 200 : 350;
    const activeVisualIndex = currentIndex - (dragOffset / dragThreshold);
    
    let offset = (index - activeVisualIndex) % l;
    
    let safeOffset = offset;
    while (safeOffset > l / 2) safeOffset -= l;
    while (safeOffset < -l / 2) safeOffset += l;

    const absOffset = Math.abs(safeOffset);
    let maxVisible = 2;
    if (windowWidth < 768) maxVisible = 1;
    if (windowWidth >= 768 && windowWidth < 1024) maxVisible = 2;

    const isVisible = absOffset <= maxVisible + 1;
    const zIndex = 50 - Math.round(absOffset * 10);
    const scale = 1 - (absOffset * 0.15);
    const opacity = isVisible ? Math.max(0, 1 - (absOffset * 0.4)) : 0;
    const xOffsetMultiplier = windowWidth < 768 ? 95 : 65;
    
    return {
      zIndex,
      transform: `translateX(${safeOffset * xOffsetMultiplier}%) scale(${scale})`,
      opacity: opacity,
      visibility: opacity > 0.05 ? 'visible' as const : 'hidden' as const,
      transition: isDragging ? 'none' : 'all 500ms cubic-bezier(0.25, 1, 0.5, 1)',
      pointerEvents: (absOffset < 0.5 && !isDragging) ? 'auto' as const : 'none' as const,
    };
  };

  return (
    <section className="py-12 px-0 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-0">
        <h2 className="text-3xl font-serif font-bold text-text-cream mb-4 flex items-center gap-4">
          <span className="w-12 h-px bg-sakura"></span>
          ACHIEVEMENTS & CERTIFICATIONS
        </h2>
      </div>

      <motion.div 
        className={`relative w-full h-[320px] flex items-center justify-center mt-10 touch-pan-y select-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        onPanStart={(e) => {
          if ((e.target as HTMLElement).closest('button, a')) {
            isDragEnabled.current = false;
            return;
          }
          isDragEnabled.current = true;
          setIsDragging(true);
        }}
        onPan={(_, info) => {
          if (!isDragEnabled.current) return;
          setDragOffset(info.offset.x);
        }}
        onPanEnd={(_, info) => {
          if (!isDragEnabled.current) return;
          setIsDragging(false);
          if (info.offset.x < -75) nextItem();
          else if (info.offset.x > 75) prevItem();
          setDragOffset(0);
        }}
      >
        <button 
          onClick={prevItem} 
          className="absolute left-2 md:left-8 z-30 w-10 h-10 md:w-12 md:h-12 rounded-full border border-sakura/50 flex items-center justify-center text-sakura bg-brand-bg/80 hover:bg-sakura hover:text-dark-chocolate transition-colors shadow-lg backdrop-blur"
          aria-label="Previous"
        >
          <ChevronLeft size={24} />
        </button>

        {achievements.map((item, index) => {
          const Icon = item.icon;
          const style = getCardStyle(index);
          const isVisible = style.visibility === 'visible';
          
          return (
            <div 
              key={index} 
              style={style}
              onClick={() => {
                if (index !== currentIndex && isVisible && !isDragging) setCurrentIndex(index);
              }}
              className={`absolute w-[85vw] md:w-[450px] h-[280px] glass-card flex flex-col p-8 transition-colors duration-500 bg-brand-bg-card border-sakura/30 ${index === currentIndex && !isDragging ? 'shadow-[0_0_20px_rgba(var(--color-sakura-rgb),0.1)] hover:bg-dark-chocolate hover:border-sakura' : ''}`}
            >
              <div className="w-12 h-12 rounded-full bg-brand-bg border border-sakura/30 flex items-center justify-center text-sakura mb-5 shrink-0">
                <Icon size={24} />
              </div>
              <h3 className="text-[15px] font-sans font-medium text-text-cream tracking-wide uppercase mb-3 line-clamp-2">
                {item.title}
              </h3>
              {item.subtitle && (
                <p className="text-sakura text-xs font-sans uppercase tracking-widest mb-3 line-clamp-2">{item.subtitle}</p>
              )}
              {item.institution && (
                <p className="text-milk-tea text-[11px] font-sans uppercase tracking-widest mb-2 line-clamp-1">{item.institution} • {item.year}</p>
              )}
              {item.description && (
                <p className="text-text-beige text-[13px] font-sans leading-relaxed line-clamp-3">
                  {item.description}
                </p>
              )}
            </div>
          );
        })}

        <button 
          onClick={nextItem} 
          className="absolute right-2 md:right-8 z-30 w-10 h-10 md:w-12 md:h-12 rounded-full border border-sakura/50 flex items-center justify-center text-sakura bg-brand-bg/80 hover:bg-sakura hover:text-dark-chocolate transition-colors shadow-lg backdrop-blur"
          aria-label="Next"
        >
          <ChevronRight size={24} />
        </button>
      </motion.div>

      <div className="flex justify-center gap-2 mt-8 z-20 relative">
        {achievements.map((_, idx) => (
          <button 
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === currentIndex ? 'bg-sakura w-4' : 'bg-aloewood/40'}`}
            aria-label={`Go to achievement ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
