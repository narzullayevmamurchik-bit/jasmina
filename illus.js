/* ===== Magical academy illustrations (inline SVG, original art) ===== */
const ILL = {};
const STAR = (x, y, s, c = "#F7D774") => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -10 L2.4 -2.4 10 0 2.4 2.4 0 10 -2.4 2.4 -10 0 -2.4 -2.4Z" fill="${c}"/>`;
const SKY = (id, w, h, r = 14) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B1D63"/><stop offset="1" stop-color="#4B2E86"/></linearGradient></defs><rect width="${w}" height="${h}" rx="${r}" fill="url(#${id})"/>`;
const DOTS = pts => pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFF6D8" opacity=".85"/>`).join("");

ILL.registan = `<svg class="ill" viewBox="0 0 360 180" role="img" aria-label="Oy nuri ostidagi sehrli akademiya qal'asi, uchayotgan boyqush va sehrli kitob">
<defs>
<linearGradient id="bSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140D38"/><stop offset=".6" stop-color="#3A2378"/><stop offset="1" stop-color="#6B3F9E"/></linearGradient>
<radialGradient id="bMoon"><stop offset="0" stop-color="#FFF6D0" stop-opacity=".9"/><stop offset="1" stop-color="#FFF6D0" stop-opacity="0"/></radialGradient>
<linearGradient id="bHill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#21154A"/><stop offset="1" stop-color="#0E0828"/></linearGradient>
<radialGradient id="bBook"><stop offset="0" stop-color="#FFE7A3" stop-opacity=".8"/><stop offset="1" stop-color="#FFE7A3" stop-opacity="0"/></radialGradient>
</defs>
<rect width="360" height="180" fill="url(#bSky)"/>
${DOTS([[20,20,1.2],[48,48,.9],[80,16,1.4],[120,36,1],[150,12,1.1],[200,28,.9],[236,14,1.3],[262,52,1],[340,20,1.2],[330,70,.9],[16,84,1],[100,70,.8],[180,60,.8]])}
${STAR(64, 34, .8)}${STAR(214, 46, .6, "#FFFFFF")}${STAR(318, 96, .5)}
<circle cx="296" cy="44" r="46" fill="url(#bMoon)"/><circle cx="296" cy="44" r="22" fill="#FFF3C4"/><circle cx="305" cy="38" r="20" fill="#3A2378" opacity=".0"/>
<circle cx="288" cy="38" r="3.5" fill="#EADDA6"/><circle cx="302" cy="52" r="4.5" fill="#EADDA6"/><circle cx="304" cy="34" r="2.2" fill="#EADDA6"/>
<g fill="#120A30">
<path d="M150 124 V70 L162 46 L174 70 V124Z"/><path d="M186 124 V58 L200 26 L214 58 V124Z"/><path d="M226 124 V76 L236 56 L246 76 V124Z"/>
<rect x="140" y="92" width="116" height="34"/><path d="M140 92 h8 v-6 h8 v6 h8 v-6 h8 v6 h8 v-6 h8 v6 h8 v-6 h8 v6 h8 v-6 h8 v6 h8 v-6 h8 v6 h8 v-6 h8 v6 h4"/>
<path d="M118 126 V96 L127 80 L136 96 V126Z"/>
</g>
<g fill="#F7C95C"><circle cx="162" cy="62" r="2.6"/><rect x="159" y="78" width="6" height="9" rx="3"/><rect x="197" y="44" width="6" height="10" rx="3"/><rect x="197" y="66" width="6" height="10" rx="3"/><rect x="233" y="84" width="6" height="9" rx="3"/><rect x="124" y="102" width="6" height="8" rx="3"/><rect x="170" y="104" width="6" height="8" rx="3"/><rect x="214" y="104" width="6" height="8" rx="3"/></g>
<path d="M190 126 V114 Q200 104 210 114 V126Z" fill="#F7C95C" opacity=".85"/>
<path d="M0 140 Q70 112 150 126 T290 122 T360 130 V180 H0Z" fill="url(#bHill)"/>
<path d="M0 158 Q90 140 180 152 T360 150 V180 H0Z" fill="#0B0620"/>
<g transform="translate(250 92)"><path d="M0 0 Q-10 -12 -22 -6 Q-12 -4 -6 4Z M0 0 Q10 -12 22 -6 Q12 -4 6 4Z" fill="#D9C7A0"/><ellipse cx="0" cy="3" rx="5" ry="6" fill="#B89A6A"/><circle cx="-2" cy="1" r="1.1" fill="#140D38"/><circle cx="2" cy="1" r="1.1" fill="#140D38"/></g>
<g transform="translate(64 120)"><circle cx="0" cy="0" r="34" fill="url(#bBook)"/>
<path d="M-26 6 Q-13 0 0 6 V-14 Q-13 -20 -26 -14Z" fill="#FBF1D9"/><path d="M26 6 Q13 0 0 6 V-14 Q13 -20 26 -14Z" fill="#EFE0BC"/><path d="M0 -14 V6" stroke="#B88A2E" stroke-width="1.4"/>
<path d="M-21 -9 H-6 M-21 -4 H-8 M6 -9 H21 M8 -4 H20" stroke="#8A6A3A" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>
${STAR(-14, -30, .45, "#FFFFFF")}${STAR(6, -38, .6)}${STAR(20, -26, .4, "#FFD3F0")}</g>
<g transform="translate(22 62)"><rect width="62" height="24" rx="12" fill="#F7D774"/><text x="31" y="16.5" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="12" fill="#2A1B0C">Hello!</text></g>
<g transform="translate(296 108)"><rect width="56" height="22" rx="11" fill="#B79CFF"/><text x="28" y="15.5" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="11" fill="#1B1240">Salom!</text></g>
</svg>`;

