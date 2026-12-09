// A small animated map: a ship sails from Japan to Mombasa, then a car drives on to your door.
export default function RouteArt() {
  const sea = 'M92 96 C 200 30, 360 60, 420 250';
  const road = 'M420 250 C 400 236, 360 222, 330 196';
  return (
    <figure className="route" aria-label="From Japan by sea to Mombasa, then by road to your door">
      <svg viewBox="0 0 520 330" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="rg" x1="0" x2="1"><stop offset="0" stopColor="#BC002D" /><stop offset="1" stopColor="#B58A3C" /></linearGradient>
          <radialGradient id="rbg" cx="25%" cy="15%" r="95%"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#F3E9D2" /></radialGradient>
        </defs>
        <rect width="520" height="330" rx="26" fill="url(#rbg)" stroke="rgba(181,138,60,.35)" />
        <g fill="none" stroke="rgba(14,26,43,.07)" strokeWidth="2" strokeLinecap="round">
          <path d="M30 170 q20 -12 40 0 t40 0 t40 0" /><path d="M170 290 q20 -12 40 0 t40 0 t40 0" /><path d="M300 110 q20 -12 40 0 t40 0" />
        </g>
        <path d={sea} className="r-sea" />
        <path d={road} className="r-road" />
        <g>
          <circle cx="92" cy="96" r="9" fill="#BC002D" className="r-ping" /><circle cx="92" cy="96" r="9" fill="#BC002D" />
          <circle cx="92" cy="96" r="3.2" fill="#fff" />
          <text x="108" y="84" className="r-t">Japan</text><text x="108" y="100" className="r-s">Source and inspect</text>
        </g>
        <g>
          <circle cx="420" cy="250" r="9" fill="#B58A3C" className="r-ping" /><circle cx="420" cy="250" r="9" fill="#B58A3C" />
          <text x="420" y="282" textAnchor="middle" className="r-t">Mombasa</text><text x="420" y="298" textAnchor="middle" className="r-s">Clear at the port</text>
        </g>
        <g>
          <circle cx="330" cy="196" r="9" fill="#0E1A2B" />
          <text x="314" y="184" textAnchor="end" className="r-t">Your door</text><text x="314" y="200" textAnchor="end" className="r-s">Delivered</text>
        </g>
        <g>
          <path d="M-13 3 H13 L9 10 H-9 Z" fill="#0E1A2B" /><path d="M0 -15 V2 H11 Z" fill="#B58A3C" /><path d="M-2 -9 V2 H-10 Z" fill="#E2BE7A" />
          <animateMotion dur="7s" repeatCount="indefinite" path={sea} />
        </g>
        <g>
          <path d="M-11 4 H11 V0 L6 -5 H-6 L-11 0 Z" fill="#BC002D" /><circle cx="-6" cy="5" r="3" fill="#0E1A2B" /><circle cx="6" cy="5" r="3" fill="#0E1A2B" />
          <animateMotion dur="3.5s" begin="3.5s;3.5s" repeatCount="indefinite" path={road} />
        </g>
      </svg>
      <figcaption className="r-cap"><span>Japan</span><span>At sea</span><span>Mombasa</span><span>Your door</span></figcaption>
    </figure>
  );
}
