import { useLanguage } from "../../context/LanguageContext";
import { StaggerContainer, StaggerItem, FadeUp } from "../ui/Animations";

export const Process = () => {
  const { t } = useLanguage();
  return (
    <section id="proses" className="py-32 px-6 md:px-12 bg-[var(--color-bg-base)] relative transition-colors duration-500">
       <div className="max-w-[1600px] mx-auto">
          <FadeUp className="flex flex-col md:flex-row justify-between items-end mb-24 gap-10">
            <div>
              <div className="text-[var(--color-accent)] font-bold uppercase tracking-[0.3em] text-[10px] mb-4">{t.process.badge}</div>
              <h2 className="text-4xl md:text-8xl font-display font-black tracking-tighter text-[var(--color-text-base)] uppercase">{t.process.title.split(' ')[0]} <br /><span className="text-reveal">{t.process.title.split(' ').slice(1).join(' ')}</span></h2>
            </div>
            <p className="text-[var(--color-text-muted)] max-w-sm text-lg font-light leading-relaxed">
              {t.process.desc}
            </p>
          </FadeUp>

          <StaggerContainer className="grid md:grid-cols-4 gap-4" staggerChildren={0.1}>
            {t.process.steps.map((step, i) => (
              <StaggerItem 
                key={i}
                className="p-10 glass-panel rounded-[40px] border-[var(--color-border-glass)] relative group transition-transform duration-500 hover:-translate-y-2 hover:scale-[1.02]"
              >
                <div className="text-6xl font-display font-black text-[var(--color-text-base)]/5 absolute top-10 right-10 group-hover:text-[var(--color-accent)]/10 transition-colors uppercaseTracking">{step.icon}</div>
                <h4 className="text-2xl font-black uppercase tracking-tighter mb-4 text-[var(--color-accent)]">{step.title}</h4>
                <p className="text-[var(--color-text-muted)] text-sm font-light leading-relaxed">{step.desc}</p>
              </StaggerItem>
            ))}
          </StaggerContainer>
       </div>
    </section>
  );
};