/* week 1: spellbook that says Hello */
ILL.w1 = `<svg class="ill-sm" viewBox="0 0 120 90" aria-hidden="true">${SKY("s1", 120, 90)}
${DOTS([[14,14,1],[104,18,1.2],[96,70,.9],[20,74,1]])}
<g transform="translate(60 54)"><path d="M-34 14 Q-17 6 0 14 V-16 Q-17 -24 -34 -16Z" fill="#FBF1D9"/><path d="M34 14 Q17 6 0 14 V-16 Q17 -24 34 -16Z" fill="#EFE0BC"/><path d="M0 -16 V14" stroke="#B88A2E" stroke-width="1.5"/>
<text x="-17" y="-1" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="9" fill="#4B2E86">Hello</text><path d="M8 -8 H26 M8 -2 H22 M8 4 H25" stroke="#8A6A3A" stroke-width="1.4" stroke-linecap="round" opacity=".6"/></g>
${STAR(36, 22, .55)}${STAR(84, 26, .7, "#FFFFFF")}${STAR(62, 14, .4)}</svg>`;

/* week 2: magic wand */
ILL.w2 = `<svg class="ill-sm" viewBox="0 0 120 90" aria-hidden="true">${SKY("s2", 120, 90)}
${DOTS([[18,20,1],[100,14,1],[106,62,1.1],[14,66,.9]])}
<rect x="54" y="18" width="7" height="66" rx="3.5" transform="rotate(40 57 51)" fill="#5A3A22"/><rect x="54" y="62" width="7" height="22" rx="3.5" transform="rotate(40 57 51)" fill="#2E1D10"/>
<circle cx="80" cy="26" r="14" fill="#FFE7A3" opacity=".35"/>${STAR(80, 26, 1.1)}${STAR(98, 42, .5, "#FFFFFF")}${STAR(66, 12, .45, "#FFD3F0")}${STAR(96, 14, .35)}</svg>`;

/* week 3: potion bottle */
ILL.w3 = `<svg class="ill-sm" viewBox="0 0 120 90" aria-hidden="true">${SKY("s3", 120, 90)}
${DOTS([[16,16,1],[104,20,1.1],[100,72,.9],[18,70,1]])}
<rect x="53" y="16" width="14" height="8" rx="2" fill="#8A5A2B"/><path d="M55 24 h10 v12 q18 8 18 26 q0 18 -23 18 q-23 0 -23 -18 q0 -18 18 -26z" fill="#E9E3FF" opacity=".9"/>
<path d="M39 62 q0 -6 4 -10 q17 6 34 0 q4 4 4 10 q0 14 -21 14 q-21 0 -21 -14z" fill="#3FD0B5"/><circle cx="52" cy="62" r="3" fill="#BFFFF1"/><circle cx="64" cy="68" r="2" fill="#BFFFF1"/><circle cx="58" cy="54" r="1.6" fill="#BFFFF1"/>
${STAR(86, 30, .55)}${STAR(30, 34, .45, "#FFFFFF")}</svg>`;

