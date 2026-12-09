"use strict";
/* ============ O Cavalo e seu Menino · Capítulo 1 — pintado ao vivo com p5.brush ============
   Cada folha tem uma tela (<canvas class="pintura">). Quando a folha chega à frente, a cena é pintada
   pincelada por pincelada com a biblioteca p5.brush (versão standalone, vendor/brush.js, licença MIT):
   1) o cenário: uma pintura clássica em domínio público repintada pelo Pintor (pintor.js) como aguada
      de aquarela + desenho a nanquim + hachuras (Aivazovsky, Gérôme, Bierstadt);
   2) os personagens, desenhados à mão aqui com o pincel: Shasta, Bri, Arsheesh e o tarcaã, com rosto,
      roupa com dobras, sombras em hachura; o cavalo com músculos, articulações, crina e cauda em mechas.
   Brincadeiras: colorir a galeria de Nárnia, pintar gaivotas e estrelas, o cavalo que fala,
   e pintar Nárnia com o dedo. */
(function(){
const N = window.Narnia; if (!N) return;
const {peca, tag, botoesFim, ACOES, tom} = N;
const W = 900, H = 900, PAPEL = "#f6efe0", DIR3 = "historias/cavalo-menino/";

/* ---------- biblioteca de pincel e imagens: carregadas só quando o livro 3 abre ---------- */
let pronto = null, tela = null;
const script = src => new Promise((ok, erro) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = erro; document.head.appendChild(s) });
function carrega(){
  if (!pronto) pronto = (window.brush ? Promise.resolve() : script("vendor/brush.js"))
    .then(() => window.Pintor ? null : script(DIR3 + "pintor.js"))
    .then(() => { tela = document.createElement("canvas"); tela.width = W; tela.height = H; brush.load(tela); brush.scaleBrushes(2.4); brush.angleMode(brush.DEGREES) });
  return pronto;
}
const imgs = {};
const imagem = src => imgs[src] || (imgs[src] = new Promise((ok, erro) => { const i = new Image(); i.onload = () => ok(i); i.onerror = erro; i.src = src }));
const espera = ms => new Promise(r => setTimeout(r, ms));
const copia = cv => { const c = cv.getContext("2d"); c.clearRect(0, 0, W, H); c.drawImage(tela, 0, 0) };
/* uma pincelada: sempre volta o pincel ao lugar, mesmo se algo der errado no meio */
function passo(fn){
  brush.push(); brush.translate(-W/2, -H/2);
  try { fn() } catch(e){ console.warn("[pincel]", e.message) }
  finally { brush.pop(); try { brush.render() } catch(e){} }
}
function restaura(cv){ brush.load(tela); brush.clear(PAPEL); passo(() => brush.image(cv, 0, 0, W, H)) }
/* o Pintor calcula ângulos em radianos; o resto do livro usa graus */
const emRadianos = fn => () => { brush.angleMode(brush.RADIANS); try { fn() } finally { brush.angleMode(brush.DEGREES) } };

/* ---------- vocabulário de pintura ---------- */
function aquarela(cor, op, desenho, bleed = .18, textura = .4, base = .4){
  brush.noStroke(); brush.noHatch();
  if (base > 0){ brush.wash(cor, Math.min(255, op*base)); desenho(); brush.noWash() }
  brush.fill(cor, op); brush.fillBleed(bleed, "out"); brush.fillTexture(textura, .35); desenho(); brush.noFill();
}
const solido = (cor, op, desenho, bleed = .08) => aquarela(cor, op, desenho, bleed, .35, .85);
function traco(nome, cor, peso, desenho){ brush.noFill(); brush.noHatch(); brush.set(nome, cor, peso); desenho(); brush.noStroke() }
function hachura(cor, dist, ang, desenho, peso = .7){ brush.noFill(); brush.noStroke(); brush.hatchStyle("HB", cor, peso); brush.hatch(dist, ang, {rand: .15}); desenho(); brush.noHatch() }
const elipse = (cx, cy, rx, ry, n = 32) => Array.from({length: n}, (_, i) => { const a = i/n*Math.PI*2; return [cx + Math.cos(a)*rx, cy + Math.sin(a)*ry] });

/* ---------- a galeria de Nárnia: personagens dos livros 1 e 2, primeiro só a nanquim; o toque pinta a cor ---------- */
const GALERIA = [
  {nome: "Aslam", src: "historias/sobrinho-do-mago/aslam-rosto.webp", caixa: [40, 40, 400, 400]},
  {nome: "a Feiticeira Branca", src: "historias/sobrinho-do-mago/jadis.webp", caixa: [460, 40, 400, 400]},
  {nome: "os castores", src: "historias/leao-feiticeira/castor.webp", caixa: [40, 460, 400, 400]},
  {nome: "os quatro reis", src: "historias/leao-feiticeira/tres.webp", caixa: [460, 460, 400, 400]},
];

/* ---------- as cenas: cada uma é uma pintura clássica repintada a nanquim e aquarela ----------
   Bri é sempre um cavalo árabe cinza; Shasta, um menino de roupa oriental (Alcock Arabian, Agasse, Makovsky). */
const NOTAS = [523, 587, 659, 784, 880, 1046, 1175];
const gaivota = (x, y) => traco("2B", "#2a2a2a", 1.2, () => brush.spline([[x - 32, y - 8], [x - 14, y - 2], [x, y + 6], [x + 14, y - 2], [x + 32, y - 8]], .6));
const estrela = (x, y) => { solido("#fff6c8", 240, () => brush.circle(x, y, 6, .1)); traco("pen", "#fff6c8", 1, () => { brush.line(x - 18, y, x + 18, y); brush.line(x, y - 18, x, y + 18); brush.line(x - 8, y - 8, x + 8, y + 8); brush.line(x - 8, y + 8, x + 8, y - 8) }) };
const CENAS = {
  capa: {semente: 11, fundo: {src: "fundos/galope.jpg", recorte: [0, .02, .58, 1], opFundo: .84, tracos: 22000, limiarTraco: 45}},
  galeria: {semente: 5, ritmo: 160, galeria: true},
  vila: {semente: 21, fundo: {src: "fundos/costa.jpg", recorte: [0, .05, .62, 1], opFundo: .8, tracos: 18000},
    toque(x, y){ if (y > 420) return null; tom(1400 + Math.random()*400, .2, "sine", .04); return {fn: () => gaivota(x, y)} }},
  rede: {semente: 31, fundo: {src: "fundos/shasta.jpg", recorte: [0, 0, 1, .9], opFundo: .86, tracos: 22000, limiarTraco: 40}},
  tarcaa: {semente: 41, fundo: {src: "fundos/tarcaa.jpg", recorte: [0, .02, 1, .95], opFundo: .86, tracos: 22000, limiarTraco: 45}},
  lua: {semente: 51, fundo: {src: "fundos/mar.jpg", recorte: [0, 0, .7, 1], opFundo: .85, tracos: 18000}},
  estabulo: {semente: 61, fundo: {src: "fundos/menino-cavalo.jpg", recorte: [0, .12, .8, 1], opFundo: .86, tracos: 24000, limiarTraco: 40}},
  narnia: {semente: 71, fundo: {src: "fundos/narnia.jpg", recorte: [.1, 0, .95, 1], opFundo: .8, tracos: 16000}},
  noite: {semente: 81, fundo: {src: "fundos/bri.jpg", recorte: [.1, 0, .9, 1], opFundo: .86, tracos: 20000, tinta: "#0e1424"},
    passos: () => [() => aquarela("#14204a", 120, () => brush.rect(0, 0, 900, 900), .2, .3, .3), () => aquarela("#fff6c8", 220, () => brush.circle(560, 130, 44, .05), .4, .3, .5)],
    toque(x, y){ if (y > 420) return null; tom(NOTAS[Math.floor(Math.random()*NOTAS.length)]*1.5, 1.2, "sine", .06); return {fn: () => estrela(x, y)} }},
  galope: {semente: 91, fundo: {src: "fundos/galope.jpg", recorte: [0, .12, .44, 1], opFundo: .86, tracos: 24000, limiarTraco: 42},
    passos: () => [() => aquarela("#1d2a5a", 60, () => brush.rect(0, 0, 900, 900), .2, .3, .2), () => aquarela("#fff6c8", 220, () => brush.circle(150, 110, 42, .05), .4, .3, .5)]},
};

/* ---------- pintar quando a folha chega ---------- */
let vez = 0;
async function passosDa(cena){
  const ps = [];
  if (cena.fundo){
    const img = await imagem(DIR3 + cena.fundo.src);
    ps.push(...Pintor.passos(img, W, H, Object.assign({semente: cena.semente}, cena.fundo)).map(emRadianos));
  }
  if (cena.galeria){
    cena.cor = []; cena.tinta = [];
    for (const g of GALERIA){
      const img = await imagem(g.src), r = Pintor.passos(img, W, H, {semente: 3, caixa: g.caixa, partes: true, manchas: false, tracos: 9000, limiarTraco: 45, pesoTraco: 1.1, opFundo: .9});
      cena.cor.push(r.cor.map(emRadianos)); cena.tinta.push(r.tinta.map(emRadianos)); ps.push(...cena.tinta[cena.tinta.length - 1]);
    }
  }
  if (cena.passos) ps.push(...cena.passos());
  return ps;
}
async function pinta(cv){
  if (!cv || cv.dataset.pintada === "1") return;
  const minha = ++vez;
  try { await carrega() } catch(e){ cv.closest(".peca")?.classList.add("sem-pincel"); return }
  if (minha !== vez) return;
  const cena = CENAS[cv.dataset.cena]; if (!cena) return;
  let ps; try { ps = await passosDa(cena) } catch(e){ console.warn("[pincel] cena", e); return }
  if (minha !== vez) return;
  brush.load(tela); brush.seed(cena.semente); brush.noiseSeed(cena.semente);
  brush.clear(PAPEL); brush.render(); copia(cv);
  for (const p of ps){
    if (minha !== vez) return;                 /* virou a folha no meio: recomeça quando voltar */
    passo(p); copia(cv);
    await espera(cena.ritmo || 150);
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
function legenda(cv, txt){ const l = cv.closest(".folha").querySelector(".legenda-pincel"); if (l){ l.textContent = txt; l.classList.remove("vem"); void l.offsetWidth; l.classList.add("vem") } }
/* toques e dedo: ligados em cada tela quando o capítulo é montado */
function liga(cv){
  if (cv.dataset.ligada) return; cv.dataset.ligada = "1";
  const cena = CENAS[cv.dataset.cena];
  if (cena && (cena.toque || cena.galeria)) cv.addEventListener("pointerdown", ev => {
    if (cv.dataset.pintada !== "1") return;
    ev.stopPropagation();
    const [x, y] = ponto(cv, ev);
    if (cena.galeria){
      const k = GALERIA.findIndex(g => x >= g.caixa[0] && x <= g.caixa[0] + g.caixa[2] && y >= g.caixa[1] && y <= g.caixa[1] + g.caixa[3]);
      if (k < 0 || cv["pintou" + k] || !cena.cor) return;
      cv["pintou" + k] = 1; vez++; restaura(cv);
      tom(NOTAS[k], .8, "sine", .07); tom(NOTAS[k]*1.5, .8, "sine", .04, .12);
      cena.cor[k].forEach(fn => passo(fn)); cena.tinta[k].forEach(fn => passo(fn));     /* a cor por baixo, o nanquim de volta por cima */
      copia(cv); legenda(cv, GALERIA[k].nome + "!");
      return;
    }
    const r = cena.toque(x, y, cv); if (!r) return;
    vez++; restaura(cv); passo(r.fn); copia(cv);
  });
  if (cv.dataset.dedo){
    let ult = null, fila = [], raf = 0;
    const pinc = () => { const f = cv.closest(".folha"); return {cor: f.dataset.cor || cv.dataset.cor || "#e85a7a", nome: f.dataset.pincel || cv.dataset.pincel || "marker"} };
    const desenha = () => {
      raf = 0; if (!ult || !fila.length) return;
      const {cor, nome} = pinc(), pts = [ult];
      fila.forEach(p => { const q = pts[pts.length - 1]; if (Math.hypot(p[0] - q[0], p[1] - q[1]) > 3) pts.push(p) });   /* ignora o dedo parado */
      fila = []; if (pts.length < 2) return;
      ult = pts[pts.length - 1];
      passo(() => traco(nome, cor, nome === "marker" ? 2 : nome === "crayon" ? 2.6 : 1.3, () => brush.spline(pts, .4))); copia(cv);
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
const P = (cena, ps, o = {}) => ({tema: "pincel", cena: tela$(cena, (o.dedo ? 'data-dedo="1"' : "") + (o.cor ? ` data-cor="${o.cor}" data-pincel="${o.pincel || "marker"}"` : "")) + (o.extra || ""), texto: ps.map(p => p.startsWith("<") ? p : `<p>${p}</p>`).join(""), layout: o.layout || "", final: o.final});
const dica = t => `<div class="dica-toque">🖌️ ${t}</div>`;

const C1 = {id: "cavalo1", curto: "Shasta foge de casa", mini: peca(`<span class="bicho">🐴</span>`, {x: 0, y: 0, w: 100, e: "fade", c: "emoji"}),
  paginas: [
  P("capa", [`<div class="sobre">As Crônicas de Nárnia · Livro 3</div><h1>O Cavalo<br>e seu Menino</h1><div class="cap">Capítulo 1 · Shasta foge de casa</div>`,
    "Esta história aconteceu em Nárnia, na Calormânia e nas terras do meio, no tempo em que Pedro era o Grande Rei de Nárnia.", "Olhe: esta história vai sendo <b>pintada</b> enquanto você lê.", `<div class="dica">role devagarinho para baixo ↓</div>`], {layout: "capa"}),
  P("galeria", ["Lembra deles? <b>Aslam</b>, a <b>Feiticeira Branca</b> (que já tinha sido vencida), os <b>castores</b> e os reis e rainhas de Nárnia.", "Mas esta história é sobre outras pessoas: um menino e um cavalo.", dica("toque nos desenhos para pintá-los")],
    {extra: tag("", {x: 30, y: 46, w: 40, r: -2, e: "zoom", t: 1, z: 6, c: "placa legenda-pincel"})}),
  P("vila", ["Bem longe de Nárnia, lá no sul, depois de um deserto enorme, ficava um país quente chamado <b>Calormânia</b>.", "Numa cabana bem pobre, na beira do mar, morava um menino chamado <b>Shasta</b>, com um pescador chamado <b>Arsheesh</b>.", dica("toque no céu para pintar gaivotas")]),
  P("rede", ["O Arsheesh não era nada carinhoso. Shasta trabalhava o dia inteiro: consertava as redes, cozinhava, limpava a cabana.", "Às vezes ele olhava para o morro, lá no norte, e pensava: o que será que tem do outro lado?"]),
  P("tarcaa", ["Uma tarde, chegou um estranho num cavalo lindo, malhado, com crina e rabo compridos.", "Era um <b>tarcaã</b>, um grande senhor da Calormânia, com turbante, barba escura, uma capa vermelha e uma espada curva na cintura.", "— Quero passar a noite aqui — disse ele, com cara de quem manda."]),
  P("lua", ["Shasta ficou curioso e escutou a conversa pela parede da cabana. E descobriu um segredo:", "O Arsheesh não era o pai dele! Muito tempo atrás, numa noite de lua, um barquinho tinha chegado à praia... e dentro dele havia um <b>bebê</b>. Era o Shasta.", "E o tarcaã queria <b>comprar</b> o Shasta para ser seu escravo!"]),
  P("estabulo", ["Shasta foi para o estábulo, triste, e ficou conversando com o cavalo do tarcaã, só para desabafar.", "— Queria tanto que você pudesse falar, cavalo...", "E o cavalo respondeu.", dica("toque no cavalo")],
    {extra: peca(`<span class="fala-bri"></span>`, {x: 40, y: 30, w: 56, e: "fade", t: .3, z: 6, a: "bri", c: "bri-zona", s: "height:44%"})}),
  P("narnia", ["— Mas eu posso falar! — disse o cavalo, baixinho. — Meu nome é <b>Bri</b>. Eu sou um cavalo falante de <b>Nárnia</b>!", "Quando era um potrinho, ele tinha sido roubado e trazido para a Calormânia. E sonhava em voltar para casa: para os vales verdes, os rios e as montanhas de Nárnia.", dica("pinte Nárnia com o dedo: escolha uma cor e desenhe")],
    {dedo: true, extra: peca(`<div class="paleta">${[["#2f8a3a", "marker"], ["#f2c94a", "marker"], ["#e85a7a", "marker"], ["#4a90c8", "marker"], ["#8a5ab0", "marker"]].map(([c, p], i) => `<button data-cor="${c}" data-pincel="${p}" class="${i === 2 ? "on" : ""}" style="background:${c}"></button>`).join("")}</div>`, {x: 2, y: 88, w: 60, e: "zoom", t: .2, z: 7, a: "paleta", c: "paleta-peca"})}),
  P("noite", ["— Vamos fugir juntos, hoje mesmo! — disse Bri. — Para o norte. Para Nárnia!", "Mas o Shasta nunca tinha andado a cavalo. Caiu uma vez, caiu duas vezes, caiu três vezes... e Bri, com paciência, ensinou tudo.", dica("toque no alto da pintura para acender estrelas")]),
  P("galope", ["E, debaixo da lua, o menino e o cavalo saíram galopando pela praia, rumo ao norte.", "<p><b>— Nárnia e o Norte!</b> — relinchou Bri.</p>", `<div class="continua">Continua no próximo capítulo...</div>`, botoesFim("cavalo2")],
    {final: true, extra: peca("", {x: 10, y: 40, w: 80, e: "fade", t: .2, z: 6, a: "galopeSom", s: "height:50%"})}),
]};
N.capitulo(C1, "cavalo");
/* o mesmo motor de pintura para os outros capítulos do livro 3 */
window.NarniaPincel = {CENAS, P, dica, aquarela, solido, traco, hachura, gaivota, estrela, NOTAS};
})();
