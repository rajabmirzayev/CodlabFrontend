export const Logo = ({ className = "text-2xl" }: { className?: string }) => (
  <div className={`flex items-center font-display font-black tracking-tighter leading-none ${className}`}>
    <span className="text-inherit">COD</span>
    <span className="text-[var(--color-accent)]">LAB</span>
  </div>
);