/* week 4: crystal ball */
ILL.w4 = `<svg class="ill-sm" viewBox="0 0 120 90" aria-hidden="true">${SKY("s4", 120, 90)}
<defs><radialGradient id="orb" cx=".4" cy=".35"><stop offset="0" stop-color="#F3E8FF"/><stop offset=".5" stop-color="#B79CFF"/><stop offset="1" stop-color="#6B47D6"/></radialGradient></defs>
${DOTS([[14,16,1],[104,16,1.2],[16,68,.9]])}
<circle cx="60" cy="42" r="24" fill="url(#orb)"/><path d="M50 30 q4 -6 12 -6" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" fill="none" opacity=".8"/>${STAR(64, 46, .5, "#FFFFFF")}
<path d="M40 64 h40 l6 12 h-52z" fill="#C9962E"/><rect x="34" y="74" width="52" height="6" rx="3" fill="#8A5A1C"/>
${STAR(96, 40, .5)}${STAR(24, 36, .4)}</svg>`;

/* later weeks: stack of spellbooks with level */
ILL.books = lvl => `<svg class="ill-sm" viewBox="0 0 120 90" aria-hidden="true">${SKY("sb" + lvl, 120, 90)}
${DOTS([[14,14,1],[106,14,1],[104,70,.9]])}
<rect x="26" y="62" width="68" height="13" rx="3" fill="#6B47D6"/><rect x="32" y="49" width="58" height="13" rx="3" fill="#B8324A"/><rect x="28" y="36" width="62" height="13" rx="3" fill="#2F8F7A"/>
<rect x="30" y="66" width="4" height="5" fill="#F7D774"/><rect x="36" y="53" width="4" height="5" fill="#F7D774"/><rect x="32" y="40" width="4" height="5" fill="#F7D774"/>
<rect x="42" y="67" width="40" height="3" rx="1.5" fill="#F7D774" opacity=".8"/><rect x="46" y="54" width="34" height="3" rx="1.5" fill="#F7D774" opacity=".8"/><rect x="42" y="41" width="38" height="3" rx="1.5" fill="#F7D774" opacity=".8"/>
<text x="60" y="27" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="15" fill="#F7D774">${lvl}</text>${STAR(36, 20, .4, "#FFFFFF")}${STAR(86, 22, .45)}</svg>`;

/* weekend trial: hourglass + scroll */
ILL.weekend = `<svg class="ill-sm" viewBox="0 0 120 90" aria-hidden="true">${SKY("sw", 120, 90)}
${DOTS([[14,16,1],[106,18,1],[100,74,1]])}
<rect x="36" y="12" width="36" height="6" rx="3" fill="#C9962E"/><rect x="36" y="72" width="36" height="6" rx="3" fill="#C9962E"/>
<path d="M40 18 h28 q0 18 -12 27 q12 9 12 27 h-28 q0 -18 12 -27 q-12 -9 -12 -27z" fill="#EDE4FF" opacity=".85"/>
<path d="M45 22 h18 q-2 10 -9 16 q-7 -6 -9 -16z" fill="#F7D774"/><path d="M44 70 q2 -10 10 -12 q8 2 10 12z" fill="#F7D774"/><rect x="53" y="42" width="2" height="16" fill="#F7D774"/>
<g transform="translate(78 44)"><rect width="28" height="30" rx="3" fill="#F6EBD3"/><rect x="-3" y="-3" width="34" height="7" rx="3.5" fill="#E3CFA2"/><rect x="-3" y="27" width="34" height="7" rx="3.5" fill="#E3CFA2"/><path d="M6 10 l5 5 11 -11" stroke="#2F8F7A" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
${STAR(90, 28, .5)}</svg>`;

/* owl post: owl carrying a sealed letter */
ILL.mail = `<svg class="ill-sm" viewBox="0 0 120 90" aria-hidden="true">${SKY("sm", 120, 90)}
${DOTS([[14,14,1],[106,12,1.1],[104,48,.9],[12,52,1]])}<circle cx="96" cy="22" r="8" fill="#FFF3C4"/>
<g transform="translate(56 38)"><path d="M0 0 Q-20 -18 -38 -8 Q-22 -4 -12 8Z M0 0 Q20 -18 38 -8 Q22 -4 12 8Z" fill="#CDB68A"/>
<ellipse cx="0" cy="6" rx="13" ry="15" fill="#A8885A"/><ellipse cx="0" cy="10" rx="8" ry="9" fill="#E9DCC0"/>
<circle cx="-5" cy="0" r="5" fill="#FFF6D8"/><circle cx="5" cy="0" r="5" fill="#FFF6D8"/><circle cx="-5" cy="0" r="2.4" fill="#1B1240"/><circle cx="5" cy="0" r="2.4" fill="#1B1240"/><path d="M-2 5 L0 9 L2 5Z" fill="#E0A23A"/>
<path d="M-9 -9 L-6 -3 M9 -9 L6 -3" stroke="#7A5A30" stroke-width="2.4" stroke-linecap="round"/></g>
<g transform="translate(40 60)"><rect width="32" height="22" rx="2" fill="#F6EBD3"/><path d="M0 0 L16 12 L32 0" stroke="#C9B48A" stroke-width="1.6" fill="none"/><circle cx="16" cy="13" r="5" fill="#B8324A"/><path d="M14 13 h4" stroke="#F6C0C8" stroke-width="1.2"/></g>
</svg>`;

