import { Share2, Layout, Settings, Zap } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { StaggerContainer, StaggerItem, FadeUp } from "../ui/Animations";

export const Services = () => {
  const { t } = useLanguage();
  const services = [
    {
      title: t.services.cards[0].title,
      desc: t.services.cards[0].desc,
      icon: <Share2 className="text-[var(--color-accent)]" />,
      features: t.services.cards[0].features
    },
    {
      title: t.services.cards[1].title,
      desc: t.services.cards[1].desc,
      icon: <Layout className="text-[var(--color-accent)]" />,
      features: t.services.cards[1].features
    },
    {
      title: t.services.cards[2].title,
      desc: t.services.cards[2].desc,
      icon: <Settings className="text-[var(--color-accent)]" />,
      features: t.services.cards[2].features
    },
    {
      title: t.services.cards[3].title,
      desc: t.services.cards[3].desc,
      icon: <Zap className="text-yellow-500" />,
      features: t.services.cards[3].features
    }
  ];

  return (
    <section id="xidmətlər" className="py-32 px-6 md:px-12 bg-[var(--color-bg-base)]">
      <div className="max-w-[1600px] mx-auto">
        <FadeUp className="grid lg:grid-cols-2 gap-20 items-end mb-24">
          <div>
            <div className="text-[var(--color-accent)] font-bold uppercase tracking-[0.3em] text-[10px] mb-4">{t.services.badge}</div>
            <h2 className="text-4xl md:text-8xl font-display font-black tracking-tighter text-[var(--color-text-base)]">{t.services.title.split(' ')[0]} <br /><span className="text-reveal">{t.services.title.split(' ').slice(1).join(' ')}</span></h2>
          </div>
          <p className="text-[var(--color-text-muted)] text-xl font-light leading-relaxed">
            {t.services.desc}
          </p>
        </FadeUp>

        <StaggerContainer className="grid md:grid-cols-2 gap-6" staggerChildren={0.15}>
          {services.map((service, i) => (
            <StaggerItem
              key={i}
              className="p-10 glass-panel rounded-[40px] group transition-all duration-500 hover:border-[var(--color-accent)]/30"
            >
              <div className="w-14 h-14 bg-[var(--color-text-base)]/5 rounded-2xl flex items-center justify-center mb-10 group-hover:bg-[var(--color-text-base)] transition-colors duration-500">
                <div className="group-hover:text-[var(--color-bg-base)] transition-colors duration-500">
                  {service.icon}
                </div>
              </div>
              <h3 className="text-3xl font-black mb-6 tracking-tight text-[var(--color-text-base)]">{service.title}</h3>
              <p className="text-[var(--color-text-muted)] mb-10 leading-relaxed font-light">{service.desc}</p>
              
              <div className="flex flex-wrap gap-3">
                {service.features.map(f => (
                  <span key={f} className="text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 bg-[var(--color-text-base)]/5 rounded-full text-[var(--color-text-muted)]">
                    {f}
                  </span>
                ))}
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};
