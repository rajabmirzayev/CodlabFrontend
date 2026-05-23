import { Instagram, Facebook, Linkedin, ArrowRight } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { Logo } from "../ui/Logo";

export const Footer = () => {
  const { t } = useLanguage();
  return (
    <footer className="py-20 px-6 md:px-12 border-t border-[var(--color-border-glass)] bg-[var(--color-bg-base)]">
      <div className="max-w-[1600px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 text-center md:text-left">
          <div>
            <div className="flex items-center gap-3 mb-6 justify-center md:justify-start">
              <Logo className="text-xl" />
            </div>
            <p className="text-[var(--color-text-muted)] text-sm max-w-xs font-light leading-relaxed">
              {t.footer.desc}
            </p>
          </div>

          <div className="flex gap-8">
            {[Instagram, Facebook, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="w-12 h-12 glass-panel rounded-full flex items-center justify-center text-[var(--color-text-muted)] hover:text-[var(--color-accent)] hover:border-[var(--color-accent)]/20 transition-all">
                <Icon size={20} />
              </a>
            ))}
          </div>

          <div className="text-center md:text-right">
            <div className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--color-text-muted)] mb-4 block">{t.footer.newsletter}</div>
            <div className="flex items-center gap-2 border-b border-[var(--color-border-glass)] pb-2">
              <input type="text" className="bg-transparent outline-none text-sm font-medium w-48 text-[var(--color-text-base)] placeholder:text-[var(--color-text-muted)]/50" placeholder={t.footer.placeholder} />
              <ArrowRight size={16} className="text-[var(--color-text-muted)]" />
            </div>
          </div>
        </div>

        <div className="mt-20 pt-10 border-t border-[var(--color-border-glass)] flex flex-col md:flex-row justify-between items-center gap-6">
           <span className="text-[10px] font-black tracking-[0.3em] text-[var(--color-text-muted)] uppercase">{t.footer.rights}</span>
           <div className="flex gap-10 text-[10px] font-black tracking-[0.3em] text-[var(--color-text-muted)] uppercase">
              <a href="#" className="hover:text-[var(--color-text-base)] transition-colors">Privacy</a>
              <a href="#" className="hover:text-[var(--color-text-base)] transition-colors">Terms</a>
           </div>
        </div>
      </div>
    </footer>
  );
};
