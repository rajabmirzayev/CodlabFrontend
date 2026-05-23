import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { FadeUp } from "../ui/Animations";

export const Portfolio = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState(t.portfolio.tabs[0]);

  const works = [
    { title: "Premium Retail Hub", category: "WEB", image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070" },
    { title: "CyberSafe Global", category: "IT", image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070" },
    { title: "Neo Fashion Lab", category: "SMM", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070" },
    { title: "FinTech Dashboard", category: "WEB", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070" },
    { title: "Server Armor 2.0", category: "IT", image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc51?q=80&w=2070" },
    { title: "Glow Beauty SMM", category: "SMM", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=2070" }
  ];

  const filteredWorks = activeTab === t.portfolio.tabs[0]
    ? works 
    : works.filter(work => work.category === activeTab);

  return (
    <section id="işlərimiz" className="py-32 px-6 md:px-12 bg-[#050505] relative overflow-hidden">
      <div className="max-w-[1600px] mx-auto relative z-10">
        <FadeUp className="flex flex-col md:flex-row items-end justify-between mb-24 gap-10">
          <div>
            <div className="text-[var(--color-accent)] font-bold uppercase tracking-[0.3em] text-[10px] mb-4">{t.portfolio.badge}</div>
            <h2 className="text-4xl md:text-8xl font-display font-black tracking-tighter uppercase text-white">{t.portfolio.title}</h2>
          </div>
          
          <div className="flex gap-4 p-1 glass-panel rounded-2xl border-white/5">
            {t.portfolio.tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-3 rounded-xl text-[10px] font-black tracking-widest transition-all duration-300 ${
                  activeTab === tab 
                    ? "bg-[var(--color-accent)] text-black" 
                    : "text-white/40 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </FadeUp>

        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredWorks.map((work) => (
              <motion.div 
                key={work.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="group cursor-pointer hover:-translate-y-2 transition-transform duration-500"
              >
                <div className="aspect-[16/10] overflow-hidden rounded-[40px] mb-8 glass-panel border-white/5 group-hover:border-[var(--color-accent)]/30 transition-all duration-500">
                  <img 
                    src={work.image} 
                    alt={work.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-transform duration-1000"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="flex justify-between items-start px-4">
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-accent)] mb-2">{work.category}</div>
                    <h3 className="text-2xl font-black tracking-tighter uppercase text-white">{work.title}</h3>
                  </div>
                  <div className="w-12 h-12 border border-white/10 rounded-full flex items-center justify-center group-hover:bg-[var(--color-accent)] group-hover:text-black transition-all text-white">
                    <ArrowUpRight size={20} />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
