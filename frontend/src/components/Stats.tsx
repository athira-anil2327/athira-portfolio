import { BrainCircuit, Briefcase, Award, GraduationCap } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { useInView, animate } from 'framer-motion';

const AnimatedValue = ({ value, isFloat = false, delay = 0, startAnim = false, disableAnimation = false }: { value: string, isFloat?: boolean, delay?: number, startAnim?: boolean, disableAnimation?: boolean }) => {
  const ref = useRef<HTMLHeadingElement>(null);
  const isInView = startAnim;
  
  const endNum = parseFloat(value.replace(/[^0-9.]/g, ''));
  const suffix = value.replace(/[0-9.]/g, '');

  useEffect(() => {
    if (isInView && ref.current) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion || disableAnimation) {
        ref.current.textContent = value;
        return;
      }
      
      const controls = animate(0, endNum, {
        duration: 0.7,
        delay: delay,
        ease: "easeOut",
        onUpdate: (latest) => {
          if (ref.current) {
            if (isFloat) {
              ref.current.textContent = latest.toFixed(2) + (latest === endNum ? suffix : '');
            } else {
              const currentInt = Math.floor(latest);
              ref.current.textContent = currentInt + (currentInt === endNum ? suffix : '');
            }
          }
        },
        onComplete: () => {
           if (ref.current) {
             ref.current.textContent = value;
           }
        }
      });
      return controls.stop;
    }
  }, [isInView, endNum, suffix, value, isFloat, delay]);

  return <h3 ref={ref} className="text-4xl font-serif font-bold text-text-cream">{disableAnimation ? value : (isFloat ? "0.00" : "0")}</h3>;
};

export default function Stats() {
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-50px" });
  const stats = [
    { icon: BrainCircuit, value: '20+', label: 'Projects', isFloat: false },
    { icon: Briefcase, value: '3+', label: 'Internships / Industry Experiences', isFloat: false, disableAnimation: true },
    { icon: Award, value: '5+', label: 'Certifications & Milestones', isFloat: false, disableAnimation: true },
    { icon: GraduationCap, value: '8.57', label: 'GPA / 10', isFloat: true },
  ];

  return (
    <section ref={containerRef} className="py-12 px-6 md:px-12">
      <div className="max-w-6xl mx-auto glass-card py-10 px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x-0 md:divide-x divide-aloewood/30">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center justify-center text-center px-4 space-y-3">
              <stat.icon size={32} strokeWidth={1.5} className="text-sakura mb-2" />
              <AnimatedValue value={stat.value} isFloat={stat.isFloat} delay={index === 3 ? 0.8 : (index * 0.8)} startAnim={isInView} disableAnimation={(stat as any).disableAnimation} />
              <p className="text-sm font-sans text-milk-tea uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
