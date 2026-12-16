"use strict";
/* ============ Elenco a nanquim — biblioteca de desenhos dos livros pop-up ============
   Tudo desenhado com código (SVG): pessoas parametrizadas, bichos, cenários e objetos, na paleta travada
   da skill desenho-animado-nanquim. Usado pelo livro 4 (Príncipe Caspian) e pelo livro 3 refeito
   (O Cavalo e seu Menino). Exporta window.Nanquim. */
(function(){
const PP = window.NarniaPopup; if (!PP) return;
const P = Object.assign({}, PP.P, {pele2: "#c98b5e", juba: "#e0962f", escuro: "#2a4a33", noite: "#233a55", areia: "#e8cf98"});
const T = P.tinta;
const K = (w = 5) => `stroke="${T}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const svg = (vb, dentro) => `<svg class="ink" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg">${dentro}</svg>`;
let sem = 7; const rnd = () => (sem = (sem*16807) % 2147483647) / 2147483647;
const semente = s => { sem = s*7919 + 104729; rnd(); rnd() };
function blob(cx, cy, rx, ry, n = 14, jag = .25, s = 1){
  semente(s); let d = "";
  for (let i = 0; i < n; i++){ const a = i/n*Math.PI*2, r = (i % 2 ? 1 - jag*(.5 + rnd()*.5) : 1 + rnd()*.08);
    d += (i ? "L" : "M") + (cx + Math.cos(a)*rx*r).toFixed(1) + " " + (cy + Math.sin(a)*ry*r).toFixed(1) + " " }
  return d + "Z";
}
const estrelinha = (x, y, r, cor = P.amarelo) => `<path d="M${x} ${y - r} L${x + r*.3} ${y - r*.3} L${x + r} ${y} L${x + r*.3} ${y + r*.3} L${x} ${y + r} L${x - r*.3} ${y + r*.3} L${x - r} ${y} L${x - r*.3} ${y - r*.3}Z" fill="${cor}"/>`;

/* =================== PESSOAS =================== */
/* viewBox fixo para todas: largura 180, altura = 370 (+40 se adulto). Proporção usada para encaixes. */
function pessoa(o = {}){
  const A = o.adulto ? 40 : 0, pele = o.pele || P.pele, roupa = o.roupa || P.pedra, gordo = o.gordo ? 14 : 0;
  const cc = o.corCabelo || T, meia = o.descalco ? pele : (o.meia || P.marrom), rosto = o.rosto || "serio", pose = o.pose || "normal";
  const yb = 240 + A;                                           /* barra da roupa */
  let g = "";
  if (o.manto) g += `<path d="M42 118 L98 118 L${126 + gordo} ${yb + 50} L${14 - gordo} ${yb + 50}Z" fill="${o.manto}" ${K()}/>`;
  const atras = {longo: `<path d="M42 48 L34 156 L58 146 L60 96Z M98 48 L106 156 L82 146 L80 96Z" fill="${cc}" ${K(4)}/>`,
                 bob: `<path d="M40 48 L38 100 L58 98 L54 58Z M100 48 L102 100 L82 98 L86 58Z" fill="${cc}" ${K(4)}/>`}[o.cabelo] || "";
  g += atras;
  /* pernas e pés */
  g += `<path d="M54 ${yb - 4} L54 ${302 + A} L67 ${302 + A} L67 ${yb - 4}Z M74 ${yb - 4} L74 ${302 + A} L87 ${302 + A} L87 ${yb - 4}Z" fill="${meia}" ${K()}/>`;
  g += o.descalco ? `<path d="M50 ${300 + A} L68 ${300 + A} L70 ${312 + A} L48 ${312 + A}Z M73 ${300 + A} L91 ${300 + A} L94 ${312 + A} L72 ${312 + A}Z" fill="${pele}" ${K(4)}/>`
    : `<path d="M48 ${298 + A} L68 ${298 + A} L71 ${313 + A} L45 ${313 + A}Z M72 ${298 + A} L92 ${298 + A} L96 ${313 + A} L70 ${313 + A}Z" fill="${o.bota || T}" ${K(4)}/>`;
  /* corpo */
  g += o.saia ? `<path d="M46 118 L94 118 L${116 + gordo} ${yb + 6} L${24 - gordo} ${yb + 6}Z" fill="${roupa}" ${K()}/>`
    : `<path d="M44 118 L96 118 L${108 + gordo} ${yb} L${32 - gordo} ${yb}Z" fill="${roupa}" ${K()}/>`;
  if (o.trapos) g += `<path d="M${32 - gordo} ${yb} L40 ${yb + 12} L50 ${yb} L60 ${yb + 14} L72 ${yb} L84 ${yb + 12} L96 ${yb} L${108 + gordo} ${yb + 10}" fill="${roupa}" ${K(4)}/><path d="M50 160 L60 170 M84 190 L92 182" stroke="${T}" stroke-width="3"/>`;
  if (o.armadura) g += `<path d="M46 120 L94 120 L98 196 L42 196Z" fill="${P.pedra}" ${K(5)}/><path d="M70 124 L70 192 M50 150 L90 150" stroke="${T}" stroke-width="3" opacity=".5"/>`;
  if (o.faixa) g += `<path d="M44 124 L96 200 L88 208 L38 134Z" fill="${o.faixa}" ${K(3.5)}/>`;
  g += `<path d="M${36 - gordo} ${yb - 46} L${104 + gordo} ${yb - 46}" stroke="${T}" stroke-width="8"/><rect x="64" y="${yb - 52}" width="12" height="12" fill="${P.amarelo}" ${K(3)}/>`;
  if (!o.armadura) g += `<path d="M58 118 L70 142 L82 118Z" fill="${P.papel}" ${K(4)}/>` + (o.gravata ? `<path d="M67 126 L73 126 L76 168 L70 176 L64 168Z" fill="${o.gravata}" ${K(3.5)}/>` : "");
  if (o.espadaCinta) g += `<path d="M100 ${yb - 46} L122 ${yb + 30}" stroke="${P.pedra}" stroke-width="7" stroke-linecap="round"/><path d="M100 ${yb - 46} L122 ${yb + 30}" fill="none" ${K(2.5)}/><path d="M92 ${yb - 52} L110 ${yb - 40}" ${K(6)}/>`;
  /* braços */
  const mao = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="${pele}" ${K(4)}/>`;
  const bE = `M44 122 L30 128 L20 214 L34 216 L46 150Z`, bD = `M96 122 L110 128 L120 214 L106 216 L94 150Z`;
  const espada = (x, y) => `<path d="M${x} ${y} L${x + 16} ${y - 100}" stroke="${P.pedra}" stroke-width="9" stroke-linecap="round"/><path d="M${x} ${y} L${x + 16} ${y - 100}" fill="none" ${K(3)}/><path d="M${x - 14} ${y - 6} L${x + 16} ${y + 2}" ${K(7)}/>`;
  if (pose === "maos") g += `<path d="M44 122 L4 150 L8 166 L46 148Z M96 122 L136 150 L132 166 L94 148Z" fill="${roupa}" ${K()}/>${mao(2, 158)}${mao(138, 158)}`;
  else if (pose === "aceno") g += `<path d="${bE}" fill="${roupa}" ${K()}/><path d="M96 122 L124 40 L138 46 L106 142Z" fill="${roupa}" ${K()}/>${mao(27, 220)}${mao(132, 36)}`;
  else if (pose === "espada") g += `<path d="${bE}" fill="${roupa}" ${K()}/><path d="M96 122 L124 50 L138 56 L106 142Z" fill="${roupa}" ${K()}/>${espada(130, 52)}${mao(27, 220)}${mao(131, 50)}`;
  else if (pose === "espadaFrente") g += `<path d="${bE}" fill="${roupa}" ${K()}/><path d="M96 122 L140 150 L134 164 L94 148Z" fill="${roupa}" ${K()}/><path d="M140 156 L210 120" stroke="${P.pedra}" stroke-width="9" stroke-linecap="round"/><path d="M140 156 L210 120" fill="none" ${K(3)}/><path d="M134 140 L146 168" ${K(7)}/>${mao(27, 220)}${mao(140, 156)}`;
  else if (pose === "arco") g += `<path d="M10 70 Q-36 156 10 242" fill="none" stroke="${P.marrom}" stroke-width="9" stroke-linecap="round"/><path d="M10 70 Q-36 156 10 242" fill="none" ${K(2.5)}/><path d="M10 70 L10 242" stroke="${T}" stroke-width="2"/>
     <path d="M44 122 L-6 150 L-2 164 L46 146Z" fill="${roupa}" ${K()}/><path d="${bD}" fill="${roupa}" ${K()}/>${mao(-8, 157)}${mao(113, 220)}`;
  else if (pose === "trompa") g += `<path d="${bE}" fill="${roupa}" ${K()}/><path d="M96 122 L110 128 L96 88 L84 92Z" fill="${roupa}" ${K()}/><path d="M84 92 Q118 60 150 70 L156 50 L164 92 L150 84 Q120 80 92 100Z" fill="${P.amarelo}" ${K(4)}/>${mao(27, 220)}${mao(90, 92)}`;
  else if (pose === "cruzados") g += `<path d="M44 122 L30 128 L40 186 L104 176 L96 164 L52 168 L46 150Z M96 122 L110 128 L104 176" fill="${roupa}" ${K()}/>${mao(102, 176)}`;
  else if (pose === "livro") g += `<path d="${bE}" fill="${roupa}" ${K()}/><path d="M96 122 L110 128 L98 176 L82 172Z" fill="${roupa}" ${K()}/><path d="M60 160 L100 152 L104 188 L64 196Z" fill="${P.tijolo}" ${K(4)}/>${mao(27, 220)}${mao(96, 178)}`;
  else if (pose === "puxada") g += `<path d="${bE}" fill="${roupa}" ${K()}/><path d="M96 124 L150 104 L156 120 L100 150Z" fill="${roupa}" ${K()}/>${mao(27, 220)}${mao(160, 110)}`;
  else g += `<path d="${bE} ${bD}" fill="${roupa}" ${K()}/>${mao(27, 220)}${mao(113, 220)}`;
  /* cabeça */
  g += `<rect x="63" y="98" width="16" height="24" fill="${pele}" ${K()}/><path d="M46 58 L52 30 L70 20 L90 30 L96 58 L90 86 L76 102 L64 102 L50 86Z" fill="${pele}" ${K()}/>`;
  const olhos = rosto === "feliz" ? `<path d="M56 64 Q62 56 68 64 M76 64 Q82 56 88 64" fill="none" ${K(4)}/>`
    : rosto === "espanto" ? `<circle cx="61" cy="62" r="7" fill="${P.papel}" ${K(3.5)}/><circle cx="83" cy="62" r="7" fill="${P.papel}" ${K(3.5)}/><circle cx="62" cy="63" r="3" fill="${T}"/><circle cx="82" cy="63" r="3" fill="${T}"/>`
    : rosto === "dorme" ? `<path d="M56 63 L68 63 M76 63 L88 63" fill="none" ${K(4)}/>`
    : `<path d="M57 60 L66 58 L66 66 L58 66Z M78 58 L87 60 L86 66 L78 66Z" fill="${T}"/>`;
  const sobr = rosto === "bravo" ? `<path d="M54 50 L68 57 M76 57 L90 50" fill="none" ${K(5)}/>` : rosto === "espanto" ? `<path d="M54 48 L66 44 M78 44 L90 48" fill="none" ${K(4)}/>` : `<path d="M55 53 L67 52 M77 52 L89 53" fill="none" ${K(4)}/>`;
  const boca = rosto === "feliz" ? `<path d="M62 86 Q71 96 81 85" fill="none" ${K(4)}/>` : rosto === "espanto" ? `<ellipse cx="72" cy="90" rx="5" ry="7" fill="${T}"/>`
    : rosto === "bravo" ? `<path d="M62 92 Q71 84 81 92" fill="none" ${K(4)}/>` : `<path d="M64 89 L79 87" fill="none" ${K(4)}/>`;
  g += olhos + sobr + `<path d="M71 64 L65 79 L73 79" fill="none" ${K(3.5)}/>` + (o.barba ? "" : boca) + `<path d="M56 78 L62 80 M82 80 L88 78" stroke="${P.tijolo}" stroke-width="3" stroke-linecap="round"/>`;
  if (o.barba){ const b = o.barba, lg = o.barbaLonga;
    g += lg ? `<path d="M48 78 L60 96 L82 96 L94 78 L98 120 L72 ${o.barbaPes ? 300 : 182} L44 120Z" fill="${b}" ${K(4.5)}/>` : `<path d="M48 80 L62 98 L80 98 L94 80 L94 100 L72 124 L48 100Z" fill="${b}" ${K(4.5)}/>`;
    g += `<path d="M60 92 Q72 86 84 92" fill="none" stroke="${b}" stroke-width="7"/><path d="M62 94 L80 94" ${K(3.5)}/>` }
  const frente = {curto: `M44 60 L46 30 L66 14 L94 22 L100 56 L92 40 L74 34 L56 42Z`,
                  bagunca: `M42 58 L38 32 L50 30 L46 16 L62 22 L68 6 L78 20 L94 10 L92 28 L104 34 L98 58 L90 40 L72 34 L54 42Z`,
                  longo: `M44 62 L46 28 L68 14 L94 24 L98 62 L92 42 L80 34 L70 44 L58 34Z`,
                  bob: `M44 56 L48 26 L70 14 L94 24 L98 56 L86 44 L70 40 L54 44Z`,
                  careca: `M46 50 L44 40 L52 42 M96 50 L98 40 L90 42`}[o.cabelo || "curto"];
  g += o.cabelo === "careca" ? `<path d="${frente}" fill="none" stroke="${cc}" stroke-width="6"/>` : `<path d="${frente}" fill="${cc}" ${K()}/>`;
  /* chapéus */
  const ch = o.chapeu, cor = o.corChapeu || P.amarelo;
  if (ch === "coroa") g += `<path d="M48 32 L46 4 L58 18 L70 0 L82 18 L94 4 L92 32Z" fill="${P.amarelo}" ${K(4.5)}/><circle cx="70" cy="24" r="4" fill="${P.tijolo}" ${K(2.5)}/>`;
  else if (ch === "tiara") g += `<path d="M48 34 L56 20 L70 26 L84 20 L92 34Z" fill="${P.amarelo}" ${K(4)}/><circle cx="70" cy="28" r="3.5" fill="${P.magia}" ${K(2)}/>`;
  else if (ch === "turbante") g += `<path d="M38 50 Q34 4 70 2 Q106 4 102 50 Q70 36 38 50Z" fill="${cor}" ${K(5)}/><path d="M44 40 Q70 24 96 40 M46 26 Q70 12 94 26" fill="none" ${K(3)}/><circle cx="70" cy="34" r="6" fill="${o.joia || P.tijolo}" ${K(3)}/>` + (o.pluma ? `<path d="M70 28 Q60 -20 84 -30 Q74 0 74 28Z" fill="${o.pluma}" ${K(3.5)}/>` : "");
  else if (ch === "capuz") g += `<path d="M40 64 L42 30 L70 -30 L98 30 L100 64 L92 38 L48 38Z" fill="${cor}" ${K(5)}/>`;
  else if (ch === "elmo") g += `<path d="M40 56 L42 26 Q70 -2 98 26 L100 56 L92 56 L90 36 L50 36 L48 56Z" fill="${P.pedra}" ${K(5)}/><path d="M60 12 Q70 -24 82 12" fill="${cor}" ${K(4)}/>`;
  else if (ch === "bone") g += `<path d="M42 38 L48 14 L92 10 L100 34Z" fill="${cor}" ${K()}/><path d="M92 32 L124 36 L100 40Z" fill="${cor}" ${K(4)}/>`;
  else if (ch === "ponta") g += `<path d="M30 40 L110 40 L100 30 L40 30Z" fill="${cor}" ${K(4.5)}/><path d="M40 32 L72 -40 L100 32Z" fill="${cor}" ${K(5)}/>${estrelinha(66, -2, 8)}${estrelinha(84, 16, 6)}`;
  else if (ch === "veu") g += `<path d="M40 60 Q36 14 70 10 Q104 14 100 60 L108 150 L92 140 L92 40 Q70 30 48 40 L48 140 L32 150Z" fill="${cor}" ${K(4.5)}/>`;
  if (o.chifres) g += `<path d="M50 30 Q40 6 52 -4 Q52 14 60 26Z M90 30 Q100 6 88 -4 Q88 14 80 26Z" fill="${P.papel}" ${K(4)}/>`;
  return g;
}
const PESSOA_VB = (o = {}) => `-40 -44 230 ${(o.adulto ? 410 : 370) + 10}`;
const ALT_PESSOA = o => ((o && o.adulto ? 410 : 370) + 10)/230;     /* altura/largura */
const gente = o => svg(PESSOA_VB(o), pessoa(o));

/* anão: baixinho, largo, barba enorme */
function anao(o = {}){
  const b = o.barba || P.tijolo, capuz = o.capuz || P.verde, roupa = o.roupa || P.marrom, pele = P.pele;
  let g = `<path d="M50 160 L50 192 L64 192 L64 160Z M78 160 L78 192 L92 192 L92 160Z" fill="${P.pedra}" ${K()}/>
    <path d="M42 190 L66 190 L68 202 L38 202Z M76 190 L100 190 L104 202 L74 202Z" fill="${T}" ${K(4)}/>
    <path d="M36 78 L106 78 L120 166 L22 166Z" fill="${roupa}" ${K()}/><path d="M26 138 L116 138" stroke="${T}" stroke-width="8"/><rect x="64" y="132" width="14" height="12" fill="${P.amarelo}" ${K(3)}/>`;
  g += o.machado ? `<path d="M118 70 L118 196" stroke="${P.marrom}" stroke-width="8"/><path d="M118 70 L118 196" fill="none" ${K(2.5)}/><path d="M118 80 Q146 70 150 96 Q146 118 118 110Z" fill="${P.pedra}" ${K(4)}/>
    <path d="M38 82 L20 150 L32 156 L48 106Z M104 82 L122 140 L112 146 L96 106Z" fill="${roupa}" ${K()}/><circle cx="25" cy="156" r="9" fill="${pele}" ${K(4)}/><circle cx="118" cy="144" r="9" fill="${pele}" ${K(4)}/>`
    : `<path d="M38 82 L20 150 L32 156 L48 106Z M104 82 L122 150 L110 156 L94 106Z" fill="${roupa}" ${K()}/><circle cx="25" cy="156" r="9" fill="${pele}" ${K(4)}/><circle cx="117" cy="156" r="9" fill="${pele}" ${K(4)}/>`;
  g += `<path d="M46 40 L52 16 L90 16 L96 40 L92 62 L50 62Z" fill="${pele}" ${K()}/>
    <path d="M44 48 L58 60 L84 60 L98 48 L104 96 L71 ${o.barbaLonga ? 150 : 124} L38 96Z" fill="${b}" ${K(4.5)}/>
    <path d="M60 56 Q71 50 82 56" fill="none" stroke="${b}" stroke-width="8"/><ellipse cx="71" cy="48" rx="8" ry="7" fill="#e8a888" ${K(3.5)}/>
    <path d="M56 36 L65 35 L65 41 L57 41Z M77 35 L86 36 L85 41 L77 41Z" fill="${T}"/><path d="M54 30 L66 28 M76 28 L88 30" ${K(4)}/>
    <path d="M42 28 L46 8 L71 -34 L96 8 L100 28 L90 18 L52 18Z" fill="${capuz}" ${K(5)}/>`;
  return svg("0 -40 160 246", g);
}

/* =================== BICHOS =================== */
/* leão de lado (olhando para a direita) */
function leao(o = {}){
  const c = o.cor || P.amarelo, j = o.juba || P.juba, ruge = o.ruge;
  let g = `<path d="M44 92 Q14 84 10 40" fill="none" ${K(6)}/><path d="${blob(10, 34, 12, 14, 10, .35, 3)}" fill="${j}" ${K(4)}/>
    <path d="M62 120 L60 188 L80 188 L84 124Z M92 124 L94 186 L112 186 L110 124Z" fill="${c}" ${K(5)}/>
    <path d="M48 86 Q60 64 120 66 Q180 62 204 82 L208 126 Q150 142 66 134 Q42 120 48 86Z" fill="${c}" ${K(6)}/>
    <path d="M160 124 L158 188 L178 188 L180 124Z M186 120 L190 186 L208 186 L204 118Z" fill="${c}" ${K(5)}/>
    <path d="M56 190 L84 190 M90 188 L116 188 M154 190 L182 190 M186 188 L212 188" ${K(7)}/>
    <path d="${blob(206, 70, 58, 62, 22, .3, o.s || 5)}" fill="${j}" ${K(6)}/>
    <path d="M190 44 L184 28 L200 36Z" fill="${c}" ${K(4)}/>
    <path d="M182 50 L226 44 L246 70 L244 92 L220 108 L190 100 L178 76Z" fill="${c}" ${K(5.5)}/>
    <path d="M216 62 L228 60 L228 68 L218 68Z" fill="${T}"/><path d="M212 54 L230 52" ${K(4)}/>
    <path d="M238 72 L248 78 L238 84Z" fill="${T}" ${K(3)}/>`;
  g += ruge ? `<path d="M222 88 L248 86 L240 110 L220 104Z" fill="${T}"/><path d="M226 88 L230 96 L234 88 M228 104 L232 98 L236 104" fill="${P.papel}" ${K(1.5)}/>` : `<path d="M226 92 Q236 98 244 92" fill="none" ${K(3.5)}/>`;
  if (o.brilho) g = `<circle cx="150" cy="100" r="130" fill="${P.amarelo}" opacity=".25"/>` + g;
  return svg("-10 -10 280 210", g);
}
/* cavalo de lado */
function cavalo(o = {}){
  const c = o.cor || P.marrom, cr = o.crina || T;
  let g = `<path d="M62 78 Q26 92 30 160 Q46 126 66 100Z" fill="${cr}" ${K(5)}/>
    <path d="M72 116 L66 202 L80 202 L88 120Z M100 122 L102 200 L116 200 L114 122Z M162 120 L160 202 L174 202 L178 118Z M184 114 L192 200 L206 200 L198 110Z" fill="${c}" ${K(5)}/>
    <path d="M62 202 L84 202 M98 200 L118 200 M156 202 L178 202 M188 200 L210 200" ${K(8)}/>
    <path d="M56 80 Q120 58 196 74 L206 118 Q140 138 64 128 Q44 108 56 80Z" fill="${c}" ${K(6)}/>
    <path d="M186 82 L198 32 L216 12 L256 40 L252 60 L222 48 L212 100Z" fill="${c}" ${K(6)}/>
    <path d="M198 30 L186 60 L180 96 L194 88 L204 50Z" fill="${cr}" ${K(4)}/><path d="M208 16 L206 0 L218 12Z" fill="${c}" ${K(4)}/>
    <path d="M226 30 L236 28 L236 36 L228 36Z" fill="${T}"/><circle cx="248" cy="48" r="3" fill="${T}"/>`;
  if (o.sela) g += `<path d="M100 72 Q130 62 160 72 L156 96 Q130 102 104 96Z" fill="${o.sela}" ${K(4.5)}/>`;
  if (o.fala) g += `<path d="M240 56 Q246 62 252 58" fill="none" ${K(3)}/>`;
  if (o.orelhas) g = g.replace(`<path d="M208 16 L206 0 L218 12Z" fill="${c}" ${K(4)}/>`, `<path d="M204 18 L196 -40 L216 10Z M214 14 L222 -38 L226 16Z" fill="${c}" ${K(4)}/>`);
  return svg("0 -44 270 254", g);
}
const burro = (o = {}) => cavalo(Object.assign({cor: P.pedra, crina: T, orelhas: true}, o));
/* centauro: corpo de cavalo + tronco de gente */
function centauro(o = {}){
  const c = o.cor || P.marrom, pele = o.pele || P.pele;
  let g = `<path d="M62 120 Q26 134 30 196 Q46 166 66 140Z" fill="${T}" ${K(5)}/>
    <path d="M72 156 L66 242 L80 242 L88 160Z M100 162 L102 240 L116 240 L114 162Z M162 160 L160 242 L174 242 L178 158Z M184 154 L192 240 L206 240 L198 150Z" fill="${c}" ${K(5)}/>
    <path d="M62 242 L84 242 M98 240 L118 240 M156 242 L178 242 M188 240 L210 240" ${K(8)}/>
    <path d="M56 120 Q120 98 196 114 L206 158 Q140 178 64 168 Q44 148 56 120Z" fill="${c}" ${K(6)}/>
    <path d="M170 120 L176 50 L222 50 L216 124Z" fill="${pele}" ${K(5)}/>
    <path d="M176 56 L150 96 L162 104 L184 74Z M220 54 L244 20 L256 28 L226 80Z" fill="${pele}" ${K(5)}/>
    <circle cx="156" cy="102" r="9" fill="${pele}" ${K(4)}/><circle cx="250" cy="22" r="9" fill="${pele}" ${K(4)}/>
    <path d="M250 22 L250 -60" stroke="${P.marrom}" stroke-width="7"/><path d="M250 -60 L242 -40 L258 -40Z" fill="${P.pedra}" ${K(3.5)}/>
    <path d="M184 2 L190 -24 L210 -24 L216 2 L212 26 L188 26Z" fill="${pele}" ${K(5)}/>
    <path d="M184 18 L194 28 L206 28 L216 18 L216 44 L200 70 L184 44Z" fill="${o.barba || P.marrom}" ${K(4)}/>
    <path d="M190 4 L198 4 M204 4 L212 4" ${K(5)}/><path d="M182 -10 Q200 -40 218 -10 L216 -16 Q200 -30 184 -16Z" fill="${o.barba || P.marrom}" ${K(4)}/>`;
  return svg("0 -70 270 320", g);
}
/* fauno: de frente, pernas de bode */
function fauno(o = {}){
  const pelo = o.pelo || P.marrom;
  let g = `<path d="M52 230 L46 300 L62 302 L70 236Z M88 230 L92 302 L106 300 L100 236Z" fill="${pelo}" ${K(5)}/>
    <path d="M44 300 L62 302 L60 314 L40 312Z M90 302 L108 300 L112 312 L92 314Z" fill="${T}"/>
    <path d="M40 200 Q72 186 104 200 L106 246 Q72 258 38 246Z" fill="${pelo}" ${K(5)}/>
    <path d="M46 118 L96 118 L102 204 L40 204Z" fill="${o.roupa || P.pele}" ${K(5)}/>
    <path d="M44 116 L98 116 L96 140 L46 140Z" fill="${o.cachecol || P.tijolo}" ${K(4)}/><path d="M84 136 L92 180 L80 182Z" fill="${o.cachecol || P.tijolo}" ${K(4)}/>
    <path d="M46 122 L30 128 L20 210 L34 212 L46 150Z M96 122 L110 128 L120 210 L106 212 L94 150Z" fill="${P.pele}" ${K(5)}/><circle cx="27" cy="216" r="9" fill="${P.pele}" ${K(4)}/><circle cx="113" cy="216" r="9" fill="${P.pele}" ${K(4)}/>`;
  g += `<rect x="63" y="98" width="16" height="22" fill="${P.pele}" ${K()}/><path d="M46 58 L52 30 L70 20 L90 30 L96 58 L90 86 L76 102 L64 102 L50 86Z" fill="${P.pele}" ${K()}/>
    <path d="M56 64 Q62 56 68 64 M76 64 Q82 56 88 64" fill="none" ${K(4)}/><path d="M71 64 L65 79 L73 79" fill="none" ${K(3.5)}/><path d="M62 86 Q71 96 81 85" fill="none" ${K(4)}/>
    <path d="M44 56 L46 28 L66 14 L94 22 L100 54 L92 40 L74 34 L56 42Z" fill="${pelo}" ${K()}/>
    <path d="M50 30 Q38 4 50 -8 Q52 12 60 24Z M90 30 Q102 4 90 -8 Q88 12 80 24Z" fill="${P.papel}" ${K(4)}/>
    <path d="M40 50 L28 40 L42 60Z M100 50 L112 40 L98 60Z" fill="${P.pele}" ${K(3.5)}/>`;
  if (o.guarda) g = `<path d="M110 210 L130 -10" stroke="${T}" stroke-width="5"/><path d="M60 -6 Q130 -60 196 0Z" fill="${P.tijolo}" ${K(5)}/>` + g;
  return svg("-10 -30 160 350", g);
}
/* texugo de lado */
const texugo = () => svg("0 0 220 140", `<path d="M40 110 L36 134 L56 134 L58 110Z M150 110 L148 134 L168 134 L170 110Z" fill="${T}" ${K(4)}/>
  <path d="${blob(100, 86, 82, 40, 16, .08, 9)}" fill="${P.pedra}" ${K(6)}/>
  <path d="M150 60 L206 82 L200 104 L160 112Z" fill="${P.papel}" ${K(5)}/><path d="M156 66 L204 86 L202 92 L158 78Z" fill="${T}"/>
  <path d="M152 92 L200 100 L198 104 L156 104Z" fill="${T}"/><circle cx="208" cy="96" r="6" fill="${T}"/><circle cx="182" cy="86" r="4" fill="${P.papel}"/>
  <path d="M150 58 L144 44 L160 54Z" fill="${P.pedra}" ${K(4)}/><path d="M20 82 L4 74" ${K(6)}/>`);
/* rato guerreiro de pé (Ripchip) */
const rato = () => svg("0 -30 140 200", `<path d="M30 140 Q-10 150 6 100" fill="none" stroke="#e8a888" stroke-width="6" stroke-linecap="round"/><path d="M30 140 Q-10 150 6 100" fill="none" ${K(2)}/>
  <path d="${blob(56, 116, 30, 42, 12, .06, 4)}" fill="${P.marrom}" ${K(5)}/><path d="M42 156 L38 168 L54 168 M64 156 L66 168 L80 168" fill="none" ${K(5)}/>
  <circle cx="34" cy="40" r="16" fill="#e8a888" ${K(4.5)}/><circle cx="80" cy="36" r="16" fill="#e8a888" ${K(4.5)}/>
  <path d="${blob(58, 62, 30, 28, 12, .05, 8)}" fill="${P.marrom}" ${K(5)}/><path d="M78 66 L108 74 L84 84Z" fill="${P.marrom}" ${K(4.5)}/><circle cx="108" cy="74" r="5" fill="${T}"/>
  <circle cx="70" cy="58" r="4.5" fill="${T}"/><path d="M96 74 L120 66 M96 78 L122 80" stroke="${T}" stroke-width="2"/>
  <path d="M40 40 Q50 26 76 30" fill="none" stroke="${P.amarelo}" stroke-width="6"/><path d="M60 30 Q64 -10 92 -26 Q80 6 70 32Z" fill="${P.tijolo}" ${K(4)}/>
  <path d="M84 110 L132 56" stroke="${P.pedra}" stroke-width="6" stroke-linecap="round"/><path d="M84 110 L132 56" fill="none" ${K(2)}/><path d="M78 100 L94 114" ${K(6)}/><circle cx="84" cy="108" r="7" fill="${P.marrom}" ${K(3.5)}/>`);
const esquilo = () => svg("0 0 140 150", `<path d="M40 130 Q-6 100 20 40 Q40 10 60 40 Q34 70 60 120Z" fill="${P.tijolo}" ${K(5)}/>
  <path d="${blob(78, 108, 30, 34, 12, .06, 2)}" fill="${P.tijolo}" ${K(5)}/><path d="${blob(90, 64, 24, 22, 10, .05, 3)}" fill="${P.tijolo}" ${K(5)}/>
  <path d="M80 44 L84 26 L94 42Z" fill="${P.tijolo}" ${K(4)}/><circle cx="98" cy="60" r="4" fill="${T}"/><circle cx="112" cy="70" r="3.5" fill="${T}"/>
  <path d="M84 120 L110 112 M70 140 L98 140" ${K(6)}/><circle cx="104" cy="96" r="8" fill="${P.marrom}" ${K(3.5)}/>`);
const urso = (cor = P.marrom) => svg("0 -10 180 210", `<path d="${blob(90, 130, 70, 66, 16, .05, 6)}" fill="${cor}" ${K(6)}/>
  <path d="M46 186 L44 200 L78 200 L76 186Z M104 186 L102 200 L136 200 L134 186Z" fill="${cor}" ${K(5)}/>
  <circle cx="44" cy="30" r="16" fill="${cor}" ${K(5)}/><circle cx="136" cy="30" r="16" fill="${cor}" ${K(5)}/>
  <path d="${blob(90, 60, 52, 46, 14, .05, 2)}" fill="${cor}" ${K(6)}/><path d="${blob(90, 80, 22, 16, 10, .05, 3)}" fill="${P.areia}" ${K(4)}/>
  <path d="M84 74 L96 74 L90 82Z" fill="${T}"/><circle cx="70" cy="54" r="5" fill="${T}"/><circle cx="110" cy="54" r="5" fill="${T}"/><path d="M80 90 Q90 96 100 90" fill="none" ${K(3.5)}/>
  <path d="M60 140 Q90 156 120 140" fill="none" stroke="${P.areia}" stroke-width="8" opacity=".6"/>`);
const gato = (cor = T) => svg("0 0 140 170", `<path d="M100 160 Q140 150 130 110" fill="none" stroke="${cor}" stroke-width="10" stroke-linecap="round"/>
  <path d="${blob(70, 120, 44, 46, 12, .04, 5)}" fill="${cor}" ${K(5)}/><path d="M40 60 L36 18 L58 40Z M100 60 L104 18 L82 40Z" fill="${cor}" ${K(5)}/>
  <path d="${blob(70, 62, 36, 30, 12, .04, 3)}" fill="${cor}" ${K(5)}/>
  <path d="M52 56 L64 54 L64 64 L54 64Z M76 54 L88 56 L86 64 L76 64Z" fill="${P.amarelo}" ${K(2.5)}/><path d="M58 56 L58 63 M82 56 L82 63" stroke="${T}" stroke-width="2.5"/>
  <path d="M66 72 L74 72 L70 77Z" fill="#e8a888"/><path d="M40 74 L60 76 M40 82 L60 80 M100 74 L80 76 M100 82 L80 80" stroke="${P.papel}" stroke-width="2"/>`);
const chacal = () => svg("0 0 200 120", `<path d="M40 70 Q10 70 6 40" fill="none" stroke="${P.areia}" stroke-width="10" stroke-linecap="round"/>
  <path d="M50 80 L46 116 M70 84 L70 116 M130 84 L132 116 M150 80 L154 116" ${K(7)}/><path d="${blob(100, 66, 62, 26, 12, .05, 4)}" fill="${P.areia}" ${K(5)}/>
  <path d="M140 52 L156 20 L162 44 L172 18 L178 50 L196 64 L176 76 L150 72Z" fill="${P.areia}" ${K(5)}/><circle cx="170" cy="54" r="3.5" fill="${T}"/><circle cx="194" cy="64" r="3.5" fill="${T}"/>`);
const ourico = () => svg("0 0 160 100", `<path d="M10 80 ${Array.from({length: 12}, (_, i) => `L${18 + i*10} ${20 + (i % 2)*18}`).join(" ")} L130 70 L120 86Z" fill="${P.marrom}" ${K(5)}/>
  <path d="M116 56 L156 74 L120 90Z" fill="${P.areia}" ${K(5)}/><circle cx="154" cy="74" r="5" fill="${T}"/><circle cx="130" cy="68" r="3.5" fill="${T}"/><path d="M40 86 L40 98 M100 86 L100 98" ${K(6)}/>`);
const coruja = () => svg("0 0 100 130", `<path d="${blob(50, 76, 40, 50, 12, .04, 6)}" fill="${P.marrom}" ${K(5)}/><path d="M16 36 L24 6 L40 30 M84 36 L76 6 L60 30" fill="${P.marrom}" ${K(4.5)}/>
  <circle cx="34" cy="50" r="14" fill="${P.papel}" ${K(4)}/><circle cx="66" cy="50" r="14" fill="${P.papel}" ${K(4)}/><circle cx="34" cy="50" r="6" fill="${T}"/><circle cx="66" cy="50" r="6" fill="${T}"/>
  <path d="M44 64 L56 64 L50 76Z" fill="${P.amarelo}" ${K(3)}/><path d="M30 100 Q50 110 70 100 M34 90 Q50 98 66 90" fill="none" stroke="${P.areia}" stroke-width="3"/>`);
/* árvore que acorda (dríade) */
const driade = (s = 1, cor = P.verde) => svg("0 0 220 380", `<path d="M90 380 L96 210 L66 150 L80 146 L102 196 L118 140 L132 146 L114 220 L118 380Z" fill="${P.marrom}" ${K(5)}/>
  <path d="M96 240 L40 190 L46 180 L98 222Z M116 236 L176 186 L182 196 L118 256Z" fill="${P.marrom}" ${K(4.5)}/>
  <path d="${blob(110, 110, 100, 96, 22, .22, s)}" fill="${cor}" ${K(6)}/>
  <path d="M94 290 L104 290 M112 290 L122 290" ${K(5)}/><path d="M98 312 Q108 322 118 312" fill="none" ${K(4.5)}/>
  ${[[60, 80], [140, 60], [150, 140], [70, 150]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${P.papel}" ${K(3)}/><circle cx="${x}" cy="${y}" r="2.5" fill="${P.amarelo}"/>`).join("")}`);

/* =================== ÁRVORES E NATUREZA =================== */
const pinheiro = s => svg("0 0 170 380", `<path d="M76 380 L78 250 L92 250 L94 380Z" fill="${P.marrom}" ${K(5)}/>
  <path d="M85 4 L128 84 L110 84 L148 160 L126 160 L164 250 L6 250 L44 160 L22 160 L60 84 L42 84Z" fill="${s % 2 ? P.verde : P.escuro}" ${K(6)}/>`);
const folhosa = (s, cor = P.verde) => svg("0 0 200 380", `<path d="M90 380 L94 230 L70 170 L84 166 L100 210 L118 150 L132 156 L110 236 L112 380Z" fill="${P.marrom}" ${K(5)}/>
  <path d="${blob(100, 120, 92, 96, 20, .22, s)}" fill="${cor}" ${K(6)}/><path d="${blob(76, 96, 36, 30, 10, .3, s + 3)}" fill="#ffffff" opacity=".15"/>`);
const palmeira = s => svg("0 0 200 360", `<path d="M96 360 Q90 240 108 120 L118 122 Q104 240 112 360Z" fill="${P.marrom}" ${K(5)}/>
  ${[-70, -30, 10, 50, 90, 140].map((a, i) => { const r = a*Math.PI/180, x = 112 + Math.cos(r)*90, y = 110 + Math.sin(r)*50 - 10; return `<path d="M112 110 Q${(112 + x)/2} ${Math.min(y, 110) - 40} ${x} ${y} Q${(112 + x)/2} ${Math.min(y, 110) - 14} 112 116Z" fill="${i % 2 ? P.verde : P.escuro}" ${K(4.5)}/>` }).join("")}`);
const rocha = s => svg("0 0 160 100", `<path d="${blob(80, 62, 74, 40, 9, .14, s)}" fill="${P.pedra}" ${K(5)}/>`);
const moita = (s, cor = P.verde) => svg("0 0 160 90", `<path d="${blob(80, 56, 74, 36, 16, .3, s)}" fill="${cor}" ${K(5)}/>`);
const nuvem = (s = 1, cor = P.papel) => svg("0 0 200 100", `<path d="${blob(100, 54, 88, 38, 18, .28, s)}" fill="${cor}" ${K(5)}/>`);
const lua = () => svg("0 0 120 120", `<circle cx="60" cy="60" r="50" fill="${P.amarelo}" ${K(6)}/><circle cx="44" cy="46" r="8" fill="#e2b33a"/><circle cx="74" cy="76" r="11" fill="#e2b33a"/>`);
const sol = () => svg("0 0 200 200", `<circle cx="100" cy="100" r="50" fill="${P.amarelo}" ${K(6)}/>${Array.from({length: 10}, (_, i) => { const a = i/10*Math.PI*2; return `<path d="M${100 + Math.cos(a)*64} ${100 + Math.sin(a)*64} L${100 + Math.cos(a)*90} ${100 + Math.sin(a)*90}" ${K(7)}/>` }).join("")}`);
const estrela = () => svg("0 0 60 60", `<path d="M30 2 L36 24 L58 30 L36 36 L30 58 L24 36 L2 30 L24 24Z" fill="${P.amarelo}" ${K(3.5)}/>`);
const brilho = (cor = P.magia) => svg("0 0 60 60", `<path d="M30 2 L36 24 L58 30 L36 36 L30 58 L24 36 L2 30 L24 24Z" fill="${cor}" ${K(3.5)}/>`);
const onda = () => svg("0 0 320 70", `<path d="M0 26 ${Array.from({length: 8}, () => `q 20 -22 40 0`).join(" ")} L320 70 L0 70Z" fill="${P.mar}" ${K(5)}/>
  <path d="M8 34 ${Array.from({length: 7}, () => `q 20 -14 40 0`).join(" ")}" fill="none" stroke="${P.magia}" stroke-width="4" stroke-linecap="round"/>`);
const flor = (s = 0, cor = P.papel) => svg("0 0 50 80", `<path d="M25 80 Q22 56 26 34" fill="none" stroke="${P.verde}" stroke-width="5"/>
  ${Array.from({length: 7}, (_, i) => { const a = i/7*Math.PI*2 + s, x = 25 + Math.cos(a)*11, y = 22 + Math.sin(a)*11; return `<ellipse cx="${x}" cy="${y}" rx="7" ry="4" transform="rotate(${a*180/Math.PI} ${x} ${y})" fill="${cor}" ${K(2.5)}/>` }).join("")}
  <circle cx="25" cy="22" r="7" fill="${P.amarelo}" ${K(3)}/>`);
const fogueira = () => svg("0 0 140 130", `<path d="M20 118 L120 98 M20 98 L120 118" stroke="${P.marrom}" stroke-width="14" stroke-linecap="round"/><path d="M20 118 L120 98 M20 98 L120 118" fill="none" ${K(3)}/>
  <path d="M70 6 Q104 50 96 86 Q88 108 70 108 Q48 108 42 86 Q36 58 58 40 Q60 62 70 66 Q66 36 70 6Z" fill="${P.tijolo}" ${K(5)}/><path d="M70 50 Q88 76 80 94 Q74 102 66 100 Q54 94 58 76 Q64 82 70 50Z" fill="${P.amarelo}"/>`);

/* =================== OBJETOS =================== */
const espada = () => svg("0 0 60 220", `<path d="M30 10 L40 30 L38 160 L22 160 L20 30Z" fill="${P.pedra}" ${K(5)}/><path d="M30 30 L30 150" stroke="${P.papel}" stroke-width="3"/>
  <path d="M4 160 L56 160 L56 172 L4 172Z" fill="${P.amarelo}" ${K(4.5)}/><path d="M24 172 L36 172 L36 204 L24 204Z" fill="${P.marrom}" ${K(4)}/><circle cx="30" cy="210" r="9" fill="${P.amarelo}" ${K(4)}/>`);
const escudo = (cor = P.tijolo) => svg("0 0 120 140", `<path d="M10 10 L110 10 L106 80 Q60 136 14 80Z" fill="${P.amarelo}" ${K(6)}/><path d="M24 22 L96 22 L94 76 Q60 116 26 76Z" fill="${cor}" ${K(3)}/>
  <path d="M44 50 Q60 34 76 50 Q74 72 60 84 Q46 72 44 50Z" fill="${P.amarelo}" ${K(3)}/>`);
const arco = () => svg("0 0 80 200", `<path d="M20 6 Q90 100 20 194" fill="none" stroke="${P.marrom}" stroke-width="10" stroke-linecap="round"/><path d="M20 6 Q90 100 20 194" fill="none" ${K(3)}/><path d="M20 6 L20 194" stroke="${T}" stroke-width="2.5"/>`);
const flecha = () => svg("0 0 220 40", `<path d="M10 20 L190 20" ${K(5)}/><path d="M190 10 L216 20 L190 30Z" fill="${P.pedra}" ${K(3.5)}/><path d="M10 20 L30 6 L44 6 L28 20 L44 34 L30 34Z" fill="${P.tijolo}" ${K(3)}/>`);
const trompa = () => svg("0 0 160 90", `<path d="M10 70 Q60 20 120 28 L130 6 L150 66 L128 58 Q70 50 24 84Z" fill="${P.amarelo}" ${K(5)}/><path d="M60 46 L68 66 M90 38 L96 58" ${K(3)}/>`);
const frasco = () => svg("0 0 60 100", `<path d="M22 6 L38 6 L38 26 Q56 40 54 70 Q52 96 30 96 Q8 96 6 70 Q4 40 22 26Z" fill="${P.magia}" ${K(4.5)}/><path d="M18 2 L42 2 L42 10 L18 10Z" fill="${P.amarelo}" ${K(3.5)}/>
  <path d="M16 54 Q30 46 44 54" fill="none" stroke="${P.papel}" stroke-width="3"/>${estrelinha(30, 70, 7, P.papel)}`);
const coroa = () => svg("0 0 70 48", `<path d="M6 44 L4 12 L18 26 L26 4 L35 22 L44 4 L52 26 L66 12 L64 44Z" fill="${P.amarelo}" ${K(4.5)}/><circle cx="35" cy="34" r="5" fill="${P.tijolo}" ${K(3)}/>`);
const bau = () => svg("0 0 160 120", `<path d="M10 50 L150 50 L146 116 L14 116Z" fill="${P.marrom}" ${K(5)}/><path d="M10 50 Q80 0 150 50Z" fill="${P.marrom}" ${K(5)}/>
  <path d="M10 50 L150 50 M40 50 L40 116 M120 50 L120 116" stroke="${P.amarelo}" stroke-width="7"/><path d="M10 50 L150 50" fill="none" ${K(3)}/><rect x="70" y="56" width="20" height="22" fill="${P.amarelo}" ${K(3.5)}/>`);
const cavaleiro = () => svg("0 0 60 100", `<path d="M10 96 L50 96 L44 80 L16 80Z" fill="${P.amarelo}" ${K(4)}/><path d="M18 80 Q8 40 30 20 Q44 8 52 24 L44 30 Q50 50 42 80Z" fill="${P.amarelo}" ${K(4.5)}/><circle cx="40" cy="24" r="3" fill="${T}"/>`);
const tocha = () => svg("0 0 50 160", `<path d="M20 50 L30 50 L28 156 L22 156Z" fill="${P.marrom}" ${K(4)}/><path d="M25 4 Q44 26 38 44 Q32 54 25 54 Q16 54 12 44 Q8 28 25 4Z" fill="${P.tijolo}" ${K(4)}/><path d="M25 22 Q34 34 30 44 Q26 48 22 44 Q18 36 25 22Z" fill="${P.amarelo}"/>`);
const bandeira = (cor = P.tijolo, emblema = P.amarelo) => svg("0 0 120 220", `<path d="M16 10 L16 218" ${K(7)}/><path d="M18 14 L112 24 L96 56 L112 90 L18 84Z" fill="${cor}" ${K(5)}/><path d="${blob(56, 50, 16, 16, 10, .3, 4)}" fill="${emblema}" ${K(3)}/>`);
const tenda = (cor = P.tijolo) => svg("0 0 200 150", `<path d="M10 146 L100 10 L190 146Z" fill="${cor}" ${K(6)}/><path d="M100 10 L80 146 L120 146Z" fill="${T}" opacity=".8"/><path d="M100 10 L100 -8 L118 0 L100 6" fill="${P.amarelo}" ${K(3)}/>`);
const barco = (cor = P.marrom) => svg("0 0 240 110", `<path d="M6 40 L234 40 L206 104 L34 104Z" fill="${cor}" ${K(6)}/><path d="M24 60 L216 60" stroke="${T}" stroke-width="3" opacity=".5"/>
  <path d="M70 40 L40 0 M170 40 L200 0" ${K(5)}/>`);
const navio = (vela = P.papel) => svg("0 0 300 260", `<path d="M150 20 L150 190" ${K(7)}/><path d="M156 30 Q250 90 156 170Z" fill="${vela}" ${K(5)}/><path d="M144 40 Q70 100 144 170Z" fill="${vela}" ${K(5)}/>
  <path d="M150 20 L150 0 L184 10 L150 18" fill="${P.tijolo}" ${K(3.5)}/><path d="M10 180 L290 180 L250 250 L50 250Z" fill="${P.marrom}" ${K(6)}/><path d="M30 206 L270 206" stroke="${P.amarelo}" stroke-width="6"/>`);
const ponte = () => svg("0 0 640 160", `<path d="M0 60 L640 60 L640 92 L0 92Z" fill="${P.pedra}" ${K(6)}/>${[60, 220, 380, 540].map(x => `<path d="M${x} 92 L${x} 160 L${x + 50} 160 L${x + 50} 92Z" fill="${P.pedra}" ${K(5)}/>`).join("")}
  <path d="M0 40 L640 40" ${K(5)}/>${Array.from({length: 17}, (_, i) => `<path d="M${i*40} 40 L${i*40} 60" ${K(4)}/>`).join("")}`);
const porta = () => svg("0 0 140 240", `<path d="M10 236 L10 20 L130 20 L130 236" fill="none" stroke="${P.marrom}" stroke-width="16"/><path d="M10 236 L10 20 L130 20 L130 236" fill="none" ${K(4)}/>
  <path d="M26 236 L26 34 L114 34 L114 236Z" fill="${P.magia}" opacity=".55"/>${[[50, 80], [90, 120], [60, 180]].map(([x, y]) => estrelinha(x, y, 8, P.papel)).join("")}`);
const carta = () => svg("0 0 140 100", `<path d="M6 6 L134 6 L134 94 L6 94Z" fill="${P.papel}" ${K(5)}/><path d="M22 28 L118 28 M22 46 L110 46 M22 64 L96 64" stroke="${T}" stroke-width="4" opacity=".6"/><circle cx="110" cy="76" r="12" fill="${P.tijolo}" ${K(3.5)}/>`);
const mesa = () => svg("0 0 300 120", `<path d="M20 40 L280 40 L270 60 L30 60Z" fill="${P.marrom}" ${K(5)}/><path d="M50 60 L46 116 M250 60 L254 116" ${K(8)}/>
  <circle cx="90" cy="30" r="14" fill="${P.tijolo}" ${K(4)}/><path d="M140 40 L136 12 L164 12 L160 40Z" fill="${P.amarelo}" ${K(4)}/><path d="${blob(220, 28, 30, 14, 10, .1, 3)}" fill="${P.areia}" ${K(4)}/>`);
const pegada = () => svg("0 0 120 110", `<path d="${blob(60, 74, 34, 26, 10, .06, 2)}" fill="${P.magia}" ${K(4)}/>${[[24, 36], [48, 20], [74, 20], [98, 36]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="${P.magia}" ${K(3.5)}/>`).join("")}`);
const caixa = (cor = P.marrom) => svg("0 0 100 80", `<path d="M6 16 L94 16 L96 76 L4 76Z" fill="${cor}" ${K(5)}/><path d="M6 16 L94 76 M94 16 L6 76" stroke="${T}" stroke-width="3" opacity=".4"/>`);

/* =================== CENÁRIOS (fundos largos, 640 de largura) =================== */
const ceu = (cor, estrelas, luaCor) => `<path d="M0 0 L640 0 L640 230 L0 230Z" fill="${cor}" ${K(6)}/>` + (estrelas ? Array.from({length: estrelas}, (_, i) => { semente(i + 3); return estrelinha(20 + rnd()*600, 12 + rnd()*150, 3 + rnd()*5) }).join("") : "") +
  (luaCor ? `<circle cx="520" cy="60" r="36" fill="${P.amarelo}" ${K(5)}/><circle cx="538" cy="50" r="30" fill="${cor}"/>` : "");
const F = {
  noite: () => svg("0 0 640 230", ceu(P.noite, 30, true)),
  floresta: (cor = P.escuro) => svg("0 0 640 240", `<path d="M0 240 L0 90 ${Array.from({length: 17}, (_, i) => `L${i*40 + 20} ${30 + (i*37 % 50)} L${i*40 + 40} 90`).join(" ")} L640 240Z" fill="${cor}" ${K(6)}/>
    ${Array.from({length: 12}, (_, i) => `<path d="M${30 + i*52} 240 L${36 + i*52} 120 L${50 + i*52} 120 L${54 + i*52} 240Z" fill="${T}" opacity=".6"/>`).join("")}`),
  montanhas: (neve = true) => svg("0 0 640 230", `<path d="M0 230 L0 140 L90 40 L170 120 L260 20 L360 130 L450 50 L540 120 L640 60 L640 230Z" fill="${P.pedra}" ${K(6)}/>
    ${neve ? `<path d="M70 62 L90 40 L112 62 L100 56 L90 66 L80 56Z M240 42 L260 20 L284 46 L270 40 L260 50 L250 40Z M430 70 L450 50 L470 70 L460 64 L450 72 L440 64Z" fill="${P.papel}" ${K(3.5)}/>` : ""}
    <path d="M0 230 L0 180 Q160 150 320 180 T640 170 L640 230Z" fill="${P.verde}" ${K(6)}/>`),
  mar: () => svg("0 0 640 220", `<path d="M0 120 L640 120 L640 220 L0 220Z" fill="${P.mar}" ${K(6)}/>${[140, 165, 190].map((y, j) => `<path d="M${10 + j*30} ${y} ${Array.from({length: 9}, () => `q 18 -10 36 0 q 18 10 36 0`).join(" ")}" fill="none" stroke="${P.magia}" stroke-width="4" stroke-linecap="round"/>`).join("")}`),
  castelo: (cor = P.pedra, telhado = P.tijolo) => svg("0 0 640 260", `<path d="M120 260 L120 110 L520 110 L520 260Z" fill="${cor}" ${K(6)}/>
    ${[100, 260, 420, 500].map((x, i) => `<path d="M${x} 260 L${x} ${70 - i % 2*30} L${x + 60} ${70 - i % 2*30} L${x + 60} 260Z" fill="${cor}" ${K(6)}/><path d="M${x - 8} ${70 - i % 2*30} L${x + 30} ${10 - i % 2*30} L${x + 68} ${70 - i % 2*30}Z" fill="${telhado}" ${K(5)}/>
      <path d="M${x + 20} ${110 - i % 2*20} L${x + 40} ${110 - i % 2*20} L${x + 40} ${140 - i % 2*20} L${x + 20} ${140 - i % 2*20}Z" fill="${P.amarelo}" ${K(4)}/>`).join("")}
    ${Array.from({length: 10}, (_, i) => `<path d="M${120 + i*40} 110 L${120 + i*40} 96 L${140 + i*40} 96 L${140 + i*40} 110" fill="${cor}" ${K(4)}/>`).join("")}
    <path d="M290 260 L290 190 Q320 160 350 190 L350 260Z" fill="${P.marrom}" ${K(5)}/>`),
  torre: () => svg("0 0 640 300", ceu(P.noite, 34) + `<path d="M250 300 L264 80 L376 80 L390 300Z" fill="${P.pedra}" ${K(6)}/>${Array.from({length: 4}, (_, i) => `<path d="M${264 + i*30} 80 L${264 + i*30} 62 L${282 + i*30} 62 L${282 + i*30} 80" fill="${P.pedra}" ${K(4)}/>`).join("")}
    <path d="M300 160 L340 160 L340 200 L300 200Z" fill="${P.amarelo}" ${K(4)}/>
    <circle cx="160" cy="70" r="12" fill="${P.papel}" ${K(4)}/><circle cx="196" cy="62" r="12" fill="${P.amarelo}" ${K(4)}/>`),
  rio: () => svg("0 0 640 230", `<path d="M0 0 L640 0 L640 120 L0 120Z" fill="${P.magia}" opacity=".35"/><path d="M0 120 Q160 90 320 120 T640 110 L640 230 L0 230Z" fill="${P.verde}" ${K(6)}/>
    <path d="M200 230 Q260 180 300 150 Q340 130 420 128 L440 140 Q360 150 330 170 Q290 200 270 230Z" fill="${P.mar}" ${K(5)}/>`),
  desfiladeiro: () => svg("0 0 640 260", `<path d="M0 260 L0 20 L120 40 L200 10 L260 60 L280 260Z" fill="${P.tijolo}" ${K(6)}/><path d="M640 260 L640 30 L540 10 L460 50 L380 30 L360 260Z" fill="${P.tijolo}" ${K(6)}/>
    <path d="M280 260 Q300 180 320 120 Q340 180 360 260Z" fill="${P.mar}" ${K(5)}/><path d="M60 80 L120 100 M500 70 L560 90 M80 160 L160 170 M480 150 L560 170" stroke="${T}" stroke-width="4" opacity=".4"/>`),
  monte: () => svg("0 0 640 240", `<path d="M0 240 Q120 60 320 50 Q520 60 640 240Z" fill="${P.verde}" ${K(6)}/><path d="M280 240 L280 160 Q320 120 360 160 L360 240Z" fill="${T}"/>
    ${[[120, 150], [220, 100], [420, 100], [520, 150]].map(([x, y], i) => `<path d="${blob(x, y, 30, 22, 10, .3, i + 30)}" fill="${P.escuro}" ${K(4)}/>`).join("")}`),
  clareira: () => svg("0 0 640 230", ceu(P.noite, 24, true) + `<path d="M0 230 L0 150 ${Array.from({length: 16}, (_, i) => `L${i*42 + 20} ${110 + (i*29 % 40)} L${i*42 + 42} 150`).join(" ")} L640 230Z" fill="${P.escuro}" ${K(6)}/>`),
  acampamento: () => svg("0 0 640 230", `<path d="M0 230 L0 150 Q320 120 640 150 L640 230Z" fill="${P.verde}" ${K(6)}/>
    ${[[60, 150, P.tijolo], [200, 140, P.amarelo], [380, 140, P.tijolo], [520, 150, P.mar]].map(([x, y, c]) => `<path d="M${x} ${y} L${x + 50} ${y - 80} L${x + 100} ${y}Z" fill="${c}" ${K(5)}/><path d="M${x + 50} ${y - 80} L${x + 40} ${y} L${x + 60} ${y}Z" fill="${T}"/>`).join("")}`),
  cidade: () => svg("0 0 640 260", `<path d="M0 260 L60 120 L580 120 L640 260Z" fill="${P.areia}" ${K(6)}/>
    ${[[80, 150, 40], [170, 120, 52], [270, 90, 60], [380, 110, 52], [470, 140, 42], [540, 160, 34]].map(([x, y, r]) => `<path d="M${x - r} ${y + 70} L${x - r} ${y} Q${x - r} ${y - r*1.3} ${x} ${y - r*1.6} Q${x + r} ${y - r*1.3} ${x + r} ${y} L${x + r} ${y + 70}Z" fill="${P.papel}" ${K(5)}/><path d="M${x} ${y - r*1.6} L${x} ${y - r*1.6 - 20}" ${K(4)}/><circle cx="${x}" cy="${y - r*1.6 - 22}" r="5" fill="${P.amarelo}" ${K(3)}/><path d="M${x - 10} ${y + 30} L${x + 10} ${y + 30} L${x + 10} ${y + 54} L${x - 10} ${y + 54}Z" fill="${P.marrom}" ${K(3)}/>`).join("")}
    <path d="M300 60 L304 -20 L316 -20 L320 60Z" fill="${P.papel}" ${K(5)}/><circle cx="310" cy="-28" r="8" fill="${P.amarelo}" ${K(3)}/>`),
  deserto: () => svg("0 0 640 230", `<circle cx="500" cy="64" r="44" fill="${P.amarelo}" ${K(6)}/><path d="M0 230 L0 150 Q100 100 220 140 Q340 90 460 140 Q560 110 640 140 L640 230Z" fill="${P.areia}" ${K(6)}/>
    <path d="M0 230 L0 190 Q160 160 320 190 Q480 170 640 190 L640 230Z" fill="#d9b878" ${K(5)}/>`),
  tumulos: () => svg("0 0 640 240", ceu(P.noite, 22, true) + `<path d="M0 240 L0 190 L640 190 L640 240Z" fill="${P.areia}" ${K(6)}/>
    ${[[110, 70], [280, 90], [450, 76], [570, 60]].map(([x, r]) => `<path d="M${x - r} 190 L${x - r} ${190 - r} Q${x} ${190 - r*2.6} ${x + r} ${190 - r} L${x + r} 190Z" fill="${P.pedra}" ${K(6)}/><path d="M${x - 14} 190 L${x - 14} 160 Q${x} 146 ${x + 14} 160 L${x + 14} 190Z" fill="${T}"/>`).join("")}`),
  salao: (parede = P.pedra, janela = P.mar) => svg("0 0 640 260", `<path d="M0 0 L640 0 L640 260 L0 260Z" fill="${parede}" ${K(6)}/>
    ${[60, 200, 360, 500].map(x => `<path d="M${x} 210 L${x} 100 Q${x + 35} 50 ${x + 70} 100 L${x + 70} 210Z" fill="${janela}" ${K(5)}/>`).join("")}
    ${[30, 170, 330, 470, 610].map(x => `<path d="M${x - 12} 260 L${x - 12} 0 L${x + 12} 0 L${x + 12} 260Z" fill="${P.papel}" ${K(4)}/>`).join("")}`),
  palacio: () => svg("0 0 640 260", `<path d="M0 0 L640 0 L640 260 L0 260Z" fill="${P.tijolo}" ${K(6)}/>
    ${[40, 200, 360, 520].map(x => `<path d="M${x} 260 L${x} 110 Q${x + 40} 30 ${x + 80} 110 L${x + 80} 260Z" fill="${P.areia}" ${K(5)}/><path d="M${x + 16} 260 L${x + 16} 120 Q${x + 40} 70 ${x + 64} 120 L${x + 64} 260Z" fill="${P.noite}"/>`).join("")}
    ${Array.from({length: 16}, (_, i) => `<circle cx="${20 + i*40}" cy="20" r="8" fill="${P.amarelo}" ${K(3)}/>`).join("")}`),
  oasis: () => svg("0 0 640 230", `<path d="M0 230 L0 140 Q320 110 640 140 L640 230Z" fill="${P.areia}" ${K(6)}/><path d="${blob(320, 190, 200, 30, 20, .06, 3)}" fill="${P.magia}" ${K(5)}/>
    <path d="M0 160 Q160 130 240 160 L240 230 L0 230Z M400 160 Q480 130 640 160 L640 230 L400 230Z" fill="${P.verde}" ${K(5)}/>`),
  jardim: () => svg("0 0 640 240", `<path d="M0 240 L0 70 Q320 40 640 70 L640 240Z" fill="${P.verde}" ${K(6)}/>${Array.from({length: 14}, (_, i) => `<path d="${blob(24 + i*46, 70, 30, 22, 10, .3, i + 50)}" fill="${P.escuro}" ${K(4)}/>`).join("")}
    <path d="M300 240 L300 150 Q320 130 340 150 L340 240Z" fill="${P.marrom}" ${K(5)}/>`),
  nevoa: () => svg("0 0 640 230", `<path d="M0 230 L0 120 L100 60 L200 110 L300 40 L420 110 L520 60 L640 100 L640 230Z" fill="${P.pedra}" ${K(6)}/>
    ${[60, 110, 160].map((y, i) => `<path d="M0 ${y + 40} Q160 ${y} 320 ${y + 30} T640 ${y + 20} L640 ${y + 60} Q320 ${y + 80} 0 ${y + 70}Z" fill="${P.papel}" opacity=".7"/>`).join("")}`),
  ruinas: () => svg("0 0 640 230", `<path d="M0 230 L0 60 L40 60 L40 30 L80 30 L80 70 L120 50 L120 100 L170 100 L170 40 L210 40 L210 90 L250 80 L270 120 L640 120 L640 230Z" fill="${P.pedra}" ${K(6)}/>
    <path d="M420 230 L420 50 L470 30 L500 60 L540 40 L560 80 L600 70 L640 90 L640 230Z" fill="${P.pedra}" ${K(6)}/><path d="M0 200 Q160 186 320 200 T640 200 L640 230 L0 230Z" fill="${P.verde}" ${K(5)}/>`),
  praia: () => svg("0 0 640 220", `<circle cx="500" cy="60" r="40" fill="${P.amarelo}" ${K(6)}/><path d="M0 110 L640 110 L640 220 L0 220Z" fill="${P.mar}" ${K(6)}/>
    ${[130, 160, 190].map((y, j) => `<path d="M${10 + j*30} ${y} ${Array.from({length: 9}, () => `q 18 -10 36 0 q 18 10 36 0`).join(" ")}" fill="none" stroke="${P.magia}" stroke-width="4" stroke-linecap="round"/>`).join("")}`),
  cabana: () => svg("0 0 640 230", `<path d="M0 120 L640 120 L640 230 L0 230Z" fill="${P.mar}" ${K(6)}/>${[140, 170, 200].map((y, j) => `<path d="M${10 + j*30} ${y} ${Array.from({length: 9}, () => `q 18 -10 36 0 q 18 10 36 0`).join(" ")}" fill="none" stroke="${P.magia}" stroke-width="4" stroke-linecap="round"/>`).join("")}
    <path d="M60 230 L60 110 L240 110 L240 230Z" fill="${P.marrom}" ${K(6)}/><path d="M40 114 L150 30 L260 114Z" fill="${P.areia}" ${K(6)}/><path d="M130 230 L130 160 L170 160 L170 230Z" fill="${T}"/><path d="M190 140 L220 140 L220 166 L190 166Z" fill="${P.amarelo}" ${K(4)}/>`),
};

/* =================== AJUDANTES DE CENA =================== */
const txt = (html, o = {}) => Object.assign({txt: html, x: -24, z: 96, w: 46, ang: .86, sombra: false}, o);
const dica = t => `<span class="dica">✋ ${t}</span>`;
const fundo = (svgStr, o = {}) => Object.assign({svg: svgStr, x: 0, z: 6, w: 94, in: .04}, o);
const fim = (html, prox, o = {}) => txt(`${html}${prox ? `<button data-prox="${prox}">Próximo capítulo ▸</button>` : ""}<button data-fim>Boa noite 🌙</button>`, Object.assign({x: 0, w: 50, in: .8, out: 2}, o));
const capa = (livro, titulo, cap, nome, o = {}) => [
  {titulo, fs: o.fs || 8.5, x: 0, z: 30, w: 76, in: .06, sombra: false, idle: "flutua"},
  txt(`<p><b>As Crônicas de Nárnia · Livro ${livro}</b></p><p>Capítulo ${cap} · <b>${nome}</b></p><span class="dica">role devagarinho para baixo ↓</span>`, {x: 22, z: 97, w: 44, in: .12}),
];
const som = (t, o = {}) => Object.assign({som: t, fs: 6, w: 30, sombra: false, lift: 22}, o);

window.Nanquim = {P, K, svg, blob, estrelinha, semente, pessoa, gente, ALT_PESSOA, anao, leao, cavalo, burro, centauro, fauno, texugo, rato, esquilo, urso, gato, chacal, ourico, coruja, driade,
  pinheiro, folhosa, palmeira, rocha, moita, nuvem, lua, sol, estrela, brilho, onda, flor, fogueira,
  espada, escudo, arco, flecha, trompa, frasco, coroa, bau, cavaleiro, tocha, bandeira, tenda, barco, navio, ponte, porta, carta, mesa, pegada, caixa,
  F, txt, dica, fundo, fim, capa, som};
})();
