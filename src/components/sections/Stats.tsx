import { useLanguage } from "../../context/LanguageContext";
import { StaggerContainer, StaggerItem } from "../ui/Animations";

export const Stats = () => {
  const { t } = useLanguage();
  const stats = [
    { label: t.stats.projects, value: "120+" },
    { label: t.stats.reach, value: "350K+" },
    { label: t.stats.clients, value: "50+" },
    { label: t.stats.exp, value: "5+" }
  ];

  return (
    <div className="py-20 border-y border-[var(--color-border-glass)] bg-[var(--color-bg-base)] overflow-hidden relative">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-20" staggerChildren={0.1}>
          {stats.map((stat, i) => (
            <StaggerItem 
              key={i}
              className="text-center md:text-left hover:scale-[1.02] transition-transform"
            >
              <div className="text-4xl md:text-6xl font-display font-black tracking-tighter text-[var(--color-accent)] mb-2">{stat.value}</div>
              <div className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--color-text-muted)]">{stat.label}</div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </div>
  );
};
