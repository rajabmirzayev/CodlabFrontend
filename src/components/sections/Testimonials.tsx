import { Quote } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { FadeUp, StaggerContainer, StaggerItem } from "../ui/Animations";

export const Testimonials = () => {
  const { t, lang } = useLanguage();
  const reviews = [
    { name: "Samir E.", role: "CEO, TechRetail", text: lang === "AZ" ? "CODLAB ilə işləmək bizim rəqəmsal satışlarımızı 40% artırdı. Professional yanaşma və sürətli icra bizi məftun etdi." : "Working with CODLAB increased our digital sales by 40%. Professional approach and fast execution impressed us." },
    { name: "Aysel M.", role: "Founder, Glow Beauty", text: lang === "AZ" ? "Minimalist dizayn və sürətli sayt - tam istədiyimiz kimi. Brendimizin yenilənməsi üçün doğru ünvan oldu." : "Minimalist design and fast website - exactly what we wanted. It was the right place for our brand renewal." },
    { name: "Elvin Q.", role: "Manager, FinTech Lab", text: lang === "AZ" ? "Veb saytımız artıq Google-da ilk sıralardadır. SEO və performans mövzusunda həqiqətən labaratoriya dəqiqliyi var." : "Our website is already in the top rankings on Google. There is truly laboratory precision in SEO and performance." }
  ];

  return (
    <section className="py-32 px-6 md:px-12 bg-[var(--color-bg-base)] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--color-accent)]/5 rounded-full blur-[100px]" />
      <div className="max-w-[1600px] mx-auto">
        <FadeUp className="text-center mb-20">
          <div className="text-[var(--color-accent)] font-bold uppercase tracking-[0.3em] text-[10px] mb-4">{t.testimonials.badge}</div>
          <h2 className="text-4xl md:text-[clamp(60px,5vw,100px)] font-display font-black tracking-tighter text-[var(--color-text-base)] uppercase">{t.testimonials.title}</h2>
        </FadeUp>

        <StaggerContainer className="grid md:grid-cols-3 gap-8">
          {reviews.map((rev, i) => (
            <StaggerItem 
              key={i}
              className="p-10 glass-panel rounded-[40px] border-[var(--color-border-glass)] relative transition-transform duration-500 hover:-translate-y-2 hover:scale-[1.02]"
            >
              <Quote className="text-[var(--color-accent)]/20 absolute top-10 right-10" size={60} />
              <p className="text-[var(--color-text-muted)] font-light leading-relaxed mb-8 relative z-10 italic">
                "{rev.text}"
              </p>
              <div>
                 <div className="font-bold text-lg text-[var(--color-text-base)]">{rev.name}</div>
                 <div className="text-[10px] uppercase font-bold tracking-widest text-[var(--color-accent)]">{rev.role}</div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};
