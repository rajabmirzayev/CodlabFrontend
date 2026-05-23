import { useLanguage } from "../../context/LanguageContext";
import { FadeUp, StaggerContainer, StaggerItem } from "../ui/Animations";

export const About = () => {
  const { t } = useLanguage();
  return (
    <section id="haqqımızda" className="py-32 px-6 md:px-12 relative overflow-hidden bg-[var(--color-bg-base)] transition-colors duration-500">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[var(--color-accent)]/5 blur-[150px] pointer-events-none" />
      
      <div className="max-w-[1600px] mx-auto grid lg:grid-cols-2 gap-20 items-center">
        <FadeUp className="relative">
          <div className="aspect-square glass-panel rounded-[60px] overflow-hidden rotate-3 relative z-10 transition-transform duration-700 hover:rotate-0 hover:scale-105">
             <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070" className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" loading="lazy" decoding="async" />
          </div>
          <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-[var(--color-text-base)]/5 rounded-full blur-[80px]" />
        </FadeUp>

        <StaggerContainer>
           <StaggerItem>
             <div className="text-[var(--color-accent)] font-bold uppercase tracking-[0.3em] text-[10px] mb-4">{t.about.badge}</div>
           </StaggerItem>
           <StaggerItem>
             <h2 className="text-4xl md:text-8xl font-display font-black tracking-tighter mb-10 text-[var(--color-text-base)] uppercase">{t.about.title.split(' ')[0]} <br /><span className="text-reveal">{t.about.title.split(' ').slice(1).join(' ')}</span></h2>
           </StaggerItem>
           <StaggerItem>
             <p className="text-[var(--color-text-muted)] text-xl md:text-2xl font-light leading-relaxed mb-10">
              {t.about.desc}
             </p>
           </StaggerItem>
           
           <div className="grid grid-cols-2 gap-8">
              <StaggerItem>
                <div className="text-4xl font-black mb-2 tracking-tighter text-[var(--color-text-base)]">120+</div>
                <div className="text-[10px] uppercase font-bold tracking-[0.2em] text-[var(--color-text-muted)]">{t.about.stats[0]}</div>
              </StaggerItem>
              <StaggerItem>
                <div className="text-4xl font-black mb-2 tracking-tighter text-[var(--color-text-base)]">350K+</div>
                <div className="text-[10px] uppercase font-bold tracking-[0.2em] text-[var(--color-text-muted)]">{t.about.stats[1]}</div>
              </StaggerItem>
           </div>
        </StaggerContainer>
      </div>
    </section>
  );
};
