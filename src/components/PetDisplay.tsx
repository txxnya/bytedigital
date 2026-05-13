"use client";

interface PetProps { level: number; size?: number; }

export function PetDisplay({ level, size = 180 }: PetProps) {
  const vb = "0 0 200 200";
  const s = { width: size, height: size };

  if (level === 0) return (
    <svg viewBox={vb} style={s} xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="100" cy="108" rx="52" ry="62" fill="#1e1e2a" stroke="#3a3858" strokeWidth="1.5"/>
      <ellipse cx="100" cy="108" rx="44" ry="54" fill="#16161f" stroke="#2e2c48" strokeWidth="1"/>
      <ellipse cx="88" cy="96" rx="5" ry="5" fill="#3a3858" opacity="0.7"/>
      <ellipse cx="114" cy="104" rx="3.5" ry="3.5" fill="#3a3858" opacity="0.5"/>
      <text x="100" y="118" textAnchor="middle" fontSize="30">🥚</text>
    </svg>
  );

  if (level === 1) return (
    <svg viewBox={vb} style={s} xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="100" cy="120" rx="42" ry="34" fill="#2a1f10"/>
      <circle cx="100" cy="84" r="32" fill="#EF9F27"/>
      <ellipse cx="88" cy="78" rx="5.5" ry="6.5" fill="#1a1a28"/>
      <ellipse cx="112" cy="78" rx="5.5" ry="6.5" fill="#1a1a28"/>
      <ellipse cx="88" cy="76" rx="2" ry="2" fill="white"/>
      <ellipse cx="112" cy="76" rx="2" ry="2" fill="white"/>
      <ellipse cx="100" cy="92" rx="6" ry="4" fill="#D85A30"/>
      <path d="M86 99 Q100 108 114 99" fill="none" stroke="#D85A30" strokeWidth="2" strokeLinecap="round"/>
      <ellipse cx="70" cy="116" rx="17" ry="10" fill="#BA7517"/>
      <ellipse cx="130" cy="116" rx="17" ry="10" fill="#BA7517"/>
      <ellipse cx="100" cy="154" rx="8" ry="5" fill="#BA7517"/>
    </svg>
  );

  if (level === 2) return (
    <svg viewBox={vb} style={s} xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="100" cy="124" rx="46" ry="32" fill="#0a2318"/>
      <circle cx="100" cy="86" r="36" fill="#1D9E75"/>
      <ellipse cx="87" cy="79" rx="6" ry="7" fill="#0d1a22"/>
      <ellipse cx="113" cy="79" rx="6" ry="7" fill="#0d1a22"/>
      <ellipse cx="87" cy="77" rx="2.5" ry="2.5" fill="white"/>
      <ellipse cx="113" cy="77" rx="2.5" ry="2.5" fill="white"/>
      <ellipse cx="100" cy="96" rx="5" ry="3.5" fill="#5DCAA5"/>
      <path d="M86 103 Q100 114 114 103" fill="none" stroke="#085041" strokeWidth="2" strokeLinecap="round"/>
      <path d="M100 50 Q110 36 122 43" fill="none" stroke="#5DCAA5" strokeWidth="3" strokeLinecap="round"/>
      <ellipse cx="124" cy="41" rx="11" ry="8" fill="#9FE1CB"/>
      <path d="M100 50 Q90 36 78 43" fill="none" stroke="#5DCAA5" strokeWidth="3" strokeLinecap="round"/>
      <ellipse cx="76" cy="41" rx="11" ry="8" fill="#9FE1CB"/>
      <ellipse cx="64" cy="118" rx="19" ry="11" fill="#0F6E56"/>
      <ellipse cx="136" cy="118" rx="19" ry="11" fill="#0F6E56"/>
    </svg>
  );

  if (level === 3) return (
    <svg viewBox={vb} style={s} xmlns="http://www.w3.org/2000/svg">
      <rect x="58" y="98" width="84" height="66" rx="14" fill="#1a1830"/>
      <rect x="66" y="106" width="68" height="50" rx="9" fill="#0d0d14"/>
      <text x="100" y="128" textAnchor="middle" fontSize="10" fill="#7F77DD" fontFamily="monospace">{'<'}/code{'>'}</text>
      <text x="100" y="143" textAnchor="middle" fontSize="10" fill="#534AB7" fontFamily="monospace">compile()</text>
      <text x="100" y="156" textAnchor="middle" fontSize="9" fill="#3a3878" fontFamily="monospace">{'>'}_</text>
      <circle cx="100" cy="68" r="34" fill="#CECBF6"/>
      <ellipse cx="87" cy="61" rx="6.5" ry="7.5" fill="#16161f"/>
      <ellipse cx="113" cy="61" rx="6.5" ry="7.5" fill="#16161f"/>
      <ellipse cx="87" cy="59" rx="2.5" ry="2.5" fill="white"/>
      <ellipse cx="113" cy="59" rx="2.5" ry="2.5" fill="white"/>
      <ellipse cx="100" cy="78" rx="5" ry="3.5" fill="#AFA9EC"/>
      <path d="M86 84 Q100 95 114 84" fill="none" stroke="#7F77DD" strokeWidth="2.5" strokeLinecap="round"/>
      <rect x="34" y="102" width="22" height="14" rx="6" fill="#AFA9EC"/>
      <rect x="144" y="102" width="22" height="14" rx="6" fill="#AFA9EC"/>
    </svg>
  );

  if (level === 4) return (
    <svg viewBox={vb} style={s} xmlns="http://www.w3.org/2000/svg">
      <rect x="52" y="94" width="96" height="72" rx="16" fill="#0c1829"/>
      <rect x="60" y="102" width="80" height="56" rx="10" fill="#020d1a"/>
      <text x="100" y="122" textAnchor="middle" fontSize="9" fill="#378ADD" fontFamily="monospace">01101000 01100001</text>
      <text x="100" y="136" textAnchor="middle" fontSize="9" fill="#185FA5" fontFamily="monospace">01111000 00100000</text>
      <text x="100" y="150" textAnchor="middle" fontSize="9" fill="#0C447C" fontFamily="monospace">root@byte:~$ _</text>
      <circle cx="100" cy="64" r="36" fill="#B5D4F4"/>
      <ellipse cx="86" cy="56" rx="7" ry="8" fill="#020d1a"/>
      <ellipse cx="114" cy="56" rx="7" ry="8" fill="#020d1a"/>
      <ellipse cx="86" cy="54" rx="3" ry="3" fill="#378ADD"/>
      <ellipse cx="114" cy="54" rx="3" ry="3" fill="#378ADD"/>
      <ellipse cx="100" cy="74" rx="5" ry="3.5" fill="#85B7EB"/>
      <path d="M85 80 Q100 93 115 80" fill="none" stroke="#378ADD" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M64 62 L48 48 L38 62" fill="none" stroke="#378ADD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <line x1="48" y1="48" x2="48" y2="36" stroke="#378ADD" strokeWidth="2" strokeLinecap="round"/>
      <path d="M136 62 L152 48 L162 62" fill="none" stroke="#378ADD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <line x1="152" y1="48" x2="152" y2="36" stroke="#378ADD" strokeWidth="2" strokeLinecap="round"/>
      <rect x="30" y="100" width="20" height="14" rx="7" fill="#85B7EB"/>
      <rect x="150" y="100" width="20" height="14" rx="7" fill="#85B7EB"/>
    </svg>
  );

  // Level 5 — Archmage
  return (
    <svg viewBox={vb} style={s} xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="148" r="40" fill="rgba(127,119,221,0.12)"/>
      <circle cx="100" cy="148" r="26" fill="rgba(127,119,221,0.18)"/>
      <rect x="55" y="96" width="90" height="68" rx="16" fill="#1a1040"/>
      <rect x="63" y="104" width="74" height="52" rx="10" fill="#0a0818"/>
      <text x="100" y="124" textAnchor="middle" fontSize="11" fill="#CECBF6" fontFamily="monospace">✦ ARCHMAGE ✦</text>
      <text x="100" y="140" textAnchor="middle" fontSize="10" fill="#AFA9EC" fontFamily="monospace">byte.exe --god</text>
      <text x="100" y="155" textAnchor="middle" fontSize="9" fill="#534AB7" fontFamily="monospace">∞ commits today</text>
      <circle cx="100" cy="58" r="38" fill="#7F77DD"/>
      <ellipse cx="86" cy="50" rx="7.5" ry="8.5" fill="#EEEDFE"/>
      <ellipse cx="114" cy="50" rx="7.5" ry="8.5" fill="#EEEDFE"/>
      <ellipse cx="86" cy="48" rx="3.5" ry="3.5" fill="#534AB7"/>
      <ellipse cx="114" cy="48" rx="3.5" ry="3.5" fill="#534AB7"/>
      <ellipse cx="100" cy="70" rx="5" ry="3.5" fill="#CECBF6"/>
      <path d="M85 77 Q100 90 115 77" fill="none" stroke="#EEEDFE" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M100 20 L104 6 L100 14 L96 6 Z" fill="#FAC775"/>
      <path d="M76 30 L64 16 L74 26 L68 14 Z" fill="#FAC775" opacity="0.8"/>
      <path d="M124 30 L136 16 L126 26 L132 14 Z" fill="#FAC775" opacity="0.8"/>
      <rect x="30" y="100" width="23" height="14" rx="7" fill="#AFA9EC"/>
      <rect x="147" y="100" width="23" height="14" rx="7" fill="#AFA9EC"/>
    </svg>
  );
}
