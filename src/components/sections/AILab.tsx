import { Cpu, Code2 } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { StaggerContainer, StaggerItem, FadeUp } from "../ui/Animations";

export const AILab = () => {
  const { t } = useLanguage();
  return (
    <section id="ai-lab" className="py-32 px-6 md:px-12 bg-[var(--color-bg-base)] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--color-accent)]/10 rounded-full blur-[120px] animate-pulse" />
      </div>
      
      <div className="max-w-[1600px] mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="flex-1">
            <FadeUp>
              <div className="text-[var(--color-accent)] font-bold uppercase tracking-[0.3em] text-[10px] mb-4">{t.ai.badge}</div>
              <h2 className="text-4xl md:text-8xl font-display font-black tracking-tighter mb-10 text-[var(--color-text-base)] uppercase">{t.ai.title.split(' ')[0]} <br /><span className="text-reveal">{t.ai.title.split(' ').slice(1).join(' ')}</span></h2>
              <p className="text-[var(--color-text-muted)] text-xl md:text-2xl font-light leading-relaxed mb-12">
                {t.ai.desc}
              </p>
            </FadeUp>
            
            <StaggerContainer className="grid sm:grid-cols-2 gap-6" staggerChildren={0.1}>
              {t.ai.features.map((item) => (
                <StaggerItem key={item.title} className="p-6 glass-panel rounded-3xl border-[var(--color-border-glass)] hover:border-[var(--color-accent)]/30 transition-all hover:scale-[1.02]">
                   <div className="w-10 h-10 bg-[var(--color-text-base)]/5 rounded-xl flex items-center justify-center mb-4 text-[var(--color-accent)]">
                      <Cpu size={20} />
                   </div>
                   <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                   <p className="text-xs text-[var(--color-text-muted)] leading-relaxed font-light">{item.desc}</p>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
          
          <FadeUp className="flex-1 relative">
             <div className="aspect-square glass-panel rounded-[60px] overflow-hidden relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent)]/20 to-[var(--color-accent)]/5 group-hover:opacity-40 transition-opacity" />
                <img 
                  src="https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070" 
                  className="w-full h-full object-cover grayscale mix-blend-overlay opacity-50 group-hover:scale-105 transition-transform duration-1000" 
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="w-64 h-64 border-2 border-[var(--color-text-base)]/10 rounded-full flex items-center justify-center animate-[spin_20s_linear_infinite]">
                     <div className="w-48 h-48 border border-[var(--color-text-base)]/20 rounded-full flex items-center justify-center">
                        <div className="w-32 h-32 bg-[var(--color-text-base)]/5 rounded-full flex items-center justify-center backdrop-blur-xl">
                           <Code2 size={40} className="text-[var(--color-text-base)]" />
                        </div>
                     </div>
                   </div>
                </div>
             </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
};