/* celebration: wizard hat with stars */
ILL.cheer = `<svg class="ill-sm" viewBox="0 0 120 90" aria-hidden="true">${SKY("sc", 120, 90)}
${DOTS([[14,16,1],[106,16,1],[16,72,1],[104,74,1]])}
<path d="M60 10 L84 66 H36Z" fill="#6B47D6"/><path d="M60 10 Q70 24 88 22 Q72 30 70 34Z" fill="#5636B8"/><ellipse cx="60" cy="68" rx="38" ry="8" fill="#4B2E9E"/>
<rect x="38" y="56" width="44" height="7" fill="#F7D774"/>${STAR(58, 38, .55, "#F7D774")}${STAR(68, 50, .35, "#FFFFFF")}
${STAR(22, 34, .6)}${STAR(98, 36, .6, "#FFD3F0")}${STAR(90, 12, .4, "#FFFFFF")}${STAR(28, 12, .35)}</svg>`;


/* ===== Guardians of the weekend trials (original, mythology-inspired) ===== */
/* three-headed guard dog (from Greek myth) */
ILL.dog = `<svg class="ill-sm" viewBox="0 0 120 90" aria-hidden="true">${SKY("gd", 120, 90)}${DOTS([[12,12,1],[108,14,1],[60,8,.9]])}
<rect x="0" y="76" width="120" height="14" fill="#1A1040"/>
<ellipse cx="60" cy="64" rx="30" ry="14" fill="#5A3E2B"/><rect x="36" y="66" width="7" height="14" rx="3" fill="#4A3222"/><rect x="77" y="66" width="7" height="14" rx="3" fill="#4A3222"/>
<g fill="#6B4A33"><circle cx="34" cy="44" r="13"/><circle cx="60" cy="36" r="14"/><circle cx="86" cy="44" r="13"/></g>
<g fill="#4A3222"><path d="M24 36 l-4 -12 10 8z"/><path d="M42 34 l2 -12 -10 6z"/><path d="M50 26 l-2 -13 9 8z"/><path d="M70 26 l2 -13 -9 8z"/><path d="M78 34 l-2 -12 10 6z"/><path d="M96 36 l4 -12 -10 8z"/></g>
<g fill="#FFD66B"><circle cx="30" cy="42" r="2"/><circle cx="38" cy="42" r="2"/><circle cx="56" cy="33" r="2.2"/><circle cx="64" cy="33" r="2.2"/><circle cx="82" cy="42" r="2"/><circle cx="90" cy="42" r="2"/></g>
<g fill="#2A1B12"><ellipse cx="34" cy="50" rx="4" ry="3"/><ellipse cx="60" cy="42" rx="4.5" ry="3.2"/><ellipse cx="86" cy="50" rx="4" ry="3"/></g>
<path d="M58 46 q2 3 4 0 M32 54 q2 3 4 0 M84 54 q2 3 4 0" stroke="#F6EBD3" stroke-width="1.4" fill="none"/></svg>`;

/* giant serpent */
ILL.serpent = `<svg class="ill-sm" viewBox="0 0 120 90" aria-hidden="true">${SKY("gs", 120, 90)}${DOTS([[14,14,1],[106,12,1]])}
<path d="M10 78 Q30 58 50 72 T90 66 Q104 60 98 44 Q92 30 76 34" stroke="#2F8F5A" stroke-width="13" fill="none" stroke-linecap="round"/>
<path d="M10 78 Q30 58 50 72 T90 66 Q104 60 98 44 Q92 30 76 34" stroke="#7FD18F" stroke-width="3" stroke-dasharray="3 7" fill="none" stroke-linecap="round"/>
<ellipse cx="68" cy="34" rx="15" ry="10" fill="#2F8F5A"/><circle cx="64" cy="30" r="3.2" fill="#FFE04A"/><rect x="63.4" y="27.6" width="1.4" height="4.8" fill="#1B1240"/>
<path d="M53 36 l-8 2 4 2 -4 2 8 -1" stroke="#E04A5C" stroke-width="1.6" fill="none" stroke-linecap="round"/>${STAR(100, 16, .45)}</svg>`;

