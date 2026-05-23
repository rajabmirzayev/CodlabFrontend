import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, Zap } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { FadeUp, StaggerContainer, StaggerItem } from "../ui/Animations";

export const Contact = () => {
  const { t } = useLanguage();
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => setStatus("success"), 2000);
  };

  return (
    <section id="əlaqə" className="py-32 px-6 md:px-12 bg-[var(--color-bg-base)] relative transition-colors duration-500">
      <div className="max-w-[1600px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-20">
          <StaggerContainer>
            <StaggerItem>
              <div className="text-[var(--color-accent)] font-bold uppercase tracking-[0.3em] text-[10px] mb-4 uppercase">{t.contact.badge}</div>
            </StaggerItem>
            <StaggerItem>
              <h2 className="text-4xl md:text-8xl font-display font-black tracking-tighter text-[var(--color-text-base)] uppercase mb-10 leading-[0.9]">Gəlin Yeni Bir <br /><span className="text-reveal">Dünya Quraq.</span></h2>
            </StaggerItem>
            
            <div className="space-y-12">
              <StaggerItem className="flex items-center gap-8 group cursor-pointer hover:translate-x-2 transition-transform">
                <div className="w-16 h-16 rounded-2xl bg-[var(--color-text-base)]/5 flex items-center justify-center text-[var(--color-accent)] group-hover:bg-[var(--color-accent)] group-hover:text-black transition-all">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-[var(--color-text-muted)] mb-1">{t.contact.mail}</div>
                  <div className="text-xl font-bold text-[var(--color-text-base)]">office@codlab.az</div>
                </div>
              </StaggerItem>

              <StaggerItem className="flex items-center gap-8 group cursor-pointer hover:translate-x-2 transition-transform">
                <div className="w-16 h-16 rounded-2xl bg-[var(--color-text-base)]/5 flex items-center justify-center text-[var(--color-accent)] group-hover:bg-[var(--color-accent)] group-hover:text-black transition-all">
                  <Phone size={24} />
                </div>
                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-[var(--color-text-muted)] mb-1">{t.contact.phone}</div>
                  <div className="text-xl font-bold text-[var(--color-text-base)]">+994 50 123 45 67</div>
                </div>
              </StaggerItem>

              <StaggerItem className="flex items-center gap-8 group cursor-pointer hover:translate-x-2 transition-transform">
                <div className="w-16 h-16 rounded-2xl bg-[var(--color-text-base)]/5 flex items-center justify-center text-[var(--color-accent)] group-hover:bg-[var(--color-accent)] group-hover:text-black transition-all">
                  <MapPin size={24} />
                </div>
                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-[var(--color-text-muted)] mb-1">{t.contact.office}</div>
                  <div className="text-xl font-bold text-[var(--color-text-base)]">Bakı, White City Office Building</div>
                </div>
              </StaggerItem>
            </div>
          </StaggerContainer>

          <FadeUp delay={0.2} className="glass-panel p-10 md:p-16 rounded-[60px] border-[var(--color-border-glass)] relative overflow-hidden">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center space-y-6 py-20"
                >
                  <div className="w-20 h-20 bg-[var(--color-accent)] rounded-full flex items-center justify-center text-black shadow-[0_0_50px_var(--color-accent)]">
                     <Zap size={40} />
                  </div>
                  <h3 className="text-4xl font-display font-black uppercase tracking-tighter text-[var(--color-text-base)]">{t.contact.form.success}</h3>
                  <p className="text-[var(--color-text-muted)] max-w-xs mx-auto">{t.contact.form.successDesc}</p>
                  <button 
                    onClick={() => setStatus("idle")}
                    className="text-[var(--color-accent)] font-bold uppercase tracking-widest text-xs border-b border-[var(--color-accent)] pb-1"
                  >
                    {t.contact.form.newMsg}
                  </button>
                </motion.div>
              ) : (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-8"
                >
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-text-muted)] ml-4">{t.contact.form.name}</label>
                      <input type="text" required placeholder={t.contact.form.placeholderName} className="w-full bg-[var(--color-text-base)]/5 border border-[var(--color-border-glass)] rounded-2xl px-6 py-4 focus:border-[var(--color-accent)]/50 outline-none transition-all placeholder:text-[var(--color-text-muted)]/30 text-[var(--color-text-base)]" />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-text-muted)] ml-4">{t.contact.form.email}</label>
                      <input type="email" required placeholder="office@codlab.az" className="w-full bg-[var(--color-text-base)]/5 border border-[var(--color-border-glass)] rounded-2xl px-6 py-4 focus:border-[var(--color-accent)]/50 outline-none transition-all placeholder:text-[var(--color-text-muted)]/30 text-[var(--color-text-base)]" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-text-muted)] ml-4">{t.contact.form.service}</label>
                    <select className="w-full bg-[var(--color-text-base)]/5 border border-[var(--color-border-glass)] rounded-2xl px-6 py-4 focus:border-[var(--color-accent)]/50 outline-none transition-all appearance-none text-[var(--color-text-base)]">
                      <option className="bg-[var(--color-bg-base)] text-[var(--color-text-base)]">SMM Strateji</option>
                      <option className="bg-[var(--color-bg-base)] text-[var(--color-text-base)]">Web Development</option>
                      <option className="bg-[var(--color-bg-base)] text-[var(--color-text-base)]">AI Integration</option>
                      <option className="bg-[var(--color-bg-base)] text-[var(--color-text-base)]">Brand Identity</option>
                    </select>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-text-muted)] ml-4">{t.contact.form.msg}</label>
                    <textarea rows={4} required placeholder={t.contact.form.placeholderMsg} className="w-full bg-[var(--color-text-base)]/5 border border-[var(--color-border-glass)] rounded-2xl px-6 py-4 focus:border-[var(--color-accent)]/50 outline-none transition-all resize-none placeholder:text-[var(--color-text-muted)]/30 text-[var(--color-text-base)]"></textarea>
                  </div>
                  <button 
                    disabled={status === "sending"}
                    className="w-full bg-[var(--color-text-base)] text-[var(--color-bg-base)] font-black uppercase tracking-[0.2em] py-5 rounded-2xl hover:bg-[var(--color-accent)] hover:text-black transition-all duration-500 disabled:opacity-50"
                  >
                    {status === "sending" ? t.contact.form.sending : t.contact.form.submit}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </FadeUp>
        </div>
      </div>
    </section>
  );
};
