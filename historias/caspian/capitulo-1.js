"use strict";
/* ============ Príncipe Caspian · Capítulo 1 — A ilha ============
   Livro pop-up 3D a nanquim. Elenco, cenários e objetos desenhados só com código (SVG).
   Paleta travada: tinta #1b1612, papel #f3e6c8, pele #f2c7a0, marrom #7a4a2a, tijolo #c8553d, verde #3f6e4a,
   mar #2f5d7c, pedra #a8a393 · destaques: amarelo #F4C543, magia #6ad1c9.
   Brincadeiras (arrastar): as malas, as coroas nos reis e rainhas, as árvores do bosque, o caranguejo,
   as nuvens, as maçãs para as crianças, a cortina de hera e as próprias crianças no pátio. */
(function(){
const N = window.Narnia, PP = window.NarniaPopup; if (!N || !PP) return;
const {P} = PP, T = P.tinta;
const K = (w = 5) => `stroke="${T}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const svg = (vb, dentro) => `<svg class="ink" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg">${dentro}</svg>`;
let sem = 7; const rnd = () => (sem = (sem*16807) % 2147483647) / 2147483647;
/* contorno pontudo de copa / nuvem / mato */
function blob(cx, cy, rx, ry, n = 14, jag = .25, s = 1){
  sem = s*7919 + 104729; rnd(); rnd(); let d = "";
  for (let i = 0; i < n; i++){ const a = i/n*Math.PI*2, r = (i % 2 ? 1 - jag*(.5 + rnd()*.5) : 1 + rnd()*.08);
    d += (i ? "L" : "M") + (cx + Math.cos(a)*rx*r).toFixed(1) + " " + (cy + Math.sin(a)*ry*r).toFixed(1) + " " }
  return d + "Z";
}

/* ---------- o elenco ---------- */
function cabeca(o){
  const cc = o.corCabelo, pele = P.pele;
  const atras = {longo: `<path d="M42 48 L34 156 L58 146 L60 96Z M98 48 L106 156 L82 146 L80 96Z" fill="${cc}"/>`,
                 bob: `<path d="M40 48 L38 100 L58 98 L54 58Z M100 48 L102 100 L82 98 L86 58Z" fill="${cc}"/>`}[o.cabelo] || "";
  const frente = {curto: `M44 60 L46 30 L66 14 L94 22 L100 56 L92 40 L74 34 L56 42Z`,
                  bagunca: `M42 58 L38 32 L50 30 L46 16 L62 22 L68 6 L78 20 L94 10 L92 28 L104 34 L98 58 L90 40 L72 34 L54 42Z`,
                  longo: `M44 62 L46 28 L68 14 L94 24 L98 62 L92 42 L80 34 L70 44 L58 34Z`,
                  bob: `M44 56 L48 26 L70 14 L94 24 L98 56 L86 44 L70 40 L54 44Z`}[o.cabelo];
  const rosto = o.rosto || "serio";
  const olhos = rosto === "feliz" ? `<path d="M56 64 Q62 56 68 64 M76 64 Q82 56 88 64" fill="none" ${K(4)}/>`
    : rosto === "espanto" ? `<circle cx="61" cy="62" r="7" fill="${P.papel}" ${K(3.5)}/><circle cx="83" cy="62" r="7" fill="${P.papel}" ${K(3.5)}/><circle cx="62" cy="63" r="3" fill="${T}"/><circle cx="82" cy="63" r="3" fill="${T}"/>`
    : `<path d="M57 60 L66 58 L66 66 L58 66Z M78 58 L87 60 L86 66 L78 66Z" fill="${T}"/>`;
  const boca = rosto === "feliz" ? `<path d="M62 86 Q71 96 81 85" fill="none" ${K(4)}/>`
    : rosto === "espanto" ? `<ellipse cx="72" cy="90" rx="5" ry="7" fill="${T}"/>` : `<path d="M64 89 L79 87" fill="none" ${K(4)}/>`;
  const sobr = rosto === "espanto" ? `<path d="M54 48 L66 44 M78 44 L90 48" fill="none" ${K(4)}/>` : `<path d="M55 53 L67 52 M77 52 L89 53" fill="none" ${K(4)}/>`;
  const bone = o.bone ? `<path d="M42 38 L48 14 L92 10 L100 34Z" fill="${o.bone}" ${K()}/><path d="M92 32 L124 36 L100 40Z" fill="${o.bone}" ${K(4)}/>` : "";
  return `${atras}<rect x="63" y="98" width="16" height="24" fill="${pele}" ${K()}/>
    <path d="M46 58 L52 30 L70 20 L90 30 L96 58 L90 86 L76 102 L64 102 L50 86Z" fill="${pele}" ${K()}/>
    ${olhos}${sobr}<path d="M71 64 L65 79 L73 79" fill="none" ${K(3.5)}/>${boca}
    <path d="M56 78 L62 80 M82 80 L88 78" stroke="${P.tijolo}" stroke-width="3" stroke-linecap="round"/>
    <path d="${frente}" fill="${cc}" ${K()}/>${bone}`;
}
function crianca(o){
  const pose = o.pose || "normal", pele = P.pele, roupa = o.roupa, meia = o.descalco ? pele : (o.meia || P.pedra);
  const pernas = `<path d="M54 236 L54 302 L67 302 L67 236Z M74 236 L74 302 L87 302 L87 236Z" fill="${meia}" ${K()}/>`;
  const pes = o.descalco ? `<path d="M50 300 L68 300 L70 312 L48 312Z M73 300 L91 300 L94 312 L72 312Z" fill="${pele}" ${K(4)}/>`
    : `<path d="M48 298 L68 298 L71 313 L45 313Z M72 298 L92 298 L96 313 L70 313Z" fill="${T}" ${K(4)}/>`;
  const corpo = o.saia ? `<path d="M46 118 L94 118 L116 246 L24 246Z" fill="${roupa}" ${K()}/>` : `<path d="M44 118 L96 118 L108 240 L32 240Z" fill="${roupa}" ${K()}/>`;
  const gola = `<path d="M58 118 L70 142 L82 118Z" fill="${P.papel}" ${K(4)}/>` + (o.gravata ? `<path d="M67 126 L73 126 L76 168 L70 176 L64 168Z" fill="${o.gravata}" ${K(3.5)}/>` : "");
  const bracos = {
    normal: `<path d="M44 122 L30 128 L20 214 L34 216 L46 150Z M96 122 L110 128 L120 214 L106 216 L94 150Z" fill="${roupa}" ${K()}/><circle cx="27" cy="220" r="9" fill="${pele}" ${K(4)}/><circle cx="113" cy="220" r="9" fill="${pele}" ${K(4)}/>`,
    maos: `<path d="M44 122 L4 150 L8 166 L46 148Z M96 122 L136 150 L132 166 L94 148Z" fill="${roupa}" ${K()}/><circle cx="2" cy="158" r="9" fill="${pele}" ${K(4)}/><circle cx="138" cy="158" r="9" fill="${pele}" ${K(4)}/>`,
    aceno: `<path d="M44 122 L30 128 L20 214 L34 216 L46 150Z" fill="${roupa}" ${K()}/><path d="M96 122 L124 40 L138 46 L106 142Z" fill="${roupa}" ${K()}/><circle cx="27" cy="220" r="9" fill="${pele}" ${K(4)}/><circle cx="132" cy="36" r="10" fill="${pele}" ${K(4)}/>`,
    puxada: `<path d="M44 122 L30 128 L20 214 L34 216 L46 150Z" fill="${roupa}" ${K()}/><path d="M96 124 L150 104 L156 120 L100 150Z" fill="${roupa}" ${K()}/><circle cx="27" cy="220" r="9" fill="${pele}" ${K(4)}/><circle cx="160" cy="110" r="10" fill="${pele}" ${K(4)}/>`
  }[pose === "agua" ? "normal" : pose];
  const agua = pose === "agua" ? `<path d="M-10 262 Q10 250 30 262 T70 262 T110 262 T150 262 L150 320 L-10 320Z" fill="${P.mar}" ${K()}/><path d="M0 272 Q14 264 28 272 M60 274 Q74 266 88 274 M112 272 Q124 266 136 272" fill="none" stroke="${P.magia}" stroke-width="4" stroke-linecap="round"/>` : "";
  return svg(o.vb || "-14 0 172 320", `${pernas}${pes}${corpo}${gola}${bracos}${cabeca(o)}${agua}`);
}
const ELENCO = {
  pedro:   {nome: "Pedro",   w: 11.5, o: {cabelo: "curto", corCabelo: T, roupa: P.mar, gravata: P.tijolo, bone: P.mar, meia: P.pedra}},
  susana:  {nome: "Susana",  w: 11, o: {cabelo: "longo", corCabelo: P.marrom, roupa: P.verde, saia: true, meia: P.papel}},
  edmundo: {nome: "Edmundo", w: 10.2, o: {cabelo: "bagunca", corCabelo: T, roupa: P.pedra, gravata: P.mar, meia: P.marrom}},
  lucia:   {nome: "Lúcia",   w: 9, o: {cabelo: "bob", corCabelo: P.amarelo, roupa: P.tijolo, saia: true, meia: P.papel}},
};
const ALT = 320/172;                                           /* altura de uma criança = largura × isto */
const kid = (nome, extra = {}, peca = {}) => Object.assign({svg: crianca(Object.assign({}, ELENCO[nome].o, extra)), w: ELENCO[nome].w, quem: nome}, peca);

/* ---------- objetos ---------- */
const banco = () => svg("0 0 260 130", `<path d="M30 60 L30 128 M230 60 L230 128 M50 96 L44 128 M210 96 L216 128" fill="none" ${K(7)}/>
  <path d="M14 18 L246 18 L246 34 L14 34Z M14 42 L246 42 L246 58 L14 58Z" fill="${P.marrom}" ${K()}/><path d="M6 80 L254 80 L250 98 L10 98Z" fill="${P.marrom}" ${K()}/>
  <path d="M40 26 L70 26 M120 50 L160 50 M190 88 L220 88" stroke="${P.amarelo}" stroke-width="3" stroke-linecap="round" opacity=".7"/>`);
const mala = (cor, faixa) => svg("0 0 100 80", `<path d="M36 16 Q50 0 64 16" fill="none" ${K(6)}/><path d="M6 16 L94 16 L96 76 L4 76Z" fill="${cor}" ${K()}/>
  <path d="M28 16 L28 76 M72 16 L72 76" stroke="${faixa}" stroke-width="8"/><path d="M28 16 L28 76 M72 16 L72 76" fill="none" ${K(2.5)}/>
  <path d="M4 30 L16 16 M96 30 L84 16" fill="none" ${K(4)}/><rect x="44" y="40" width="12" height="10" fill="${P.amarelo}" ${K(3)}/>`);
const relogio = () => svg("0 0 90 260", `<path d="M40 90 L50 90 L52 258 L38 258Z" fill="${P.tinta}"/><path d="M26 250 L64 250 L68 260 L22 260Z" fill="${P.tinta}"/>
  <circle cx="45" cy="48" r="40" fill="${P.papel}" ${K(7)}/><circle cx="45" cy="48" r="31" fill="none" stroke="${P.tijolo}" stroke-width="3"/>
  <path d="M45 48 L45 24 M45 48 L62 56" fill="none" ${K(6)}/>${[0, 1, 2, 3].map(i => { const a = i*Math.PI/2; return `<circle cx="${45 + Math.cos(a)*31}" cy="${48 + Math.sin(a)*31}" r="3" fill="${T}"/>` }).join("")}`);
const placa = txt => svg("0 0 240 170", `<path d="M40 60 L52 60 L54 168 L38 168Z M188 60 L200 60 L202 168 L186 168Z" fill="${T}"/>
  <path d="M8 8 L232 12 L228 74 L12 70Z" fill="${P.mar}" ${K(6)}/><path d="M20 20 L220 23 L217 62 L23 59Z" fill="none" stroke="${P.papel}" stroke-width="3"/>
  <text x="120" y="54" text-anchor="middle" font-family="Lilita One, sans-serif" font-size="30" fill="${P.papel}" letter-spacing="3">${txt}</text>`);
const estacao = () => svg("0 0 640 230", `
  <path d="M20 70 L620 70 L620 228 L20 228Z" fill="${P.pedra}" ${K(6)}/>
  ${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${30 + i*86} 98 L${86 + i*86} 98" stroke="${T}" stroke-width="3" opacity=".35"/>`).join("")}
  <path d="M0 72 L640 72 L612 20 L28 20Z" fill="${P.tijolo}" ${K(6)}/>
  <path d="M0 72 ${Array.from({length: 16}, (_, i) => `L${20 + i*40} 92 L${40 + i*40} 72`).join(" ")} L640 72" fill="${P.papel}" ${K(4)}/>
  ${[60, 200, 420, 540].map(x => `<path d="M${x} 112 L${x + 60} 112 L${x + 60} 176 L${x} 176Z" fill="${P.amarelo}" ${K(5)}/><path d="M${x + 30} 112 L${x + 30} 176 M${x} 144 L${x + 60} 144" fill="none" ${K(4)}/>`).join("")}
  <path d="M290 110 Q320 84 350 110 L350 228 L290 228Z" fill="${P.marrom}" ${K(5)}/><circle cx="338" cy="172" r="4" fill="${P.amarelo}"/>
  <path d="M120 20 L120 4 L150 4 L150 20" fill="${P.pedra}" ${K(4)}/>`);
const nuvem = (s = 1, cor = P.papel) => svg("0 0 200 100", `<path d="${blob(100, 54, 88, 38, 18, .28, s)}" fill="${cor}" ${K(5)}/>`);
const sonho = () => svg("0 0 640 260", `
  <path d="${blob(320, 128, 300, 118, 26, .16, 4)}" fill="${P.papel}" ${K(7)}/>
  <path d="M60 200 L580 200 L560 228 Q320 250 80 228Z" fill="${P.mar}" ${K(5)}/>
  <path d="M110 214 Q130 206 150 214 M300 222 Q320 214 340 222 M470 214 Q490 206 510 214" fill="none" stroke="${P.magia}" stroke-width="4" stroke-linecap="round"/>
  <path d="M190 200 L190 120 L214 120 L214 96 L236 96 L236 70 L254 46 L272 70 L272 96 L296 96 L296 60 L318 30 L340 60 L340 96 L366 96 L366 70 L384 46 L402 70 L402 120 L428 120 L428 200Z" fill="${P.verde}" ${K(6)}/>
  ${[[254, 46], [318, 30], [384, 46]].map(([x, y]) => `<path d="M${x} ${y} L${x} ${y - 30} L${x + 26} ${y - 22} L${x} ${y - 14}" fill="${P.tijolo}" ${K(4)}/>`).join("")}
  ${[[232, 140], [300, 120], [360, 140], [300, 160]].map(([x, y]) => `<path d="M${x} ${y} L${x + 14} ${y} L${x + 14} ${y + 22} L${x} ${y + 22}Z" fill="${P.amarelo}" ${K(3.5)}/>`).join("")}
  <path d="M296 200 L296 172 Q318 152 340 172 L340 200Z" fill="${P.marrom}" ${K(4)}/>`);
const coroa = () => svg("0 0 70 48", `<path d="M6 44 L4 12 L18 26 L26 4 L35 22 L44 4 L52 26 L66 12 L64 44Z" fill="${P.amarelo}" ${K(4.5)}/>
  <circle cx="35" cy="34" r="5" fill="${P.tijolo}" ${K(3)}/><circle cx="18" cy="36" r="3.5" fill="${P.magia}" ${K(2.5)}/><circle cx="52" cy="36" r="3.5" fill="${P.magia}" ${K(2.5)}/>`);
const espiral = () => svg("0 0 200 200", `<path d="M100 100 m0 -6 a6 6 0 1 1 -6 6 a14 14 0 1 1 14 14 a26 26 0 1 1 -26 -26 a40 40 0 1 1 40 40 a56 56 0 1 1 -56 -56 a74 74 0 1 1 74 74"
  fill="none" stroke="${P.magia}" stroke-width="9" stroke-linecap="round"/><path d="M100 100 m0 -6 a6 6 0 1 1 -6 6 a14 14 0 1 1 14 14 a26 26 0 1 1 -26 -26 a40 40 0 1 1 40 40 a56 56 0 1 1 -56 -56 a74 74 0 1 1 74 74"
  fill="none" stroke="${T}" stroke-width="2.5" stroke-linecap="round"/>`);
const brilho = () => svg("0 0 60 60", `<path d="M30 2 L36 24 L58 30 L36 36 L30 58 L24 36 L2 30 L24 24Z" fill="${P.magia}" ${K(3.5)}/>`);
const pinheiro = s => svg("0 0 170 380", `<path d="M76 380 L78 250 L92 250 L94 380Z" fill="${P.marrom}" ${K(5)}/>
  <path d="M85 4 L128 84 L110 84 L148 160 L126 160 L164 250 L6 250 L44 160 L22 160 L60 84 L42 84Z" fill="${s % 2 ? P.verde : "#2f5838"}" ${K(6)}/>
  <path d="M60 120 L84 112 M96 190 L124 180 M40 224 L66 214" stroke="${T}" stroke-width="4" stroke-linecap="round" opacity=".55"/>`);
const folhosa = s => svg("0 0 200 380", `<path d="M90 380 L94 230 L70 170 L84 166 L100 210 L118 150 L132 156 L110 236 L112 380Z" fill="${P.marrom}" ${K(5)}/>
  <path d="${blob(100, 120, 92, 96, 20, .22, s)}" fill="${P.verde}" ${K(6)}/><path d="${blob(76, 96, 36, 30, 10, .3, s + 3)}" fill="#5a8a56" opacity=".9"/>`);
const bosqueFundo = () => svg("0 0 640 240", `<path d="M0 240 L0 90 ${Array.from({length: 17}, (_, i) => `L${i*40 + 20} ${30 + (i*37 % 50)} L${i*40 + 40} 90`).join(" ")} L640 240Z" fill="#2a4a33" ${K(6)}/>
  ${Array.from({length: 12}, (_, i) => `<path d="M${30 + i*52} 240 L${36 + i*52} 120 L${50 + i*52} 120 L${54 + i*52} 240Z" fill="${T}" opacity=".7"/>`).join("")}`);
const marFundo = () => svg("0 0 640 220", `<circle cx="500" cy="70" r="46" fill="${P.amarelo}" ${K(6)}/>
  ${Array.from({length: 10}, (_, i) => { const a = i/10*Math.PI*2; return `<path d="M${500 + Math.cos(a)*60} ${70 + Math.sin(a)*60} L${500 + Math.cos(a)*82} ${70 + Math.sin(a)*82}" ${K(6)}/>` }).join("")}
  <path d="M0 130 L640 130 L640 220 L0 220Z" fill="${P.mar}" ${K(6)}/>
  <path d="M60 128 Q100 100 150 124 Q180 110 210 128Z" fill="${P.verde}" ${K(4)}/>
  ${[150, 175, 200].map((y, j) => `<path d="M${10 + j*30} ${y} ${Array.from({length: 9}, (_, i) => `q 18 -10 36 0 q 18 10 36 0`).join(" ")}" fill="none" stroke="${P.magia}" stroke-width="4" stroke-linecap="round"/>`).join("")}`);
const onda = () => svg("0 0 320 70", `<path d="M0 26 ${Array.from({length: 8}, () => `q 20 -22 40 0`).join(" ")} L320 70 L0 70Z" fill="${P.mar}" ${K(5)}/>
  <path d="M8 34 ${Array.from({length: 7}, () => `q 20 -14 40 0`).join(" ")}" fill="none" stroke="${P.magia}" stroke-width="4" stroke-linecap="round"/>`);
const rocha = s => svg("0 0 160 100", `<path d="${blob(80, 62, 74, 40, 9, .14, s)}" fill="${P.pedra}" ${K(5)}/><path d="M50 50 L80 40 M90 70 L120 62" stroke="${T}" stroke-width="3" stroke-linecap="round" opacity=".5"/>`);
const caranguejo = () => svg("0 0 140 100", `<path d="M30 70 L8 92 M40 76 L26 98 M110 70 L132 92 M100 76 L114 98" fill="none" ${K(5)}/>
  <path d="M34 34 L18 8 M106 34 L122 8" fill="none" ${K(5)}/><path d="M6 14 L20 0 L32 12 L20 22Z M134 14 L120 0 L108 12 L120 22Z" fill="${P.tijolo}" ${K(4)}/>
  <path d="${blob(70, 62, 46, 26, 12, .1, 3)}" fill="${P.tijolo}" ${K(5)}/><path d="M56 36 L56 46 M84 36 L84 46" ${K(4)}/><circle cx="56" cy="32" r="7" fill="${P.papel}" ${K(3)}/><circle cx="84" cy="32" r="7" fill="${P.papel}" ${K(3)}/>
  <circle cx="57" cy="33" r="3" fill="${T}"/><circle cx="83" cy="33" r="3" fill="${T}"/><path d="M60 68 Q70 76 80 68" fill="none" ${K(3.5)}/>`);
const concha = () => svg("0 0 60 50", `<path d="M30 46 L6 20 Q30 -6 54 20Z" fill="${P.papel}" ${K(4)}/><path d="M30 46 L20 12 M30 46 L30 6 M30 46 L40 12" fill="none" ${K(2.5)}/>`);
const gaivota = () => svg("0 0 120 50", `<path d="M4 20 Q30 0 60 26 Q90 0 116 20 Q90 12 60 38 Q30 12 4 20Z" fill="${P.papel}" ${K(4.5)}/>`);
const ilhaFundo = () => svg("0 0 640 230", `<path d="M0 120 L80 60 L150 100 L240 40 L330 96 L420 50 L520 104 L640 70 L640 160 L0 160Z" fill="${P.pedra}" ${K(6)}/>
  <path d="M0 160 Q120 110 250 150 Q380 120 520 150 Q590 136 640 150 L640 180 L0 180Z" fill="${P.verde}" ${K(6)}/>
  ${[60, 140, 330, 480, 560].map(x => `<path d="M${x} 150 L${x + 12} 116 L${x + 24} 150Z" fill="#2a4a33" ${K(4)}/>`).join("")}
  <path d="M0 180 L640 180 L640 230 L0 230Z" fill="${P.mar}" ${K(6)}/>
  <path d="M40 200 q 18 -10 36 0 M200 208 q 18 -10 36 0 M380 198 q 18 -10 36 0 M540 206 q 18 -10 36 0" fill="none" stroke="${P.magia}" stroke-width="4" stroke-linecap="round"/>`);
const riacho = () => svg("0 0 220 320", `<path d="M120 0 C60 60 170 110 100 170 C40 220 130 270 90 320 L150 320 C190 270 100 220 160 170 C230 110 120 60 180 0Z" fill="${P.magia}" ${K(5)}/>
  <path d="M140 40 l14 -6 M120 200 l14 -6 M120 280 l14 -6" stroke="${P.papel}" stroke-width="4" stroke-linecap="round"/>`);
const macieira = (s, comMacas = false) => svg("0 0 220 340", `<path d="M98 340 L102 200 L76 150 L92 146 L110 180 L128 130 L144 136 L122 206 L124 340Z" fill="${P.marrom}" ${K(5)}/>
  <path d="${blob(110, 110, 104, 92, 22, .2, s)}" fill="${P.verde}" ${K(6)}/><path d="${blob(80, 84, 40, 30, 10, .3, s + 5)}" fill="#5a8a56"/>
  ${(comMacas ? [[60, 130], [150, 90], [130, 160], [90, 60], [170, 140]] : []).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${P.tijolo}" ${K(3.5)}/>`).join("")}`);
const maca = () => svg("0 0 50 54", `<path d="M25 14 C10 4 0 20 4 34 C8 50 20 54 25 48 C30 54 42 50 46 34 C50 20 40 4 25 14Z" fill="${P.tijolo}" ${K(4)}/>
  <path d="M25 14 L28 2" ${K(4)}/><path d="M28 8 Q40 0 44 8 Q36 14 28 8Z" fill="${P.verde}" ${K(3)}/><path d="M12 24 Q14 18 20 18" fill="none" stroke="${P.papel}" stroke-width="3.5" stroke-linecap="round"/>`);
const muro = () => svg("0 0 640 250", `<path d="M0 30 L60 18 L90 34 L150 20 L640 26 L640 250 L0 250Z" fill="${P.pedra}" ${K(6)}/>
  ${Array.from({length: 6}, (_, r) => Array.from({length: 9}, (_, c) => `<path d="M${(c*76 + (r % 2)*38) % 640} ${56 + r*32} l70 0" stroke="${T}" stroke-width="3" opacity=".35"/>`).join("")).join("")}
  <path d="M250 250 L250 120 Q320 40 390 120 L390 250Z" fill="#2a4a33" ${K(7)}/><path d="M270 250 L270 130 Q320 70 370 130 L370 250Z" fill="${P.verde}"/>
  ${[[40, 60], [130, 90], [470, 70], [560, 120], [600, 60], [80, 170]].map(([x, y], i) => `<path d="${blob(x, y, 40, 30, 12, .35, i + 20)}" fill="${P.verde}" ${K(4)}/>`).join("")}`);
const hera = () => svg("0 0 160 220", `${Array.from({length: 6}, (_, i) => { const x = 14 + i*26; return `<path d="M${x} 0 Q${x + 8} 60 ${x - 4} 120 T${x + 2} 216" fill="none" stroke="#2a4a33" stroke-width="6"/>` +
  Array.from({length: 7}, (_, j) => `<path d="M${x - 2 + (j % 2 ? 10 : -10)} ${14 + j*30} l-9 -8 l9 -9 l9 9Z" fill="${j % 3 ? P.verde : "#5a8a56"}" ${K(3)}/>`).join("") }).join("")}
  <path d="M0 4 L160 4" ${K(7)}/>`);
const coluna = (alt, s) => svg(`0 0 70 ${alt + 20}`, `<path d="M8 ${alt + 18} L62 ${alt + 18} L58 ${alt} L12 ${alt}Z" fill="${P.pedra}" ${K(5)}/>
  <path d="M16 ${alt} L16 ${30 + s*7} L28 ${18 + s*5} L38 ${34 + s*3} L54 ${14 + s*6} L54 ${alt}Z" fill="${P.papel}" ${K(5)}/>
  <path d="M28 ${alt - 10} L28 ${60} M42 ${alt - 10} L42 ${70}" stroke="${T}" stroke-width="3" opacity=".4"/>`);
const ruina = () => svg("0 0 640 230", `<path d="M0 230 L0 60 L40 60 L40 30 L80 30 L80 70 L120 50 L120 100 L170 100 L170 40 L210 40 L210 90 L250 80 L270 120 L640 120 L640 230Z" fill="${P.pedra}" ${K(6)}/>
  <path d="M420 230 L420 50 L470 30 L500 60 L540 40 L560 80 L600 70 L640 90 L640 230Z" fill="${P.pedra}" ${K(6)}/>
  ${[[60, 110], [180, 130], [470, 100], [560, 130]].map(([x, y]) => `<path d="M${x} ${y + 60} L${x} ${y + 20} Q${x + 18} ${y} ${x + 36} ${y + 20} L${x + 36} ${y + 60}Z" fill="${T}" opacity=".75"/>`).join("")}
  <path d="M0 200 Q160 186 320 200 T640 200 L640 230 L0 230Z" fill="${P.verde}" ${K(5)}/>`);
const margarida = s => svg("0 0 50 80", `<path d="M25 80 Q22 56 26 34" fill="none" stroke="${P.verde}" stroke-width="5"/>
  ${Array.from({length: 8}, (_, i) => { const a = i/8*Math.PI*2 + s; return `<ellipse cx="${25 + Math.cos(a)*11}" cy="${22 + Math.sin(a)*11}" rx="7" ry="4" transform="rotate(${a*180/Math.PI} ${25 + Math.cos(a)*11} ${22 + Math.sin(a)*11})" fill="${P.papel}" ${K(2.5)}/>` }).join("")}
  <circle cx="25" cy="22" r="7" fill="${P.amarelo}" ${K(3)}/>`);
const salao = () => svg("0 0 640 260", `<path d="M0 260 L0 80 L30 60 L60 80 L60 40 L120 20 L170 50 L170 30 L240 30 L240 70 L300 60 L340 90 L400 50 L470 50 L470 20 L540 30 L560 70 L600 50 L640 70 L640 260Z" fill="#4a4a5a" ${K(6)}/>
  ${[60, 200, 360, 500].map(x => `<path d="M${x} 230 L${x} 140 Q${x + 35} 90 ${x + 70} 140 L${x + 70} 230Z" fill="${P.mar}" ${K(5)}/>`).join("")}
  ${[[110, 170], [250, 160], [400, 180], [540, 165], [80, 200], [440, 150]].map(([x, y]) => `<path d="M${x} ${y - 7} L${x + 2} ${y - 2} L${x + 7} ${y} L${x + 2} ${y + 2} L${x} ${y + 7} L${x - 2} ${y + 2} L${x - 7} ${y} L${x - 2} ${y - 2}Z" fill="${P.amarelo}"/>`).join("")}`);
const estrado = () => svg("0 0 360 80", `<path d="M10 40 L350 40 L340 78 L20 78Z" fill="${P.pedra}" ${K(6)}/><path d="M30 10 L330 10 L350 40 L10 40Z" fill="#c4c0b2" ${K(6)}/>
  <path d="M90 40 L84 78 M180 40 L180 78 M270 40 L276 78" stroke="${T}" stroke-width="3" opacity=".4"/>`);
const lua = () => svg("0 0 120 120", `<circle cx="60" cy="60" r="50" fill="${P.amarelo}" ${K(6)}/><circle cx="44" cy="46" r="8" fill="#e2b33a"/><circle cx="74" cy="76" r="11" fill="#e2b33a"/><circle cx="78" cy="38" r="5" fill="#e2b33a"/>`);
const noite = () => svg("0 0 640 230", `<path d="M0 0 L640 0 L640 230 L0 230Z" fill="${P.mar}" ${K(6)}/>
  ${Array.from({length: 26}, (_, i) => { sem = i*7919 + 104729; rnd(); rnd(); const x = 20 + rnd()*600, y = 14 + rnd()*200, r = 3 + rnd()*5; return `<path d="M${x} ${y - r} L${x + r*.3} ${y - r*.3} L${x + r} ${y} L${x + r*.3} ${y + r*.3} L${x} ${y + r} L${x - r*.3} ${y + r*.3} L${x - r} ${y} L${x - r*.3} ${y - r*.3}Z" fill="${P.amarelo}"/>` }).join("")}
  <circle cx="520" cy="70" r="40" fill="${P.amarelo}" ${K(6)}/><circle cx="540" cy="60" r="34" fill="${P.mar}"/>`);
const titulo = () => svg("0 0 300 70", `<path d="M30 60 L20 20 L50 38 L70 10 L90 38 L120 20 L110 60Z" fill="${P.amarelo}" ${K(5)}/><circle cx="70" cy="46" r="6" fill="${P.tijolo}" ${K(3)}/>
  <path d="M160 64 L240 8 M232 4 L248 18 M170 50 L182 62" fill="none" stroke="${P.pedra}" stroke-width="10" stroke-linecap="round"/><path d="M160 64 L240 8 M232 4 L248 18 M170 50 L182 62" fill="none" ${K(3)}/>`);

/* ---------- utilidades das cenas ---------- */
const txt = (html, o = {}) => Object.assign({txt: html, x: -24, z: 96, w: 46, ang: .86, sombra: false}, o);
const dica = t => `<span class="dica">✋ ${t}</span>`;
const fila = (nomes, x0, dx, z, extra = {}, peca = {}) => nomes.map((n, i) => kid(n, extra, Object.assign({x: x0 + i*dx, z, in: .1 + i*.03}, peca)));

/* ---------- as cenas ---------- */
function cenas(api){
  const {onomatopeia, tom, perto, sobre, onde, sopro} = api;
  const coroaQuem = {}; let macasComidas = 0;
  /* cena 3: coroas que se encaixam na cabeça */
  const encaixaCoroa = (lista) => (p, e) => {
    const k = sobre(e, lista.filter(q => !coroaQuem[q.quem] || coroaQuem[q.quem] === p));
    Object.keys(coroaQuem).forEach(n => { if (coroaQuem[n] === p) delete coroaQuem[n] });
    if (k){ coroaQuem[k.quem] = p; p.ox = k.x + k.ox - p.x; p.oz = k.z + k.oz - p.z + .6; p.lift = k.w*ALT*.9;
      [523, 659, 784].forEach((f, i) => tom(f, .3, "triangle", .05, i*.08)); onomatopeia(["Rei Pedro!", "Rainha Susana!", "Rei Edmundo!", "Rainha Lúcia!"][Object.keys(ELENCO).indexOf(k.quem)], e) }
    else p.lift = 0;
  };
  const kids3 = fila(["pedro", "susana", "edmundo", "lucia"], -20, 13, 62, {rosto: "feliz"});
  /* cena 8: maçãs para as crianças */
  const kids8 = fila(["pedro", "susana", "edmundo", "lucia"], -30, 13, 54, {rosto: "feliz"});
  const comeMaca = (p, e) => { const k = sobre(e, kids8); if (!k) return; p.some = true; macasComidas++;
    tom(392, .12, "square", .03); tom(330, .12, "square", .03, .12); onomatopeia(macasComidas > 5 ? "Que delícia!" : "NHAM!", e) };
  const macas = [[-30, 26, 14], [-22, 30, 20], [-34, 32, 24], [6, 28, 16], [14, 26, 22], [2, 34, 26], [30, 30, 18], [38, 28, 12]]
    .map(([x, z, l], i) => ({svg: maca(), x, z: z + 2, w: 4.6, lift: l, move: true, in: .14 + i*.015, sombra: false, solta: comeMaca, idle: "balanca"}));

  return [
  /* 0 · capa */
  {fundo: P.tinta, dur: 1.5, pecas: [
    {svg: noite(), x: 0, z: 4, w: 94, in: .02, d: .16},
    {titulo: "Príncipe<br>Caspian", fs: 9.5, x: 0, z: 30, w: 70, in: .06, sombra: false, idle: "flutua"},
    {svg: titulo(), x: 0, z: 36, w: 30, in: .1, lift: 23},
    ...fila(["pedro", "susana", "edmundo", "lucia"], -36, 9.5, 66, {rosto: "feliz"}, {w: 7.5}),
    txt(`<p><b>As Crônicas de Nárnia · Livro 4</b></p><p>Capítulo 1 · <b>A ilha</b></p><span class="dica">role devagarinho para baixo ↓</span>`, {x: 22, z: 97, w: 44, in: .12}),
  ]},
  /* 1 · close: o puxão (a gente começa no momento mais estranho) */
  {fundo: P.mar, dur: 1.4, cam: {zoom: 1.05}, pecas: [
    {svg: espiral(), x: 22, z: 30, w: 30, in: .05, idle: "gira", sombra: false},
    {svg: crianca(Object.assign({}, ELENCO.lucia.o, {pose: "puxada", rosto: "espanto", vb: "16 0 150 170"})), x: -6, z: 60, w: 44, in: .08, idle: "treme"},
    {som: "PUXÃO!", fs: 7, x: 26, z: 40, w: 30, in: .2, lift: 26, sombra: false, idle: "pulsa"},
    txt(`<p>Alguma coisa <b>invisível</b> puxou a Lúcia pelo braço. Com força!</p><p>Mas o que era aquilo? Para entender, vamos voltar um pouquinho...</p>`, {x: 24, z: 97, w: 44, in: .25}),
  ]},
  /* 2 · a estação */
  {fundo: P.pedra, dur: 2, pecas: [
    {svg: estacao(), x: 0, z: 6, w: 94, in: .04},
    {svg: relogio(), x: -38, z: 30, w: 7, in: .08, idle: "balanca"},
    {svg: placa("ESTAÇÃO"), x: 34, z: 28, w: 18, in: .1},
    {svg: banco(), x: 0, z: 46, w: 32, in: .12},
    ...fila(["pedro", "susana", "edmundo", "lucia"], -21, 14, 60),
    {svg: mala(P.marrom, P.tijolo), x: -36, z: 76, w: 9, move: true, in: .2},
    {svg: mala(P.tijolo, P.amarelo), x: 34, z: 74, w: 8, move: true, in: .22},
    {svg: mala(P.mar, P.papel), x: 40, z: 84, w: 7, move: true, in: .24},
    txt(`<p>Era uma estação de trem no interior, numa manhã cinzenta. Quatro irmãos esperavam sentados num banco: <b>Pedro</b>, <b>Susana</b>, <b>Edmundo</b> e <b>Lúcia</b>.</p>`, {in: .14, out: .55}),
    txt(`<p>As férias tinham acabado. Eles iam voltar para a escola, e ninguém estava muito feliz.</p>${dica("arraste as malas")}`, {in: .55, out: .92}),
  ]},
  /* 3 · a lembrança de Nárnia */
  {fundo: P.tijolo, dur: 2, pecas: [
    {svg: sonho(), x: 0, z: 8, w: 92, in: .05, idle: "flutua"},
    {svg: nuvem(2), x: -38, z: 30, w: 8, in: .08, lift: 4, sombra: false, idle: "flutua"},
    {svg: nuvem(3), x: -30, z: 36, w: 5, in: .1, lift: 2, sombra: false, idle: "flutua"},
    ...kids3,
    ...[[-42, 80], [-34, 90], [34, 90], [42, 80]].map(([x, z], i) => ({svg: coroa(), x, z, w: 5.6, move: true, in: .2 + i*.03, idle: "balanca", sombra: false, solta: encaixaCoroa(kids3)})),
    txt(`<p>Fazia um ano que eles tinham voltado de <b>Nárnia</b>, o país mágico onde os bichos falam e as árvores dançam.</p>`, {in: .12, out: .52}),
    txt(`<p>Lá, os quatro tinham sido <b>reis e rainhas</b>. Aqui, eram só crianças com saudade.</p>${dica("coloque as coroas nos reis e rainhas")}`, {x: 0, w: 52, in: .52, out: .92}),
  ]},
  /* 4 · o puxão: a estação começa a sumir */
  {fundo: P.tinta, dur: 2, pecas: [
    {svg: estacao(), x: 0, z: 6, w: 94, in: .04, out: .6, sai: "voa", vx: -10, vr: -40},
    {svg: relogio(), x: -38, z: 30, w: 7, in: .06, out: .52, sai: "voa", vx: -20, vr: 200, idle: "treme"},
    {svg: placa("ESTAÇÃO"), x: 34, z: 28, w: 18, in: .06, out: .56, sai: "voa", vx: 20, vr: 160, idle: "treme"},
    {svg: banco(), x: 0, z: 46, w: 32, in: .06, out: .5, sai: "voa", vx: 6, vr: -120, idle: "treme"},
    {svg: espiral(), x: 0, z: 26, w: 34, in: .45, idle: "gira", sombra: false},
    ...["pedro", "susana", "edmundo", "lucia"].map((n, i) => kid(n, {pose: "maos", rosto: "espanto"}, {x: -21 + i*14, z: 62, w: ELENCO[n].w*1.25, in: .1, idle: "treme"})),
    {som: "AI!", fs: 7, x: 24, z: 50, w: 12, in: .16, out: .5, lift: 22, sombra: false},
    {som: "EI!", fs: 6, x: -10, z: 50, w: 12, in: .24, out: .5, lift: 24, sombra: false},
    ...[[-40, 20], [40, 34], [-30, 48], [30, 14], [10, 40]].map(([x, z], i) => ({svg: brilho(), x, z, w: 4, in: .4 + i*.04, lift: 10 + i*3, sombra: false, idle: "pisca"})),
    txt(`<p>— Ai! — gritou Lúcia. — Alguém me puxou!</p><p>— Eu também! — disse Edmundo.</p>`, {in: .12, out: .5}),
    txt(`<p>— Rápido, <b>deem as mãos</b>! — gritou Pedro. Era como se um ímã gigante puxasse os quatro... e a estação começou a sumir!</p>`, {in: .5, out: .92}),
  ]},
  /* 5 · o bosque */
  {fundo: P.verde, dur: 2, pecas: [
    {svg: bosqueFundo(), x: 0, z: 6, w: 94, in: .04},
    ...fila(["pedro", "susana", "edmundo", "lucia"], -14, 9.5, 52, {rosto: "espanto"}),
    ...[[-38, 34, "p"], [-26, 70, "f"], [-6, 74, "p"], [10, 72, "f"], [28, 66, "p"], [40, 40, "f"], [-40, 78, "f"], [36, 82, "p"]].map(([x, z, t], i) =>
      ({svg: t === "p" ? pinheiro(i) : folhosa(i + 3), x, z, w: t === "p" ? 13 : 15, move: true, in: .08 + i*.025, idle: "balanca", limite: [-48, 48, -10, 46]})),
    txt(`<p>E de repente... a estação sumiu! Os trilhos, o banco, as malas: tudo.</p><p>Eles estavam no meio de um <b>bosque</b>, com galhos espetando por todo lado.</p>`, {in: .12, out: .52}),
    txt(`<p>— Vamos sair daqui — disse Pedro, afastando os galhos.</p>${dica("arraste as árvores para abrir caminho")}`, {in: .52, out: .92}),
  ]},
  /* 6 · a praia */
  {fundo: P.amarelo, dur: 2, pecas: [
    {svg: marFundo(), x: 0, z: 5, w: 94, in: .04},
    {svg: onda(), x: -20, z: 22, w: 46, in: .08, idle: "onda", sombra: false},
    {svg: onda(), x: 22, z: 26, w: 46, in: .1, idle: "onda", sombra: false},
    {svg: gaivota(), x: -20, z: 12, w: 8, in: .12, lift: 24, idle: "voa", sombra: false},
    {svg: gaivota(), x: 14, z: 14, w: 6, in: .14, lift: 28, idle: "voa", sombra: false},
    ...["pedro", "susana", "edmundo", "lucia"].map((n, i) => kid(n, {pose: i === 3 ? "aceno" : "normal", rosto: "feliz", descalco: true}, {x: -24 + i*15, z: 36, in: .12 + i*.03, idle: i % 2 ? "flutua" : ""})),
    {svg: onda(), x: -14, z: 42, w: 52, in: .14, idle: "onda", sombra: false},
    {svg: onda(), x: 22, z: 44, w: 46, in: .15, idle: "onda", sombra: false},
    {svg: rocha(1), x: -38, z: 66, w: 14, in: .1},
    {svg: rocha(2), x: 38, z: 60, w: 11, in: .12},
    {svg: caranguejo(), x: 16, z: 76, w: 8, move: true, in: .2, idle: "treme", solta: (p, e) => { onomatopeia("clac clac!", e); tom(1200, .06, "square", .03); tom(1000, .06, "square", .03, .1) }},
    ...[[-14, 82], [4, 88], [30, 86]].map(([x, z]) => ({svg: concha(), x, z, w: 3.6, move: true, in: .22, sombra: false})),
    txt(`<p>Eles saíram do bosque e encontraram uma <b>praia</b> de areia branquinha. O mar era azul e calmo, e não havia ninguém.</p>`, {in: .12, out: .52}),
    txt(`<p>Tiraram os sapatos e as meias e foram brincar na água fresquinha. Que delícia!</p>${dica("arraste o caranguejo e as conchinhas")}`, {in: .52, out: .92}),
  ]},
  /* 7 · é uma ilha! */
  {fundo: P.mar, dur: 2, pecas: [
    {svg: ilhaFundo(), x: 0, z: 5, w: 94, in: .04},
    ...[[-30, 10, 2], [10, 8, 5], [34, 12, 8]].map(([x, z, s]) => ({svg: nuvem(s), x, z, w: 13, lift: 22, move: true, in: .08, sombra: false, idle: "flutua", limite: [-48, 48, -10, 30]})),
    {svg: riacho(), x: 4, z: 52, w: 18, deitado: true, in: .1},
    {svg: rocha(4), x: -28, z: 46, w: 18, in: .1},
    kid("pedro", {pose: "aceno", rosto: "espanto"}, {x: -28, z: 44, in: .2, lift: 5}),
    ...fila(["susana", "edmundo", "lucia"], 18, 11, 70, {rosto: "feliz"}),
    {som: "UMA ILHA!", fs: 5.5, x: -4, z: 40, w: 30, in: .58, out: .92, lift: 30, sombra: false, idle: "pulsa"},
    txt(`<p>Mas logo veio a sede. Eles andaram pela praia até achar um <b>riacho</b> de água doce e geladinha, e beberam até não poder mais.</p>`, {in: .12, out: .52}),
    txt(`<p>Pedro subiu numa pedra, olhou em volta e viu água por todos os lados. Lá longe, do outro lado, havia montanhas.</p><p>— Estamos numa <b>ilha</b>!</p>${dica("arraste as nuvens")}`, {in: .52, out: .92}),
  ]},
  /* 8 · as macieiras */
  {fundo: P.magia, dur: 2, pecas: [
    {svg: ilhaFundo(), x: 0, z: 4, w: 94, in: .04},
    {svg: macieira(1), x: -30, z: 26, w: 24, in: .06},
    {svg: macieira(2), x: 6, z: 24, w: 26, in: .08},
    {svg: macieira(3), x: 34, z: 28, w: 22, in: .1},
    ...macas,
    ...kids8,
    txt(`<p>Depois a fome apertou. E, como mágica, eles encontraram um bosque de <b>macieiras</b> carregadas de maçãs vermelhinhas e docinhas!</p>${dica("arraste as maçãs até as crianças")}`, {in: .12, out: .92, x: 24, w: 46}),
  ]},
  /* 9 · o muro com hera */
  {fundo: P.verde, dur: 2, pecas: [
    {svg: muro(), x: 0, z: 8, w: 94, in: .04},
    {svg: hera(), x: 0, z: 12, w: 22, move: true, in: .12, lift: 2, sombra: false, idle: "balanca", limite: [-46, 46, 0, 20],
      solta: (p, e) => { if (Math.abs(p.ox) > 10 && !p.achou){ p.achou = true; onomatopeia("Um arco!", e); [392, 523, 659, 784].forEach((f, i) => tom(f, .35, "triangle", .04, i*.1)) } }},
    ...fila(["pedro", "susana", "edmundo", "lucia"], -30, 20, 64, {rosto: "espanto"}),
    txt(`<p>Entre as árvores, eles acharam um <b>muro muito velho</b>, todo coberto de hera.</p>`, {in: .12, out: .5}),
    txt(`<p>Lúcia puxou a cortina de hera e encontrou... uma passagem em arco!</p>${dica("puxe a hera para o lado")}`, {in: .5, out: .92}),
  ]},
  /* 10 · o pátio */
  {fundo: P.magia, dur: 2, pecas: [
    {svg: ruina(), x: 0, z: 6, w: 94, in: .04},
    ...[[-40, 30, 160, 1], [-22, 24, 120, 2], [22, 24, 140, 3], [40, 32, 100, 4]].map(([x, z, a, s]) => ({svg: coluna(a, s), x, z, w: 6, in: .08 + s*.02})),
    ...[[-30, 80], [-12, 86], [8, 82], [28, 88], [40, 78], [-40, 88]].map(([x, z], i) => ({svg: margarida(i), x, z, w: 3, in: .2 + i*.015, sombra: false, idle: "balanca"})),
    ...["pedro", "susana", "edmundo", "lucia"].map((n, i) => kid(n, {rosto: i % 2 ? "feliz" : "espanto", pose: i === 1 ? "aceno" : "normal"}, {x: -24 + i*15, z: 56, in: .12 + i*.03, move: true, limite: [-44, 44, 20, 80]})),
    txt(`<p>Do outro lado havia um <b>pátio enorme</b>, cheio de grama e margaridas, com colunas quebradas em volta.</p>`, {in: .12, out: .52}),
    txt(`<p>Parecia que ninguém passava por ali havia centenas de anos.</p>${dica("leve as crianças para explorar o pátio")}`, {in: .52, out: .92}),
  ]},
  /* 11 · o salão: fim */
  {fundo: P.tinta, dur: 2.2, pecas: [
    {svg: salao(), x: 0, z: 6, w: 94, in: .04},
    {svg: lua(), x: 30, z: 8, w: 10, lift: 30, in: .12, sombra: false, move: true, idle: "flutua", limite: [-46, 46, -10, 20]},
    {svg: estrado(), x: 0, z: 34, w: 40, in: .08},
    ...fila(["pedro", "susana", "edmundo", "lucia"], -21, 14, 60, {rosto: "espanto"}),
    txt(`<p>No fundo do pátio havia um degrau largo de pedra, como um palco.</p><p>— Era aqui que ficavam os <b>tronos</b> — sussurrou Susana. — Isto era o salão de um castelo!</p>`, {in: .1, out: .48}),
    txt(`<p>O sol se pôs e a lua apareceu. Os quatro se olharam, com o coração batendo forte.</p><p>Que castelo seria aquele? E quem tinha morado ali, tanto tempo atrás?</p>`, {in: .48, out: .8}),
    txt(`<p><b>Continua no capítulo 2...</b></p><button data-fim>Boa noite 🌙</button>`, {x: 0, w: 34, in: .8, out: 2}),
  ], entra(){
    const b = document.querySelector("#popup [data-fim]"); if (b && !b.ligado){ b.ligado = true; b.onclick = () => { try { localStorage.setItem("agnespad:lido:caspian1", "1"); localStorage.setItem("agnespad:historia:caspian1", "0") } catch(e){} api.fecha() } }
  }},
  ];
}

const mini = N.peca(`<span class="bicho">🏝️</span>`, {x: 0, y: 0, w: 100, e: "fade", c: "emoji"});
N.capitulo({id: "caspian1", curto: "A ilha", popup: true, mini, cenas}, "caspian");
})();
