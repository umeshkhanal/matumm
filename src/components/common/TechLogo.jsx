import {
  siDocker,
  siFastapi,
  siHuggingface,
  siJavascript,
  siLangchain,
  siPostgresql,
  siPython,
  siPytorch,
  siReact,
  siRedis,
  siScikitlearn,
  siTailwindcss,
} from 'simple-icons';

// Brand marks from Simple Icons (CC0), used only to name technologies we work with.
export const TECH_LOGOS = [
  { name: 'Python', icon: siPython },
  { name: 'JavaScript', icon: siJavascript },
  { name: 'React', icon: siReact },
  { name: 'FastAPI', icon: siFastapi },
  { name: 'PostgreSQL', icon: siPostgresql },
  { name: 'Docker', icon: siDocker },
  { name: 'PyTorch', icon: siPytorch },
  { name: 'scikit-learn', icon: siScikitlearn },
  { name: 'LangChain', icon: siLangchain },
  { name: 'Hugging Face', icon: siHuggingface },
  { name: 'Redis', icon: siRedis },
  { name: 'Tailwind CSS', icon: siTailwindcss },
];

export default function TechLogo({ icon, name }) {
  return (
    <div
      className="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-3 py-6 transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-card-hover"
      style={{ '--brand': `#${icon.hex}` }}
    >
      <svg viewBox="0 0 24 24" className="h-8 w-8 fill-slate-400 transition-colors duration-300 group-hover:fill-[var(--brand)]" role="img" aria-label={name}>
        <path d={icon.path} />
      </svg>
      <span className="text-[13px] font-medium text-slate-600">{name}</span>
    </div>
  );
}
