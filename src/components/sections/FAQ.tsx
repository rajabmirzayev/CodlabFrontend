import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { FadeUp, StaggerContainer, StaggerItem } from "../ui/Animations";

export const FAQ = () => {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-32 px-6 md:px-12 bg-[var(--color-bg-base)] relative">
       <div className="max-w-[1600px] mx-auto grid lg:grid-cols-2 gap-24">
          <FadeUp>
            <div className="text-[var(--color-accent)] font-bold uppercase tracking-[0.3em] text-[10px] mb-4">{t.faq.badge}</div>
            <h2 className="text-4xl md:text-8xl font-display font-black tracking-tighter text-[var(--color-text-base)] uppercase">{t.faq.title.split(' ')[0]} <br /><span className="text-reveal">{t.faq.title.split(' ').slice(1).join(' ')}</span></h2>
          </FadeUp>

          <StaggerContainer className="space-y-6" staggerChildren={0.1}>
            {t.faq.items.map((faq, i) => (
              <StaggerItem key={i} className="glass-panel border-[var(--color-border-glass)] rounded-3xl overflow-hidden hover:border-[var(--color-accent)]/30 transition-colors">
                <button 
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full p-8 flex items-center justify-between text-left hover:bg-[var(--color-text-base)]/5 transition-colors"
                >
                  <span className="font-bold text-lg md:text-xl uppercase tracking-tighter text-[var(--color-text-base)]">{faq.q}</span>
                  {openIndex === i ? <Minus size={20} className="text-[var(--color-accent)]" /> : <Plus size={20} className="text-[var(--color-text-muted)]" />}
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="px-8 pb-8 text-[var(--color-text-muted)] font-light leading-relaxed text-sm md:text-base border-t border-[var(--color-border-glass)] pt-6"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </StaggerItem>
            ))}
          </StaggerContainer>
       </div>
    </section>
  );
};
