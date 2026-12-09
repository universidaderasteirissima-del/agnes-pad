"use strict";
/* ============ O Cavalo e seu Menino · Capítulo 1 — pintado ao vivo com p5.brush ============
   Cada folha tem uma tela (<canvas class="pintura">). Quando a folha chega à frente, a cena é pintada
   pincelada por pincelada com a biblioteca p5.brush (versão standalone, vendor/brush.js, licença MIT):
   aquarela que sangra no papel, carvão, lápis, hachuras e spray. Tudo desenhado aqui, sem imagens.
   Brincadeiras de pincel: colorir os personagens com um toque, pintar gaivotas e estrelas com o dedo,
   e pintar Nárnia livremente com uma paleta de cores. */
(function(){
const N = window.Narnia; if (!N) return;
const {peca, tag, botoesFim, ACOES, tom} = N;
const W = 900, H = 900, PAPEL = "#f6efe0";

/* ---------- biblioteca de pincel: carregada só quando o livro 3 abre ---------- */
let pronto = null, tela = null, semWebGL = false;
function carrega(){
  if (!pronto) pronto = new Promise((ok, erro) => {
    if (window.brush) return ok();
    const s = document.createElement("script"); s.src = "vendor/brush.js"; s.onload = ok; s.onerror = erro; document.head.appendChild(s);
  }).then(() => {
    tela = document.createElement("canvas"); tela.width = W; tela.height = H;
    try { brush.load(tela) } catch(e){ semWebGL = true; throw e }
    brush.scaleBrushes(2.4); brush.angleMode(brush.DEGREES);
  });
  return pronto;
}
const espera = ms => new Promise(r => setTimeout(r, ms));
const copia = cv => { const c = cv.getContext("2d"); c.clearRect(0, 0, W, H); c.drawImage(tela, 0, 0) };
/* uma pincelada: sempre volta o pincel ao lugar, mesmo se algo der errado no meio */
function passo(fn){
  brush.push(); brush.translate(-W/2, -H/2);
  try { fn() } catch(e){ console.warn("[pincel]", e.message) }
  finally { brush.pop(); try { brush.render() } catch(e){} }
}
function restaura(cv){ brush.load(tela); brush.clear(PAPEL); passo(() => brush.image(cv, 0, 0, W, H)) }

/* ---------- vocabulário de pintura ---------- */
/* aquarela: uma base de tinta lisa (base = fração da opacidade) + a aguada com borda de pigmento por cima */
function aquarela(cor, op, desenho, bleed = .22, textura = .45, base = .35){
  brush.noStroke(); brush.noHatch();
  if (base > 0){ brush.wash(cor, Math.min(255, op*base)); desenho(); brush.noWash() }
  brush.fill(cor, op); brush.fillBleed(bleed, "out"); brush.fillTexture(textura, .35); desenho(); brush.noFill();
}
const solido = (cor, op, desenho, bleed = .12) => aquarela(cor, op, desenho, bleed, .4, .8);
function traco(nome, cor, peso, desenho){ brush.noFill(); brush.noHatch(); brush.set(nome, cor, peso); desenho(); brush.noStroke() }
function hachura(cor, dist, ang, desenho){ brush.noFill(); brush.noStroke(); brush.hatchStyle("HB", cor, .7); brush.hatch(dist, ang, {rand: .12}); desenho(); brush.noHatch() }
function lavagem(cor, op, desenho){ brush.noStroke(); brush.wash(cor, op); desenho(); brush.noWash() }
const elipse = (cx, cy, rx, ry, n = 28) => Array.from({length: n}, (_, i) => { const a = i/n*Math.PI*2; return [cx + Math.cos(a)*rx, cy + Math.sin(a)*ry] });
function pontinhos(cor, n, x0, y0, x1, y1, r = 3, semente = 1){
  let s = semente; const rnd = () => (s = (s*16807) % 2147483647)/2147483647;
  aquarela(cor, 200, () => { for (let i = 0; i < n; i++) brush.circle(x0 + rnd()*(x1 - x0), y0 + rnd()*(y1 - y0), r*(.5 + rnd()), .2) }, .05, .1, 0);
}

/* pessoa de frente, pés em (x, y). o: {pele, roupa, cabelo, extra(P)} */
function pessoa(x, y, s, o){
  const P = (dx, dy) => [x + dx*s, y + dy*s];
  return [
    () => solido(o.roupa, 170, () => brush.polygon([P(-22, -150), P(22, -150), P(32, -48), P(-32, -48)])),
    () => solido(o.pele, 160, () => brush.circle(...P(0, -176), 21*s, .15), .06),
    () => traco("charcoal", "#2a1a10", 1, () => {
      brush.circle(...P(0, -176), 21*s, .3);
      brush.spline([P(-22, -150), P(-32, -48), P(32, -48), P(22, -150)], .2);
      brush.line(...P(-12, -48), ...P(-15, 0)); brush.line(...P(12, -48), ...P(15, 0));
      brush.spline([P(-22, -146), P(-40, -110), P(-36, -76)], .5); brush.spline([P(22, -146), P(40, -110), P(36, -76)], .5);
      brush.line(...P(-6, -178), ...P(-4, -178)); brush.line(...P(5, -178), ...P(7, -178));
    }),
    () => o.cabelo && solido(o.cabelo, 200, () => brush.polygon([P(-22, -184), P(-14, -200), P(0, -204), P(16, -200), P(23, -184), P(10, -192), P(-8, -192)]), .08),
    () => o.extra && o.extra(P),
  ];
}
/* cavalo de perfil (olhando para a direita), cascos em (x, y). o: {cor, malhado, galope, flip, cavaleiro} */
const CORPO = [[8, -34], [14, -42], [34, -45], [58, -44], [66, -50], [76, -60], [84, -66], [86, -72], [89, -66], [96, -58], [103, -49], [102, -43], [95, -42], [87, -47], [80, -42], [76, -32], [70, -22], [48, -20], [26, -21], [14, -26]];
function cavalo(x, y, s, o = {}){
  const f = o.flip ? -1 : 1, P = (dx, dy) => [x + (dx - 50)*s*f, y + dy*s];
  const pernas = o.galope ? [[[22, -22], [8, -10], [0, -2]], [[30, -21], [22, -8], [14, 0]], [[62, -21], [80, -12], [92, -8]], [[68, -22], [86, -20], [98, -18]]]
                          : [[[20, -22], [19, -10], [20, 0]], [[30, -21], [31, -10], [30, 0]], [[60, -21], [61, -10], [60, 0]], [[68, -22], [69, -10], [68, 0]]];
  return [
    () => solido(o.cor || "#8a5a32", 190, () => brush.polygon(CORPO.map(p => P(...p))), .1),
    () => o.malhado && pontinhos("#f4f0e8", 14, ...P(20, -42), ...P(64, -28), 4*s, 9),
    () => traco("charcoal", "#2a1a10", 1, () => {
      brush.spline(CORPO.concat([CORPO[0]]).map(p => P(...p)), .35);
      pernas.forEach(pp => brush.spline(pp.map(p => P(...p)), .4));
    }),
    () => traco("2B", o.crina || "#3a2214", 1.2, () => {
      for (let i = 0; i < 8; i++) brush.line(...P(66 + i*2.6, -50 - i*2.2), ...P(60 + i*2.6, -46 - i*2.2));
      brush.spline([P(9, -36), P(0, -28), P(-2, -12), P(4, -4)], .6);
      brush.spline([P(10, -34), P(3, -24), P(2, -10)], .6);
    }),
    () => traco("pen", "#1a120c", 1, () => { brush.circle(...P(93, -58), 1.5*s, 0); brush.line(...P(85, -70), ...P(85, -78)); brush.line(...P(88, -68), ...P(90, -76)); brush.line(...P(101, -46), ...P(99, -45)) }),
    () => o.cavaleiro && o.cavaleiro(P),
  ];
}
const shasta = (x, y, s) => pessoa(x, y, s, {pele: "#c98a5a", roupa: "#c9a46a", cabelo: "#2a1a10"});
const arsheesh = (x, y, s) => pessoa(x, y, s, {pele: "#b87a4a", roupa: "#6a4a32", extra: P => {
  aquarela("#9a948a", 170, () => brush.polygon([P(-16, -170), P(16, -170), P(10, -140), P(0, -132), P(-10, -140)]), .05);
  aquarela("#4a3a2a", 190, () => brush.polygon([P(-24, -190), P(0, -222), P(24, -190)]), .05);
}});
const tarcaa = (x, y, s) => pessoa(x, y, s, {pele: "#a8703f", roupa: "#a8302a", extra: P => {
  aquarela("#f4f0e8", 200, () => brush.circle(...P(0, -198), 24*s, .2), .05);
  aquarela("#c9a24a", 200, () => brush.circle(...P(0, -212), 6*s, .1), .02);
  aquarela("#1a120c", 200, () => brush.polygon([P(-14, -168), P(14, -168), P(6, -146), P(-6, -146)]), .03);
  traco("pen", "#d8dce0", 1.3, () => brush.spline([P(30, -70), P(52, -40), P(56, -4)], .6));
}});
/* cavaleiro sentado no lombo (coordenadas do cavalo) */
const cavaleiro = o => P => {
  solido(o.roupa, 200, () => brush.polygon([P(40, -44), P(54, -44), P(52, -68), P(42, -68)]), .08);
  solido(o.pele, 180, () => brush.circle(...P(47, -75), 6.5, .1), .04);
  traco("charcoal", "#2a1a10", 1, () => {
    brush.spline([P(40, -44), P(42, -68), P(52, -68), P(54, -44)], .2); brush.circle(...P(47, -75), 6.5, .3);
    brush.spline([P(46, -44), P(50, -36), P(48, -27)], .5);              /* perna pendurada */
    brush.spline([P(51, -64), P(60, -56), P(68, -54)], .5);              /* braço segurando a crina */
  });
  if (o.turbante){ solido("#f4f0e8", 220, () => brush.circle(...P(47, -81), 7, .2), .03); solido("#c9a24a", 220, () => brush.circle(...P(47, -86), 2, .1), .02) }
  else solido(o.cabelo || "#2a1a10", 220, () => brush.polygon([P(40, -77), P(44, -83), P(50, -84), P(54, -78), P(47, -80)]), .03);
  if (o.espada) traco("pen", "#d8dce0", 1.3, () => brush.spline([P(38, -50), P(30, -40), P(28, -30)], .6));
};
const cavaleiroShasta = cavaleiro({roupa: "#c9a46a", pele: "#c98a5a"});

/* galeria de Nárnia: personagens que se pintam ao toque */
const GALERIA = [
  {nome: "Aslam", x: 450, y: 330, r: 120, esboco: () => traco("charcoal", "#3a2418", 1.1, () => { brush.circle(450, 330, 110, .35); brush.circle(450, 340, 56, .2); brush.line(430, 330, 434, 330); brush.line(466, 330, 470, 330); brush.spline([[438, 360], [450, 368], [462, 360]], .5) }),
   cor: () => { aquarela("#d99a3a", 170, () => brush.circle(450, 330, 112, .35), .35); hachura("#8a5a1a", 7, 40, () => brush.circle(450, 330, 108, .3)); aquarela("#f2c98a", 170, () => brush.circle(450, 340, 54, .15), .1); traco("pen", "#2a1a0a", 1, () => { brush.circle(432, 330, 4, 0); brush.circle(468, 330, 4, 0); brush.polygon([[442, 350], [458, 350], [450, 360]]) }) }},
  {nome: "a Feiticeira Branca", x: 190, y: 380, r: 110, esboco: () => traco("charcoal", "#3a2418", 1.1, () => { brush.polygon([[190, 260], [130, 520], [250, 520]]); brush.circle(190, 246, 22, .2); brush.spline([[170, 226], [176, 206], [186, 222], [194, 202], [202, 222], [210, 206], [212, 226]], 0) }),
   cor: () => { aquarela("#cfe2ee", 190, () => brush.polygon([[190, 262], [128, 522], [252, 522]]), .3); aquarela("#f4f4f8", 170, () => brush.circle(190, 246, 22, .1), .05); traco("marker", "#c9a24a", 1, () => brush.spline([[170, 226], [176, 206], [186, 222], [194, 202], [202, 222], [210, 206], [212, 226]], 0)) }},
  {nome: "o fauno Tumnus", x: 710, y: 400, r: 110, esboco: () => traco("charcoal", "#3a2418", 1.1, () => { brush.arc(710, 300, 70, 180, 360); brush.line(710, 300, 710, 380); brush.circle(710, 352, 18, .2); brush.polygon([[690, 372], [730, 372], [736, 450], [684, 450]]); brush.line(696, 450, 690, 520); brush.line(724, 450, 730, 520) }),
   cor: () => { aquarela("#f0ece4", 150, () => brush.polygon([[640, 300], [710, 236], [780, 300]]), .1); aquarela("#e0a77a", 150, () => brush.polygon([[690, 372], [730, 372], [736, 450], [684, 450]]), .1); aquarela("#c0392b", 200, () => brush.polygon([[688, 372], [732, 372], [728, 386], [692, 386]]), .05); aquarela("#7a4a2a", 190, () => brush.polygon([[684, 450], [736, 450], [734, 520], [686, 520]]), .1) }},
  {nome: "os castores", x: 300, y: 680, r: 100, esboco: () => traco("charcoal", "#3a2418", 1.1, () => { brush.spline(elipse(280, 680, 60, 36).concat([elipse(280, 680, 60, 36)[0]]), .5); brush.circle(336, 650, 22, .2); brush.polygon([[220, 690], [180, 700], [182, 720], [224, 708]]) }),
   cor: () => { aquarela("#8a5a32", 180, () => brush.polygon(elipse(280, 680, 60, 36)), .2); aquarela("#7a4a2a", 190, () => brush.circle(336, 650, 22, .2), .1); aquarela("#3a2a1a", 200, () => brush.polygon([[220, 690], [180, 700], [182, 720], [224, 708]]), .05) }},
  {nome: "os quatro reis", x: 620, y: 680, r: 110, esboco: () => traco("charcoal", "#3a2418", 1.1, () => [0, 1, 2, 3].forEach(i => brush.spline([[540 + i*44, 700], [544 + i*44, 670], [554 + i*44, 684], [562 + i*44, 664], [570 + i*44, 684], [578 + i*44, 670], [580 + i*44, 700]], 0))),
   cor: () => { aquarela("#f2c94a", 210, () => [0, 1, 2, 3].forEach(i => brush.polygon([[540 + i*44, 700], [544 + i*44, 670], [554 + i*44, 684], [562 + i*44, 664], [570 + i*44, 684], [578 + i*44, 670], [580 + i*44, 700]])), .1); pontinhos("#c0392b", 4, 550, 688, 700, 692, 4, 3) }},
];

/* ---------- as cenas ---------- */
const NOTAS = [523, 587, 659, 784, 880, 1046, 1175];
const CENAS = {
  capa: {semente: 11, passos: () => [
    () => aquarela("#f2b65a", 150, () => brush.rect(40, 40, 820, 560), .3),
    () => aquarela("#e8805a", 110, () => brush.rect(40, 40, 820, 260), .35),
    () => aquarela("#8a5aa0", 70, () => brush.rect(40, 40, 820, 120), .3),
    () => aquarela("#fff0b0", 220, () => brush.circle(640, 360, 70, .1), .25),
    () => aquarela("#d9a35a", 170, () => brush.polygon([[40, 600], [260, 520], [520, 590], [860, 520], [860, 860], [40, 860]]), .2),
    () => aquarela("#c08640", 160, () => brush.polygon([[40, 720], [380, 640], [700, 720], [860, 680], [860, 860], [40, 860]]), .2),
    () => hachura("#8a5a2a", 9, 20, () => brush.polygon([[40, 760], [860, 740], [860, 860], [40, 860]])),
    ...cavalo(400, 650, 2.8, {cor: "#3a2418", crina: "#1a0e06", cavaleiro: cavaleiro({roupa: "#2a1a10", pele: "#2a1a10", cabelo: "#1a0e06"})}),
    () => traco("2B", "#3a2418", .9, () => [[200, 200], [260, 170], [300, 230]].forEach(([x, y]) => brush.spline([[x - 18, y - 6], [x, y], [x + 18, y - 6]], .6))),
  ]},
  galeria: {semente: 5, ritmo: 260, passos: () => GALERIA.map(g => g.esboco),
    toque(x, y, cv){
      const g = GALERIA.find(g => Math.hypot(g.x - x, g.y - y) < g.r && !cv["pintou_" + g.nome]);
      if (!g) return null;
      cv["pintou_" + g.nome] = 1; tom(NOTAS[GALERIA.indexOf(g)], .8, "sine", .07);
      return {fn: g.cor, legenda: g.nome};
    }},
  vila: {semente: 21, passos: () => [
    () => aquarela("#bfe0ee", 150, () => brush.rect(40, 40, 820, 420), .3),
    () => aquarela("#3a7ab0", 160, () => brush.polygon([[40, 380], [860, 360], [860, 560], [40, 600]]), .2),
    () => { brush.field("waves"); traco("2B", "#e8f6ff", 1, () => { for (let i = 0; i < 9; i++) brush.flowLine(80 + i*90, 430 + (i % 3)*40, 70, 0) }); brush.noField() },
    () => aquarela("#ecd29a", 180, () => brush.polygon([[40, 560], [860, 520], [860, 860], [40, 860]]), .25),
    () => aquarela("#8a5a32", 180, () => brush.rect(130, 440, 200, 150), .1),
    () => aquarela("#c9a24a", 190, () => brush.polygon([[110, 450], [230, 360], [350, 450]]), .1),
    () => traco("charcoal", "#2a1a10", 1, () => { brush.rect(130, 440, 200, 150); brush.polygon([[110, 450], [230, 360], [350, 450]]); brush.rect(212, 510, 40, 80) }),
    () => aquarela("#6a4a2a", 190, () => brush.polygon([[560, 610], [740, 610], [710, 650], [590, 650]]), .1),
    () => traco("2B", "#3a2418", 1, () => { brush.line(650, 610, 650, 500); brush.spline([[690, 860], [700, 700], [720, 560]], .4) }),
    () => traco("marker", "#3a7a3a", 1.3, () => [[-70, -30], [-50, 10], [0, -60], [50, 10], [70, -30]].forEach(([dx, dy]) => brush.spline([[720, 560], [720 + dx*.6, 560 + dy*.5 - 20], [720 + dx, 560 + dy]], .6))),
    ...shasta(420, 760, .9), ...arsheesh(520, 770, 1.05),
  ]},
  rede: {semente: 31, passos: () => [
    () => aquarela("#cfe6f0", 140, () => brush.rect(40, 40, 820, 360), .3),
    () => aquarela("#8aa05a", 160, () => brush.polygon([[40, 400], [300, 260], [560, 320], [860, 220], [860, 520], [40, 520]]), .25),
    () => traco("2B", "#3a4a2a", .8, () => brush.spline([[300, 260], [420, 230], [560, 320]], .6)),
    () => aquarela("#ecd29a", 170, () => brush.polygon([[40, 520], [860, 480], [860, 860], [40, 860]]), .2),
    () => aquarela("#b8a07a", 120, () => brush.polygon([[140, 620], [700, 600], [740, 820], [100, 840]]), .1),
    () => hachura("#5a4a32", 14, 45, () => brush.polygon([[140, 620], [700, 600], [740, 820], [100, 840]])),
    () => hachura("#5a4a32", 14, -45, () => brush.polygon([[140, 620], [700, 600], [740, 820], [100, 840]])),
    ...shasta(620, 700, 1.1),
  ],
    toque(x, y){
      if (y > 480) return null;
      tom(1400 + Math.random()*400, .2, "sine", .04);
      return {fn: () => traco("2B", "#2a2a2a", 1, () => brush.spline([[x - 30, y - 8], [x - 12, y - 2], [x, y + 6], [x + 12, y - 2], [x + 30, y - 8]], .6))};
    }},
  tarcaa: {semente: 41, passos: () => [
    () => aquarela("#f2d8a0", 150, () => brush.rect(40, 40, 820, 420), .3),
    () => aquarela("#ecd29a", 180, () => brush.polygon([[40, 460], [860, 430], [860, 860], [40, 860]]), .25),
    () => aquarela("#8a5a32", 180, () => brush.rect(60, 420, 170, 160), .1),
    () => aquarela("#c9a24a", 190, () => brush.polygon([[40, 430], [145, 350], [250, 430]]), .1),
    () => traco("charcoal", "#2a1a10", 1, () => { brush.rect(60, 420, 170, 160); brush.polygon([[40, 430], [145, 350], [250, 430]]) }),
    ...cavalo(540, 760, 4.4, {cor: "#9a948c", malhado: true, crina: "#3a3a3a", cavaleiro: cavaleiro({roupa: "#a8302a", pele: "#a8703f", turbante: true, espada: true})}),
    () => pontinhos("#c9a46a", 26, 300, 700, 520, 800, 3, 4),
  ]},
  lua: {semente: 51, passos: () => [
    () => aquarela("#1d2a5a", 210, () => brush.rect(40, 40, 820, 820), .2, .5),
    () => aquarela("#2a4a7a", 150, () => brush.polygon([[40, 520], [860, 500], [860, 860], [40, 860]]), .2),
    () => aquarela("#fff6c8", 230, () => brush.circle(620, 230, 64, .05), .3),
    () => pontinhos("#fff6c8", 30, 60, 60, 840, 420, 2.4, 7),
    () => { brush.field("waves"); traco("2B", "#c8d8f0", 1, () => { for (let i = 0; i < 7; i++) brush.flowLine(560 + (i % 2)*30, 540 + i*30, 120 - i*8, 0) }); brush.noField() },
    () => aquarela("#6a4a2a", 200, () => brush.polygon([[280, 640], [460, 640], [430, 690], [310, 690]]), .05),
    () => aquarela("#f4ecd8", 210, () => brush.circle(370, 628, 20, .3), .05),
    () => traco("charcoal", "#120c08", 1, () => { brush.polygon([[280, 640], [460, 640], [430, 690], [310, 690]]); brush.line(370, 640, 370, 540) }),
  ]},
  estabulo: {semente: 61, passos: () => [
    () => aquarela("#5a3a22", 200, () => brush.rect(40, 40, 820, 820), .2),
    () => aquarela("#ffd27a", 120, () => brush.circle(220, 220, 150, .2), .5),
    () => aquarela("#fff0b0", 220, () => brush.circle(220, 220, 30, .1), .2),
    () => aquarela("#c9a24a", 150, () => brush.polygon([[40, 700], [860, 680], [860, 860], [40, 860]]), .2),
    () => hachura("#8a6a2a", 8, 70, () => brush.polygon([[40, 700], [860, 680], [860, 860], [40, 860]])),
    ...cavalo(560, 760, 5, {cor: "#9a948c", malhado: true, crina: "#3a3a3a"}),
    ...shasta(180, 780, 1.15),
  ]},
  narnia: {semente: 71, passos: () => [
    () => aquarela("#a8d4f0", 160, () => brush.rect(40, 40, 820, 460), .3),
    () => aquarela("#8a7ab0", 150, () => brush.polygon([[40, 420], [200, 250], [330, 380], [480, 210], [640, 360], [760, 260], [860, 340], [860, 500], [40, 500]]), .2),
    () => aquarela("#ffffff", 200, () => [[200, 250], [480, 210], [760, 260]].forEach(([x, y]) => brush.polygon([[x - 30, y + 36], [x, y], [x + 30, y + 36]])), .05),
    () => aquarela("#7ab05a", 170, () => brush.polygon([[40, 520], [300, 440], [560, 500], [860, 430], [860, 860], [40, 860]]), .2),
    () => aquarela("#4f8a3a", 150, () => brush.polygon([[40, 680], [420, 600], [860, 660], [860, 860], [40, 860]]), .2),
    () => traco("marker", "#4a90c8", 1.6, () => brush.spline([[120, 860], [260, 700], [460, 620], [700, 560], [860, 520]], .6)),
    () => aquarela("#2f6a2e", 200, () => [[140, 560], [600, 520], [760, 600], [330, 640]].forEach(([x, y]) => brush.circle(x, y, 30, .3)), .1),
    () => traco("2B", "#3a2a1a", 1, () => [[140, 560], [600, 520], [760, 600], [330, 640]].forEach(([x, y]) => brush.line(x, y + 30, x, y + 64))),
  ]},
  noite: {semente: 81, passos: () => [
    () => aquarela("#14204a", 210, () => brush.rect(40, 40, 820, 820), .2, .5),
    () => aquarela("#fff6c8", 230, () => brush.circle(220, 200, 56, .05), .3),
    () => aquarela("#2a2a3a", 200, () => brush.polygon([[40, 700], [860, 660], [860, 860], [40, 860]]), .15),
    ...cavalo(520, 760, 4.2, {cor: "#7a7470", malhado: true, crina: "#2a2a2a", cavaleiro: cavaleiroShasta}),
  ],
    toque(x, y){
      if (y > 640) return null;
      tom(NOTAS[Math.floor(Math.random()*NOTAS.length)]*1.5, 1.2, "sine", .06);
      return {fn: () => { aquarela("#fff6c8", 230, () => brush.circle(x, y, 7, .1), .3); traco("pen", "#fff6c8", 1, () => { brush.line(x - 18, y, x + 18, y); brush.line(x, y - 18, x, y + 18) }) }};
    }},
  galope: {semente: 91, passos: () => [
    () => aquarela("#1d2a5a", 210, () => brush.rect(40, 40, 820, 520), .2, .5),
    () => aquarela("#fff6c8", 230, () => brush.circle(700, 180, 60, .05), .3),
    () => pontinhos("#fff6c8", 24, 60, 60, 840, 380, 2.4, 17),
    () => aquarela("#2a4a7a", 170, () => brush.polygon([[40, 480], [860, 460], [860, 620], [40, 640]]), .2),
    () => aquarela("#b8a888", 170, () => brush.polygon([[40, 620], [860, 600], [860, 860], [40, 860]]), .2),
    ...cavalo(420, 780, 4.6, {cor: "#8a847c", malhado: true, galope: true, crina: "#2a2a2a", cavaleiro: cavaleiroShasta}),
    () => { brush.field("hand"); traco("2B", "#e8e0d0", 1, () => { for (let i = 0; i < 6; i++) brush.flowLine(160 - i*10, 620 + i*24, 120, 180) }); brush.noField() },
  ]},
};

/* ---------- pintar quando a folha chega ---------- */
let vez = 0;
async function pinta(cv){
  if (!cv || cv.dataset.pintada === "1") return;
  const minha = ++vez;
  try { await carrega() } catch(e){ cv.closest(".peca")?.classList.add("sem-pincel"); return }
  if (minha !== vez) return;
  const cena = CENAS[cv.dataset.cena]; if (!cena) return;
  brush.load(tela); brush.seed(cena.semente); brush.noiseSeed(cena.semente);
  brush.clear(PAPEL); brush.render(); copia(cv);
  for (const p of cena.passos()){
    if (minha !== vez) return;                 /* virou a folha no meio: recomeça quando voltar */
    passo(p); copia(cv);
    await espera(cena.ritmo || 190);
  }
  cv.dataset.pintada = "1";
  cv.closest(".peca")?.classList.add("pintada");
}
window.addEventListener("narnia:folha", e => { const cv = e.detail.folha && e.detail.folha.querySelector("canvas.pintura"); if (cv) pinta(cv) });

/* coordenadas do toque dentro da pintura (a tela usa object-fit: cover) */
function ponto(cv, ev){
  const r = cv.getBoundingClientRect(), k = Math.max(r.width/W, r.height/H);
  return [(ev.clientX - r.left - (r.width - W*k)/2)/k, (ev.clientY - r.top - (r.height - H*k)/2)/k];
}
/* toques e dedo: ligados em cada tela quando o capítulo é montado */
function liga(cv){
  if (cv.dataset.ligada) return; cv.dataset.ligada = "1";
  const cena = CENAS[cv.dataset.cena];
  if (cena && cena.toque) cv.addEventListener("pointerdown", ev => {
    if (cv.dataset.pintada !== "1") return;
    ev.stopPropagation();
    const [x, y] = ponto(cv, ev), r = cena.toque(x, y, cv); if (!r) return;
    vez++; restaura(cv); passo(r.fn); copia(cv);
    if (r.legenda){ const l = cv.closest(".folha").querySelector(".legenda-pincel"); if (l){ l.textContent = r.legenda + "!"; l.classList.remove("vem"); void l.offsetWidth; l.classList.add("vem") } }
  });
  if (cv.dataset.dedo){
    let ult = null, fila = [], raf = 0;
    const pinc = () => { const f = cv.closest(".folha"); return {cor: f.dataset.cor || "#e85a7a", nome: f.dataset.pincel || "marker"} };
    const desenha = () => {
      raf = 0; if (!ult || !fila.length) return;
      const {cor, nome} = pinc(), pts = [ult];
      fila.forEach(p => { const q = pts[pts.length - 1]; if (Math.hypot(p[0] - q[0], p[1] - q[1]) > 3) pts.push(p) });   /* ignora o dedo parado */
      fila = []; if (pts.length < 2) return;
      ult = pts[pts.length - 1];
      passo(() => traco(nome, cor, nome === "marker" ? 1.8 : 1.2, () => brush.spline(pts, .4))); copia(cv);
    };
    cv.addEventListener("pointerdown", ev => {
      if (cv.dataset.pintada !== "1") return;
      ev.preventDefault(); ev.stopPropagation(); cv.setPointerCapture?.(ev.pointerId);
      vez++; restaura(cv); ult = ponto(cv, ev); fila = [];
      tom(330 + Math.random()*200, .3, "sine", .03);
    });
    cv.addEventListener("pointermove", ev => { if (!ult) return; ev.preventDefault(); fila.push(ponto(cv, ev)); if (!raf) raf = requestAnimationFrame(desenha) });
    const solta = () => { if (ult){ desenha(); ult = null } };
    cv.addEventListener("pointerup", solta); cv.addEventListener("pointercancel", solta);
  }
}
window.addEventListener("narnia:folha", e => e.detail.folha?.closest("#livro")?.querySelectorAll("canvas.pintura").forEach(liga));

/* paleta de cores do dedo (página de Nárnia) */
ACOES.paleta = (el, ev, fo) => {
  const b = ev.target.closest("button[data-cor]"); if (!b) return;
  fo.dataset.cor = b.dataset.cor; fo.dataset.pincel = b.dataset.pincel || "marker";
  el.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
  tom(440, .15, "triangle", .05);
};
/* o cavalo fala! */
const FALAS = ["— Mas eu posso falar!", "— Meu nome é Bri!", "— Eu sou um cavalo falante de Nárnia!", "— Psiu! Fale baixo...", "— Nárnia e o Norte!"];
ACOES.bri = (el, ev, fo) => {
  const n = (+el.dataset.n || 0) % FALAS.length; el.dataset.n = n + 1;
  const b = el.querySelector(".fala-bri"); b.textContent = FALAS[n]; b.classList.remove("vem"); void b.offsetWidth; b.classList.add("vem");
  tom(180, .18, "sawtooth", .03); tom(240, .22, "sawtooth", .03, .12);
};
ACOES.galopeSom = el => { for (let k = 0; k < 12; k++) tom(k % 3 === 2 ? 110 : 150, .07, "square", .05, k*.16) };

/* ---------- páginas ---------- */
const tela$ = (cena, extra = "") => peca(`<canvas class="pintura" width="${W}" height="${H}" data-cena="${cena}" ${extra}></canvas>`, {x: 0, y: 0, w: 100, e: "fade", t: 0, z: 1, c: "pintura-peca", s: "height:100%"});
const P = (cena, ps, o = {}) => ({tema: "pincel", cena: tela$(cena, o.dedo ? 'data-dedo="1"' : "") + (o.extra || ""), texto: ps.map(p => p.startsWith("<") ? p : `<p>${p}</p>`).join(""), layout: o.layout || "", final: o.final});
const dica = t => `<div class="dica-toque">🖌️ ${t}</div>`;

const C1 = {id: "cavalo1", curto: "Shasta foge de casa", mini: peca(`<span class="bicho">🐴</span>`, {x: 0, y: 0, w: 100, e: "fade", c: "emoji"}),
  paginas: [
  P("capa", [`<div class="sobre">As Crônicas de Nárnia · Livro 3</div><h1>O Cavalo<br>e seu Menino</h1><div class="cap">Capítulo 1 · Shasta foge de casa</div>`,
    "Esta história aconteceu em Nárnia, na Calormânia e nas terras do meio, no tempo em que Pedro era o Grande Rei de Nárnia.", "Olhe: esta história vai sendo <b>pintada</b> enquanto você lê.", `<div class="dica">role devagarinho para baixo ↓</div>`], {layout: "capa"}),
  P("galeria", ["Lembra deles? <b>Aslam</b>, a <b>Feiticeira Branca</b> (que já tinha sido vencida), o fauno <b>Tumnus</b>, os <b>castores</b> e os <b>quatro reis</b> de Nárnia.", "Mas esta história é sobre outras pessoas: um menino e um cavalo.", dica("toque nos desenhos para pintá-los")],
    {extra: tag("", {x: 30, y: 2, w: 40, r: -2, e: "zoom", t: 1, z: 6, c: "placa legenda-pincel"})}),
  P("vila", ["Bem longe de Nárnia, lá no sul, depois de um deserto enorme, ficava um país quente chamado <b>Calormânia</b>.", "Numa cabana bem pobre, na beira do mar, morava um menino chamado <b>Shasta</b>, com um pescador chamado <b>Arsheesh</b>."]),
  P("rede", ["O Arsheesh não era nada carinhoso. Shasta trabalhava o dia inteiro: consertava as redes, cozinhava, limpava a cabana.", "Às vezes ele olhava para o morro, lá no norte, e pensava: o que será que tem do outro lado?", dica("toque no céu para pintar gaivotas")]),
  P("tarcaa", ["Uma tarde, chegou um estranho num cavalo lindo, malhado, com crina e rabo compridos.", "Era um <b>tarcaã</b>, um grande senhor da Calormânia, com turbante, barba escura, uma capa vermelha e uma espada curva na cintura.", "— Quero passar a noite aqui — disse ele, com cara de quem manda."]),
  P("lua", ["Shasta ficou curioso e escutou a conversa pela parede da cabana. E descobriu um segredo:", "O Arsheesh não era o pai dele! Muito tempo atrás, numa noite de lua, um barquinho tinha chegado à praia... e dentro dele havia um <b>bebê</b>. Era o Shasta.", "E o tarcaã queria <b>comprar</b> o Shasta para ser seu escravo!"]),
  P("estabulo", ["Shasta foi para o estábulo, triste, e ficou conversando com o cavalo do tarcaã, só para desabafar.", "— Queria tanto que você pudesse falar, cavalo...", "E o cavalo respondeu.", dica("toque no cavalo")],
    {extra: peca(`<span class="fala-bri"></span>`, {x: 44, y: 30, w: 52, e: "fade", t: .3, z: 6, a: "bri", c: "bri-zona", s: "height:40%"})}),
  P("narnia", ["— Mas eu posso falar! — disse o cavalo, baixinho. — Meu nome é <b>Bri</b>. Eu sou um cavalo falante de <b>Nárnia</b>!", "Quando era um potrinho, ele tinha sido roubado e trazido para a Calormânia. E sonhava em voltar para casa: para os morros verdes, os rios e as flores de Nárnia.", dica("pinte Nárnia com o dedo: escolha uma cor e desenhe")],
    {dedo: true, extra: peca(`<div class="paleta">${[["#2f8a3a", "marker"], ["#f2c94a", "marker"], ["#e85a7a", "marker"], ["#4a90c8", "marker"], ["#8a5ab0", "marker"]].map(([c, p], i) => `<button data-cor="${c}" data-pincel="${p}" class="${i === 2 ? "on" : ""}" style="background:${c}"></button>`).join("")}</div>`, {x: 2, y: 88, w: 60, e: "zoom", t: .2, z: 7, a: "paleta", c: "paleta-peca"})}),
  P("noite", ["— Vamos fugir juntos, hoje mesmo! — disse Bri. — Para o norte. Para Nárnia!", "Mas o Shasta nunca tinha andado a cavalo. Caiu uma vez, caiu duas vezes, caiu três vezes... e Bri, com paciência, ensinou tudo.", dica("toque no céu para acender estrelas")]),
  P("galope", ["E, debaixo da lua, o menino e o cavalo saíram galopando pela praia, rumo ao norte.", "<p><b>— Nárnia e o Norte!</b> — relinchou Bri.</p>", `<div class="continua">Continua no capítulo 2... (em breve)</div>`, botoesFim("")],
    {final: true, extra: peca("", {x: 10, y: 40, w: 80, e: "fade", t: .2, z: 6, a: "galopeSom", s: "height:50%"})}),
]};
N.capitulo(C1, "cavalo");
})();
