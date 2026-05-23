import { useState, useEffect } from "react";
import { motion, AnimatePresence, animate } from "motion/react";
import { Sun, Moon } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { Logo } from "../ui/Logo";

export const Navbar = ({ isDark, onToggle }: { isDark: boolean, onToggle: () => void }) => {
  const [scrolled, setScrolled] = useState(false);
  const { lang, setLang, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: t.nav.services, href: "#xidmətlər" },
    { label: t.nav.works, href: "#işlərimiz" },
    { label: t.nav.about, href: "#haqqımızda" },
    { label: t.nav.contact, href: "#əlaqə" }
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? "py-4 bg-[var(--color-bg-base)]/80 backdrop-blur-md border-b border-[var(--color-border-glass)]" : "py-8 bg-transparent"}`}>
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Logo />
        </div>

        {/* Action Group: Theme & Lang - Always Visible */}
        <div className="flex items-center gap-2 md:gap-4 order-2 lg:order-3">
          <div className="flex bg-[var(--color-text-base)]/5 border border-[var(--color-border-glass)] rounded-2xl p-1 gap-0.5 shadow-inner">
            {(["AZ", "EN"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`relative px-3 md:px-4 h-8 md:h-10 rounded-xl text-[9px] md:text-[10px] font-bold tracking-widest transition-all duration-500 overflow-hidden group ${
                  lang === l 
                    ? "text-black" 
                    : "text-[var(--color-text-muted)] hover:text-[var(--color-text-base)]"
                }`}
              >
                {lang === l && (
                  <motion.div
                    layoutId="nav-lang-bg"
                    className="absolute inset-0 bg-[var(--color-accent)] rounded-xl z-0"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{l}</span>
                {lang !== l && (
                  <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-colors" />
                )}
              </button>
            ))}
          </div>

          <button 
            onClick={onToggle}
            className="w-10 h-10 md:w-12 md:h-12 glass-panel border-[var(--color-border-glass)] rounded-2xl flex items-center justify-center hover:!bg-[var(--color-text-base)] hover:!text-[var(--color-bg-base)] transition-all group relative overflow-hidden text-[var(--color-text-base)]"
          >
            <AnimatePresence mode="wait">
              {isDark ? (
                <motion.div
                  key="sun"
                  initial={{ y: 20, opacity: 0, rotate: 45 }}
                  animate={{ y: 0, opacity: 1, rotate: 0 }}
                  exit={{ y: -20, opacity: 0, rotate: -45 }}
                >
                  <Sun size={18} className="md:w-5 md:h-5" />
                </motion.div>
              ) : (
                <motion.div
                  key="moon"
                  initial={{ y: 20, opacity: 0, rotate: 45 }}
                  animate={{ y: 0, opacity: 1, rotate: 0 }}
                  exit={{ y: -20, opacity: 0, rotate: -45 }}
                >
                  <Moon size={18} className="md:w-5 md:h-5" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>

          <button 
            onClick={() => {
              const elem = document.getElementById('əlaqə');
              if (elem) {
                const targetPosition = elem.getBoundingClientRect().top + window.scrollY - 100;
                animate(window.scrollY, targetPosition, {
                  duration: 1.5,
                  ease: [0.16, 1, 0.3, 1],
                  onUpdate: (latest) => window.scrollTo(0, latest)
                });
              }
            }}
            className="hidden sm:block px-6 py-3 bg-[var(--color-text-base)] text-[var(--color-bg-base)] rounded-2xl font-black text-[9px] md:text-[10px] uppercase tracking-widest hover:bg-[var(--color-accent)] hover:text-black transition-all shadow-lg active:scale-95"
          >
            {t.nav.start}
          </button>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-8 order-2">
          {navLinks.map((link) => (
            <a 
              key={link.label} 
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                const targetId = link.href.replace(/.*\#/, "");
                const elem = document.getElementById(targetId);
                if (elem) {
                  const targetPosition = elem.getBoundingClientRect().top + window.scrollY - 100;
                  animate(window.scrollY, targetPosition, {
                    duration: 1.5,
                    ease: [0.16, 1, 0.3, 1],
                    onUpdate: (latest) => window.scrollTo(0, latest)
                  });
                }
              }}
              className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};