/* living chess board */
ILL.chess = `<svg class="ill-sm" viewBox="0 0 120 90" aria-hidden="true">${SKY("gc", 120, 90)}${DOTS([[12,12,1],[108,12,1]])}
<g transform="translate(60 62) scale(1 .5) rotate(45)">${[0,1,2,3].map(r=>[0,1,2,3].map(c=>`<rect x="${-32+c*16}" y="${-32+r*16}" width="16" height="16" fill="${(r+c)%2?"#3A2878":"#F6EBD3"}"/>`).join("")).join("")}</g>
<g transform="translate(42 30)"><circle cx="0" cy="0" r="5" fill="#F6EBD3"/><path d="M-6 26 L-4 6 h8 L6 26z" fill="#F6EBD3"/><rect x="-8" y="24" width="16" height="5" rx="2" fill="#E3CFA2"/><path d="M-3 -9 h6 M0 -12 v6" stroke="#F7D774" stroke-width="2"/></g>
<g transform="translate(78 34)"><path d="M-6 -10 q12 -4 10 10 l2 14 h-12 l2 -10 q-6 -2 -2 -14z" fill="#2A1C5E" stroke="#B79CFF" stroke-width="1.4"/><rect x="-8" y="13" width="16" height="5" rx="2" fill="#2A1C5E" stroke="#B79CFF" stroke-width="1.2"/><circle cx="-1" cy="-4" r="1.4" fill="#FFE04A"/></g>
${STAR(60, 14, .45)}</svg>`;

/* dark island fortress */
ILL.fortress = `<svg class="ill-sm" viewBox="0 0 120 90" aria-hidden="true"><defs><linearGradient id="gf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#101225"/><stop offset="1" stop-color="#2B2F4E"/></linearGradient></defs><rect width="120" height="90" rx="14" fill="url(#gf)"/>
<path d="M18 30 q10 -10 24 -4 q8 -8 18 -2 q-6 6 -18 6 q-14 4 -24 0z" fill="#3A3F63" opacity=".8"/><path d="M70 22 q12 -8 26 -2 q-8 6 -26 2z" fill="#3A3F63" opacity=".7"/>
<path d="M94 10 l-6 12 h5 l-4 10 10 -14 h-5 l4 -8z" fill="#BFD4FF"/>
<path d="M30 70 L46 30 h28 L90 70z" fill="#0A0B18"/><path d="M52 30 V18 h16 V30" fill="#0A0B18"/><rect x="58" y="42" width="4" height="6" fill="#7BE0A8" opacity=".7"/><rect x="50" y="54" width="4" height="6" fill="#7BE0A8" opacity=".5"/><rect x="66" y="56" width="4" height="6" fill="#7BE0A8" opacity=".5"/>
<path d="M0 72 Q20 66 40 72 T80 72 T120 72 V90 H0Z" fill="#1B2A44"/><path d="M8 80 q8 -3 16 0 M50 82 q8 -3 16 0 M92 80 q8 -3 16 0" stroke="#5C7BA8" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`;

/* talking wizard hat */
ILL.hat = `<svg class="ill-sm" viewBox="0 0 120 90" aria-hidden="true">${SKY("gh", 120, 90)}${DOTS([[12,12,1],[108,16,1],[100,72,.9]])}
<path d="M40 64 Q46 40 54 30 Q58 16 70 8 Q66 18 68 28 Q76 42 80 64z" fill="#5B3FA8"/><path d="M70 8 Q86 10 92 20 Q82 16 74 18z" fill="#5B3FA8"/><circle cx="92" cy="21" r="3" fill="#F7D774"/>
<path d="M54 30 Q58 16 70 8 Q66 18 68 28 Q61 26 54 30z" fill="#4A2F92"/>
<ellipse cx="60" cy="67" rx="38" ry="8" fill="#3E2780"/><path d="M40 58 Q60 64 80 58 L81 64 Q60 70 39 64z" fill="#F7D774"/>
<path d="M50 46 q4 -3 8 0 M62 46 q4 -3 8 0" stroke="#1B1240" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M53 52 q7 5 14 0" stroke="#1B1240" stroke-width="2.2" fill="none" stroke-linecap="round"/>
${STAR(62, 36, .35)}${STAR(48, 54, .25, "#FFFFFF")}${STAR(98, 38, .5)}${STAR(22, 40, .45, "#FFFFFF")}</svg>`;

ILL.broom = `<svg class="ill-sm" viewBox="0 0 120 90" aria-hidden="true">${SKY("gb", 120, 90)}${DOTS([[12,14,1],[108,12,1],[20,70,.9]])}<circle cx="94" cy="22" r="9" fill="#FFF3C4"/>
<g transform="rotate(-14 60 50)"><rect x="18" y="47" width="62" height="5" rx="2.5" fill="#8A5A2B"/><path d="M78 44 L104 36 L108 50 L104 64 L78 56z" fill="#E3B95C"/><path d="M80 47 L104 42 M80 50 L106 50 M80 53 L104 58" stroke="#B88A2E" stroke-width="1.4"/><rect x="76" y="44" width="5" height="12" rx="1.5" fill="#B8324A"/></g>
<path d="M10 64 q10 -4 18 2 M6 54 q8 -2 14 2" stroke="#C7B5FF" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>${STAR(30, 30, .5)}${STAR(70, 18, .4, "#FFFFFF")}</svg>`;

/* magic sword (reward) */
ILL.sword = `<svg class="ill-sm" viewBox="0 0 120 90" aria-hidden="true">${SKY("gw", 120, 90)}${DOTS([[12,14,1],[108,12,1],[104,74,1]])}
<circle cx="60" cy="40" r="26" fill="#FFE7A3" opacity=".22"/>
<g transform="rotate(35 60 46)"><path d="M57 10 L60 4 L63 10 V58 H57z" fill="#E6ECF5"/><path d="M60 6 V58" stroke="#AFC0D8" stroke-width="1.2"/><rect x="44" y="58" width="32" height="6" rx="3" fill="#F7D774"/><rect x="57" y="64" width="6" height="14" rx="2" fill="#7A3A2B"/><circle cx="60" cy="81" r="4.5" fill="#F7D774"/><circle cx="60" cy="61" r="2.4" fill="#B8324A"/></g>
${STAR(30, 22, .6)}${STAR(92, 30, .5, "#FFFFFF")}${STAR(88, 64, .4)}</svg>`;

/* guardian for each week's trial */
const GUARDS = [
  {name: "Uch boshli qo'riqchi it", ill: () => ILL.dog},
  {name: "Ulkan zumrad ilon", ill: () => ILL.serpent},
  {name: "Tirik shaxmat taxtasi", ill: () => ILL.chess},
  {name: "Qorong'u orol qal'asi", ill: () => ILL.fortress}
];
const guard = n => GUARDS[(n - 1) % GUARDS.length];
const weekIll = n => n === 1 ? ILL.w1 : n === 2 ? ILL.w2 : n === 3 ? ILL.w3 : n === 4 ? ILL.w4 : ILL.books(n <= 12 ? "A1" : n <= 24 ? "A2" : "B1");

/* ===== Max's painted pictures (replace the drawn ones above) ===== */
const PIC = (f, alt, w, h) => `<img class="ill-sm pic" src="img/${f}.webp" alt="${alt}" width="${w}" height="${h}" loading="lazy" decoding="async">`;
ILL.registan = `<img class="ill pic-hero" src="img/qala.webp" alt="Oy nuri ostidagi sehrli akademiya qal'asi va sehrli tayoqcha tutgan Jasmina" width="1200" height="675" decoding="async" fetchpriority="high">`;
ILL.hat = PIC("qalpoq", "Gapiruvchi sehrli qalpoq", 480, 480);
ILL.books = () => PIC("kitob", "Sehrli ingliz tili kitobi", 640, 360);
ILL.dog = PIC("it", "Uch boshli qo'riqchi it", 480, 480);
ILL.serpent = PIC("ilon", "Ulkan zumrad ilon", 480, 480);
ILL.chess = PIC("shaxmat", "Tirik shaxmat taxtasi", 640, 360);
ILL.fortress = PIC("qorongu-qala", "Qorong'u orol qal'asi", 480, 480);
ILL.broom = PIC("supurgi", "Supurgida uchayotgan qiz", 640, 360);
ILL.mail = PIC("boyqush", "Maktub olib kelayotgan boyqush", 480, 480);
ILL.sword = PIC("qilich", "Sehrli qilich", 480, 480);
