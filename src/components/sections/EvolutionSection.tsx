import { Cpu, Zap } from "lucide-react";
import { Logo } from "../ui/Logo";
import { useLanguage } from "../../context/LanguageContext";
import { CodeBackground } from "../ui/CodeBackground";
import { StaggerContainer, StaggerItem, FadeUp } from "../ui/Animations";

export const EvolutionSection = () => {
  const { t } = useLanguage();
  return (
    <section className="py-40 px-6 md:px-12 bg-[var(--color-bg-base)] relative overflow-hidden">
      <CodeBackground />
      <div className="max-w-[1600px] mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <FadeUp className="relative order-2 lg:order-1">
             <div className="w-full aspect-square relative flex items-center justify-center">
                <div className="absolute inset-0 border border-[var(--color-accent)]/10 rounded-full animate-[spin_40s_linear_infinite]" />
                <div className="absolute inset-10 border border-[var(--color-border-glass)] rounded-full animate-[spin_30s_linear_infinite_reverse]" />
                
                <div className="grid grid-cols-2 gap-10 relative z-10">
                   <div className="p-10 glass-panel rounded-[40px] flex flex-col items-center text-center group hover:border-[var(--color-accent)]/50 transition-all">
                      <Cpu size={48} className="text-[var(--color-accent)] mb-6 group-hover:scale-110 transition-transform" />
                      <h4 className="font-display font-black text-2xl uppercase italic text-[var(--color-text-base)]">Code</h4>
                   </div>
                   <div className="p-10 glass-panel rounded-[40px] flex flex-col items-center text-center group hover:border-[var(--color-accent)]/50 transition-all mt-20">
                      <Zap size={48} className="text-[var(--color-accent)] mb-6 group-hover:scale-110 transition-transform" />
                      <h4 className="font-display font-black text-2xl uppercase italic text-[var(--color-text-base)]">Creativity</h4>
                   </div>
                </div>

                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-8 bg-[var(--color-text-base)] text-[var(--color-bg-base)] rounded-full shadow-[0_0_80px_var(--color-accent)] z-20">
                   <Logo className="text-3xl" />
                </div>
             </div>
          </FadeUp>

          <div className="order-1 lg:order-2">
            <FadeUp>
              <div className="text-[var(--color-accent)] font-bold uppercase tracking-[0.3em] text-[10px] mb-4">{t.evolution.badge}</div>
              <h2 className="text-4xl md:text-8xl font-display font-black tracking-tighter text-[var(--color-text-base)] uppercase mb-10 leading-[0.9]">{t.evolution.title.split(' ')[0]} <br /><span className="text-reveal">{t.evolution.title.split(' ').slice(1).join(' ')}</span></h2>
              <p className="text-[var(--color-text-muted)] text-xl font-light leading-relaxed mb-10">
                {t.evolution.desc}
              </p>
            </FadeUp>
            
            <StaggerContainer className="space-y-6" staggerChildren={0.1}>
               {t.evolution.items.map((item, i) => (
                 <StaggerItem key={i} className="flex gap-6 items-start">
                   <div className="w-2 h-2 rounded-full bg-[var(--color-accent)] mt-2" />
                   <div>
                     <h4 className="font-bold uppercase tracking-tight text-[var(--color-text-base)]">{item.t}</h4>
                     <p className="text-sm text-[var(--color-text-muted)] font-light">{item.d}</p>
                   </div>
                 </StaggerItem>
               ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
};
