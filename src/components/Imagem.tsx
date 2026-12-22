import { fotos } from "../dados";
import type { Arte } from "../cardapio";

// Foto real quando configurada; senão, ilustração em SVG.
export function Imagem({ foto, arte, alt, className = "", prioridade = false }:
  { foto: string; arte: Arte; alt: string; className?: string; prioridade?: boolean }) {
  const src = fotos[foto];
  if (src) return <img src={src} alt={alt} loading={prioridade ? "eager" : "lazy"} decoding="async" className={`h-full w-full object-cover ${className}`} />;
  return (
    <div role="img" aria-label={`Ilustração: ${alt}`} className={`relative h-full w-full overflow-hidden ${className}`}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
        <rect width="400" height="300" fill="#1a0f0b" />
        <ellipse cx="200" cy="300" rx="230" ry="130" fill="#b8321c" opacity=".35" />
        <ellipse cx="200" cy="310" rx="150" ry="80" fill="#f08a24" opacity=".35" />
        {[60, 100, 140, 180, 220, 260].map(y => <rect key={y} x="0" y={y} width="400" height="5" fill="#3a2c27" />)}
        <Desenho arte={arte} />
      </svg>
    </div>
  );
}

function Desenho({ arte }: { arte: Arte }) {
  const marcas = (xs: number[], y1: number, y2: number) => xs.map(x => <path key={x} d={`M${x} ${y1}l36 ${y2 - y1}`} stroke="#3b140c" strokeWidth="9" strokeLinecap="round" opacity=".75" />);
  switch (arte) {
    case "carne": return <g><path d="M76 176c-6-52 52-92 130-90s126 30 120 78-70 66-136 62-110-12-114-50Z" fill="#7c2718" /><path d="M76 168c-2-52 56-86 132-84s124 30 118 72c-22-34-68-48-124-48s-106 22-126 60Z" fill="#e8b765" />{marcas([130, 180, 230], 138, 200)}</g>;
    case "costela": return <g><rect x="80" y="110" width="240" height="100" rx="34" fill="#74241a" />{[105, 155, 205, 255].map(x => <g key={x}><rect x={x} y="80" width="24" height="160" rx="12" fill="#eadcc0" /><rect x={x - 8} y="122" width="40" height="76" rx="16" fill="#8d2f1d" /></g>)}</g>;
    case "linguica": return <g fill="none" stroke="#9c3b20" strokeWidth="40" strokeLinecap="round"><path d="M90 130q100-55 220 0" /><path d="M90 205q110 45 220-5" /><path d="M110 118q80-32 170-6" stroke="#d9783f" strokeWidth="7" /></g>;
    case "coracao": return <g><path d="M40 175h320" stroke="#c9c4bd" strokeWidth="8" />{[100, 155, 210, 265, 315].map(x => <path key={x} d={`M${x} 212c-44-28-34-82 0-60 34-22 44 32 0 60Z`} fill="#8a2a22" stroke="#d9783f" strokeWidth="4" />)}</g>;
    case "pao": return <g>{[95, 205].map(x => <g key={x}><rect x={x} y="110" width="100" height="100" rx="40" fill="#d99a45" />{[135, 160, 185].map(y => <path key={y} d={`M${x + 20} ${y}h60`} stroke="#fbe6ae" strokeWidth="9" strokeLinecap="round" />)}</g>)}</g>;
    case "prato": return <g>{([[110, "#f2eee2"], [200, "#d9a441"], [290, "#b83a28"]] as const).map(([x, c]) => <g key={x}><circle cx={x} cy="160" r="52" fill="#5b3a29" /><circle cx={x} cy="155" r="38" fill={c} /></g>)}<circle cx="282" cy="148" r="8" fill="#5f8a3b" /><circle cx="300" cy="164" r="8" fill="#f2eee2" /></g>;
    case "doce": return <g><ellipse cx="200" cy="215" rx="130" ry="28" fill="#eee6d8" /><path d="M120 210l22-92h116l22 92Z" fill="#e7b04a" /><ellipse cx="200" cy="118" rx="58" ry="16" fill="#7a3410" /><path d="M142 120q8 45 18 8t20 2v-12Z" fill="#7a3410" /></g>;
    case "brigadeiro": return <g><ellipse cx="200" cy="205" rx="90" ry="24" fill="#eee6d8" /><path d="M125 125h150l-22 82h-106Z" fill="#b4231f" /><ellipse cx="200" cy="125" rx="75" ry="24" fill="#4a2010" />{[160, 185, 210, 235].map((x, i) => <path key={x} d={`M${x} ${118 + (i % 2) * 12}l10 4`} stroke="#c98b5a" strokeWidth="5" strokeLinecap="round" />)}</g>;
    case "queijo": return <g><ellipse cx="200" cy="215" rx="130" ry="28" fill="#5b3a29" /><path d="M95 130h100v80H95Z" fill="#f5efd9" /><path d="M205 145h100v65H205Z" fill="#a31f2b" /><path d="M95 130l18-18h100l-18 18Z" fill="#fffaea" /><path d="M205 145l18-18h100l-18 18Z" fill="#c4313d" /></g>;
    case "mesa": return <g><rect x="50" y="170" width="300" height="22" rx="6" fill="#8a5a36" /><path d="M80 192v80M320 192v80" stroke="#6b4329" strokeWidth="14" />{[120, 200, 280].map(x => <g key={x}><ellipse cx={x} cy="165" rx="32" ry="9" fill="#efe8da" /><path d={`M${x} 20v45`} stroke="#c9a45c" strokeWidth="3" /><path d={`M${x - 24} 88q24-44 48 0Z`} fill="#c9a45c" /></g>)}</g>;
    case "fogo": return <g>{[90, 160, 240, 310].map((x, i) => <path key={x} d={`M${x} 285c-52-20-34-78-6-${96 + (i % 2) * 40} 2 34 50 46 40 96-4 18-18 24-34 14Z`} fill={i % 2 ? "#f2a32c" : "#d6451f"} />)}</g>;
  }
}
