import { useMemo } from "react";

export const CodeBackground = () => {
  const codeLines = [
    "const lab = new CODLAB();",
    "export default function App() {",
    "git commit -m 'evolution'",
    "while(true) { innovate(); }",
    "import { AI } from 'future';",
    "npm run success --prod",
    "await lab.render(vision);",
    "console.log('CODLAB ACTIVE');",
    "<div>Build the Future</div>",
    "const tech = vision + code;",
    "docker-compose up -d",
    "systemctl restart mind",
    "process.env.LIMIT = 'NONE'",
    "new Factory('creative')",
  ];

  const repeatedLines = [...codeLines, ...codeLines, ...codeLines, ...codeLines];

  // Pre-calculate random values so they don't change on re-renders, 
  // and we don't do math on every render frame
  const columns = useMemo(() => {
    return Array.from({ length: 25 }).map(() => ({
      duration: Math.random() * 15 + 15,
      opacity: Math.random() * 0.4 + 0.4,
      fontSize: `${Math.random() * 5 + 10}px`
    }));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[var(--code-opacity,0.15)] select-none font-mono">
      <style>
        {`
          @keyframes scrollDown {
            0% { transform: translateY(0); }
            100% { transform: translateY(-1200px); }
          }
          .code-column {
            animation-name: scrollDown;
            animation-timing-function: linear;
            animation-iteration-count: infinite;
            will-change: transform;
            transform-style: preserve-3d;
            backface-visibility: hidden;
          }
        `}
      </style>
      <div className="flex justify-around absolute inset-0 gap-2">
        {columns.map((col, i) => (
          <div
            key={i}
            className="flex flex-col gap-16 whitespace-nowrap text-[var(--color-accent)] code-column"
            style={{ 
              animationDuration: `${col.duration}s`,
              opacity: col.opacity,
              fontSize: col.fontSize,
              textShadow: "0 0 15px currentColor"
            }}
          >
            {repeatedLines.map((line, j) => (
              <span key={j} className="tracking-widest uppercase font-bold">
                {line}
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-bg-base)] via-transparent to-[var(--color-bg-base)]" />
    </div>
  );
};
