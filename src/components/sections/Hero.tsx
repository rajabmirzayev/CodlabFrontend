import { animate } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { CodeBackground } from "../ui/CodeBackground";
import { StaggerContainer, StaggerItem, RevealText } from "../ui/Animations";

export const Hero = () => {
  const { t } = useLanguage();

  const handleSmoothScroll = (targetId: string) => {
    const elem = document.getElementById(targetId);
    if (elem) {
      const targetPosition = elem.getBoundingClientRect().top + window.scrollY - 100;
      animate(window.scrollY, targetPosition, {
        duration: 1.5,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (latest) => window.scrollTo(0, latest)
      });
    }
  };

  return (
    <section className="relative min-h-screen pt-32 flex flex-col justify-center overflow-hidden grid-bg px-6 md:px-12 bg-[var(--color-bg-base)]">
      <CodeBackground />
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-[var(--color-bg-base)]/20 to-[var(--color-bg-base)] pointer-events-none" />
      
      <div className="max-w-[1600px] mx-auto w-full relative z-10">
        <StaggerContainer className="max-w-5xl" staggerChildren={0.15}>
          <StaggerItem className="flex items-center gap-4 mb-8">
            <span className="text-[var(--color-accent)] font-black uppercase tracking-[0.4em] text-[10px] bg-[var(--color-text-base)]/5 px-4 py-2 rounded-full border border-[var(--color-border-glass)]">{t.hero.tag1}</span>
            <div className="w-8 h-[1px] bg-[var(--color-border-glass)]" />
            <span className="text-[var(--color-text-muted)] font-black uppercase tracking-[0.4em] text-[10px]">{t.hero.tag2}</span>
          </StaggerItem>
          
          <StaggerItem>
            <h1 className="text-[clamp(40px,10vw,150px)] font-display font-black leading-[0.85] tracking-tighter uppercase mb-8 text-[var(--color-text-base)]">
              Design <br />
              <span className="text-reveal">Evolution.</span>
            </h1>
          </StaggerItem>
          
          <StaggerItem>
            <p className="text-[var(--color-text-muted)] text-xl md:text-3xl font-light leading-snug mb-12 max-w-3xl">
              {t.hero.subtitle}
            </p>
          </StaggerItem>

          <StaggerItem className="flex flex-wrap gap-6">
            <button 
              onClick={() => handleSmoothScroll('əlaqə')}
              className="h-16 px-10 bg-[var(--color-accent)] text-black font-black uppercase tracking-tighter rounded-2xl hover:scale-105 transition-transform flex items-center gap-3"
            >
              {t.hero.cta1} <ArrowRight size={20} />
            </button>
            <button 
              onClick={() => handleSmoothScroll('işlərimiz')}
              className="h-16 px-10 glass-panel border-[var(--color-border-glass)] text-[var(--color-text-base)] font-black uppercase tracking-tighter rounded-2xl hover:!bg-[var(--color-text-base)] hover:!text-[var(--color-bg-base)] transition-all"
            >
              {t.hero.cta2}
            </button>
          </StaggerItem>
        </StaggerContainer>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
        <div className="text-[8px] font-black uppercase tracking-[0.5em] text-[var(--color-text-muted)]">{t.hero.scroll}</div>
        <div className="w-[1px] h-12 bg-gradient-to-b from-[var(--color-accent)] to-transparent" />
      </div>
    </section>
  );
};

