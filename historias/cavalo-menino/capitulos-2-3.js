"use strict";
/* ============ O Cavalo e seu Menino · Capítulos 2 e 3 — pintados ao vivo ============
   Usa o motor de pintura do capítulo 1 (window.NarniaPincel): cada cena é uma pintura clássica em domínio
   público repintada a nanquim e aquarela com o p5.brush (Gérôme, Fromentin, Pasini, Aivazovsky, Géricault,
   Sperling, Falero). Brincadeiras: olhos de leão no escuro, a égua Huin que fala, lama para o disfarce
   e as luzes de Tashbaan. */
(function(){
const N = window.Narnia, Z = window.NarniaPincel; if (!N || !Z) return;
const {peca, tag, botoesFim, ACOES, tom} = N;
const {CENAS, P, dica, solido, traco, aquarela, gaivota, estrela, NOTAS} = Z;
const fundo = (src, recorte, extra = {}) => Object.assign({src: "fundos/" + src, recorte, opFundo: .85, tracos: 22000, limiarTraco: 44}, extra);

/* ---------- efeitos de toque ---------- */
const rugido = () => { tom(70, 1.2, "sawtooth", .07); tom(95, 1, "sawtooth", .05, .05); tom(55, 1.4, "triangle", .06, .1) };
const olhos = (x, y) => () => {
  aquarela("#ffd84a", 120, () => { brush.circle(x - 16, y, 16, .2); brush.circle(x + 16, y, 16, .2) }, .5, .3, 0);
  solido("#ffe68a", 240, () => { brush.polygon([[x - 24, y], [x - 16, y - 6], [x - 8, y], [x - 16, y + 6]]); brush.polygon([[x + 8, y], [x + 16, y - 6], [x + 24, y], [x + 16, y + 6]]) });
  solido("#120c08", 250, () => { brush.rect(x - 17, y - 5, 2, 10); brush.rect(x + 15, y - 5, 2, 10) });
};
const janela = (x, y) => () => {
  aquarela("#ffd27a", 110, () => brush.circle(x, y, 22, .2), .5, .3, 0);
  solido("#ffe9a8", 240, () => brush.rect(x - 5, y - 8, 10, 14));
};

/* ---------- cenas do capítulo 2 ---------- */
Object.assign(CENAS, {
  c2capa: {semente: 201, fundo: fundo("caravana.jpg", [.35, 0, .95, 1])},
  c2viagem: {semente: 202, fundo: fundo("viagem.jpg", [0, 0, 1, 1])},
  c2bri: {semente: 203, fundo: fundo("bri-cabeca.jpg", [0, 0, 1, 1], {limiarTraco: 38})},
  c2costa: {semente: 204, fundo: fundo("costa.jpg", [.25, 0, .9, 1]),
    toque(x, y){ if (y > 420) return null; tom(1400 + Math.random()*400, .2, "sine", .04); return {fn: () => gaivota(x, y)} }},
  c2leoes: {semente: 205, fundo: fundo("noite.jpg", [0, .15, .55, 1], {tinta: "#0e1424"}),
    passos: () => [() => aquarela("#0e1430", 140, () => brush.rect(0, 0, 900, 900), .2, .3, .35)],
    toque(x, y){ rugido(); return {fn: olhos(x, y)} }},
  c2fuga: {semente: 206, fundo: fundo("fuga.jpg", [.1, 0, .65, 1])},
  c2outro: {semente: 207, fundo: fundo("fuga.jpg", [.62, .3, 1, 1])},
  c2mar: {semente: 208, fundo: fundo("mar.jpg", [.2, 0, .9, 1], {tracos: 18000})},
  c2huin: {semente: 209, fundo: fundo("huin.jpg", [0, 0, 1, 1], {limiarTraco: 36})},
  c2aravis: {semente: 210, fundo: fundo("aravis.jpg", [0, 0, 1, .82], {limiarTraco: 36, tracos: 24000})},
});

/* ---------- cenas do capítulo 3 ---------- */
Object.assign(CENAS, {
  c3capa: {semente: 301, fundo: fundo("tashbaan-sol.jpg", [.35, 0, 1, 1])},
  c3aravis: {semente: 302, fundo: fundo("aravis.jpg", [.05, 0, .95, .62], {limiarTraco: 36, tracos: 24000})},
  c3palacio: {semente: 303, fundo: fundo("rua.jpg", [0, 0, 1, .85])},
  c3huin: {semente: 304, fundo: fundo("huin.jpg", [0, .05, 1, 1], {limiarTraco: 36})},
  c3noite: {semente: 305, fundo: fundo("noite.jpg", [.4, 0, 1, .7], {tinta: "#0e1424"}),
    passos: () => [() => aquarela("#fff6c8", 220, () => brush.circle(620, 150, 44, .05), .4, .3, .5)],
    toque(x, y){ if (y > 520) return null; tom(NOTAS[Math.floor(Math.random()*NOTAS.length)]*1.5, 1.2, "sine", .06); return {fn: () => estrela(x, y)} }},
  c3juntos: {semente: 306, fundo: fundo("caravana.jpg", [.4, .1, .9, 1])},
  c3porto: {semente: 307, fundo: fundo("tashbaan-porto.jpg", [0, 0, .7, 1])},
  c3bazar: {semente: 308, fundo: fundo("bazar.jpg", [0, 0, 1, 1])},
  c3luzes: {semente: 309, fundo: fundo("tashbaan-sol.jpg", [.3, 0, .95, 1]),
    passos: () => [() => aquarela("#1d2a5a", 110, () => brush.rect(0, 0, 900, 900), .2, .3, .3)],
    toque(x, y){ tom(NOTAS[Math.floor(Math.random()*NOTAS.length)], .9, "triangle", .05); return {fn: janela(x, y)} }},
  c3mercado: {semente: 310, fundo: fundo("mercado.jpg", [0, 0, 1, 1], {tracos: 24000})},
});

/* ---------- falas ---------- */
const FALAS_HUIN = ["— É verdade, eu também falo!", "— Meu nome é Huin.", "— Eu também sou de Nárnia!", "— Nárnia e o Norte!"];
ACOES.huin = el => {
  const n = (+el.dataset.n || 0) % FALAS_HUIN.length; el.dataset.n = n + 1;
  const b = el.querySelector(".fala-bri"); b.textContent = FALAS_HUIN[n]; b.classList.remove("vem"); void b.offsetWidth; b.classList.add("vem");
  tom(300, .2, "triangle", .04); tom(380, .25, "triangle", .04, .12);
};
const FALAS_BRI = ["— Na Nárnia, os rios cantam!", "— Lá, ninguém é escravo de ninguém.", "— E os cavalos são livres!", "— Nárnia e o Norte!"];
ACOES.briConta = el => {
  const n = (+el.dataset.n || 0) % FALAS_BRI.length; el.dataset.n = n + 1;
  const b = el.querySelector(".fala-bri"); b.textContent = FALAS_BRI[n]; b.classList.remove("vem"); void b.offsetWidth; b.classList.add("vem");
  tom(180, .18, "sawtooth", .03); tom(240, .22, "sawtooth", .03, .12);
};
const falaZona = (acao, o = {}) => peca(`<span class="fala-bri"></span>`, Object.assign({x: 20, y: 30, w: 70, e: "fade", t: .3, z: 6, a: acao, c: "bri-zona", s: "height:44%"}, o));
const capa = (n, nome, resumo) => [`<div class="sobre">As Crônicas de Nárnia · Livro 3</div><h1>O Cavalo<br>e seu Menino</h1><div class="cap">Capítulo ${n} · ${nome}</div>`, ...resumo, `<div class="dica">role devagarinho para baixo ↓</div>`];
const fim = (ps, prox, extra) => [...ps, `<div class="continua">${extra || "Continua no próximo capítulo..."}</div>`, botoesFim(prox)];

/* ---------- Capítulo 2: Uma aventura no caminho ---------- */
const C2 = {id: "cavalo2", curto: "Os leões na noite", mini: peca(`<span class="bicho">🦁</span>`, {x: 0, y: 0, w: 100, e: "fade", c: "emoji"}),
  paginas: [
  P("c2capa", capa(2, "Os leões na noite", ["Shasta e Bri fugiram debaixo da lua, rumo ao norte. Agora começa a longa viagem para Nárnia."]), {layout: "capa"}),
  P("c2viagem", ["Durante muitos dias, Shasta e Bri viajaram pela beira do mar, sempre para o norte.", "Eles fugiam das cidades e das estradas, para ninguém desconfiar de um menino pobre num cavalo tão bonito. Dormiam ao ar livre, debaixo das estrelas."]),
  P("c2bri", ["Bri ensinava o Shasta a cavalgar de verdade: a sentar direito, a não puxar as rédeas, a acompanhar o galope.", "E, enquanto andavam, contava histórias de Nárnia.", dica("toque no Bri para ouvir as histórias")],
    {extra: falaZona("briConta", {x: 10, y: 6, w: 80})}),
  P("c2costa", ["Shasta comia tudo o que podia: peixe, frutas, pão que comprava nas vilas. E Bri comia o capim das dunas.", "Às vezes, Shasta ficava olhando as gaivotas e pensando: como será que é Nárnia?", dica("toque no céu para pintar gaivotas")]),
  P("c2leoes", ["Uma noite, estavam atravessando uma planície escura quando ouviram um som de arrepiar: um <b>rugido</b>!", "Era um leão. E parecia que havia mais de um, escondido no escuro...", dica("toque no escuro para ver os olhos dos leões")]),
  P("c2fuga", ["— Segure-se! — gritou Bri. E saiu em disparada, mais rápido do que nunca.", "Shasta se agarrou à crina com toda a força. O vento zunia nas orelhas, a areia voava..."]),
  P("c2outro", ["E de repente Shasta percebeu: não estavam sozinhos! Bem ao lado deles galopava <b>outro cavalo</b>, com outro cavaleiro nas costas.", "Os leões estavam empurrando os dois cavalos para o mesmo lado."]),
  P("c2mar", ["Os dois cavalos correram até a beira do mar e pularam na água, fugindo dos leões.", "Lá atrás, o rugido foi ficando mais longe, mais longe... até sumir."]),
  P("c2huin", ["Na água, ofegante, o outro cavalo falou, com uma voz de moça:", "<p><b>— Ufa! Que susto!</b></p>", "Era uma égua falante, assim como Bri!", dica("toque na égua")], {extra: falaZona("huin", {x: 6, y: 4, w: 80})}),
  P("c2aravis", fim(["E quem estava montado nela? Não era um soldado, nem um homem. Era uma <b>menina</b>, mais ou menos da idade do Shasta, com roupas de seda e um olhar corajoso.", "— Meu nome é <b>Aravis</b> — disse ela. — E a minha égua se chama <b>Huin</b>."], "cavalo3")),
]};

/* ---------- Capítulo 3: Nos portões de Tashbaan ---------- */
const C3 = {id: "cavalo3", curto: "Os portões de Tashbaan", mini: peca(`<span class="bicho">🕌</span>`, {x: 0, y: 0, w: 100, e: "fade", c: "emoji"}),
  paginas: [
  P("c3capa", capa(3, "Os portões de Tashbaan", ["Shasta e Bri encontraram Aravis e sua égua falante, Huin. Mas quem era aquela menina?"]), {layout: "capa"}),
  P("c3aravis", ["Naquela noite, perto de uma fogueira, Aravis contou a sua história.", "Ela era uma <b>tarcaína</b>, a filha de um grande senhor da Calormânia. Morava num palácio, tinha roupas de seda e criados."]),
  P("c3palacio", ["Mas o pai dela tinha decidido casá-la com um homem muito velho e muito rico, chamado <b>Ahoshta</b>, o grão-vizir.", "Aravis não queria. Ela ficou tão triste, tão triste, que achou que não havia mais saída."]),
  P("c3huin", ["Foi aí que a égua Huin falou com ela pela primeira vez: — Minha senhora, não desista! Fuja comigo para Nárnia, onde ninguém obriga uma menina a se casar.", "Aravis nem acreditou: a sua égua sabia falar!"]),
  P("c3noite", ["Então elas fizeram um plano. Aravis disse que ia passar uns dias no bosque, e numa noite sem nuvens fugiu com a Huin, galopando para o norte.", dica("toque no céu para acender estrelas")]),
  P("c3juntos", ["No começo, Aravis e Shasta não se deram muito bem: ela era orgulhosa, e ele, um menino pobre de pescador.", "Mas os cavalos decidiram: — Vamos viajar juntos. Os quatro. É mais seguro."]),
  P("c3porto", ["Só havia um problema: no caminho para o norte ficava <b>Tashbaan</b>, a capital da Calormânia.", "Uma cidade enorme, num morro cheio de palácios e jardins, com milhares de pessoas, soldados e o próprio rei, o Tisroc."]),
  P("c3bazar", ["Para ninguém reconhecer os cavalos bonitos e a menina rica, eles se disfarçaram: Shasta e Aravis vestiram trapos, e os cavalos foram sujos de lama, para parecerem cavalos de carga.", dica("pinte lama nos cavalos com o dedo")], {dedo: true, cor: "#3e2a16", pincel: "crayon"}),
  P("c3luzes", ["E combinaram: se eles se separassem na cidade, iriam se encontrar do outro lado, nos <b>túmulos dos reis antigos</b>, à beira do deserto.", "Ao anoitecer, as luzes de Tashbaan se acenderam, uma por uma...", dica("toque na cidade para acender as luzes")]),
  P("c3mercado", fim(["De manhã, eles atravessaram a grande ponte e entraram pelos portões de Tashbaan, no meio de uma multidão: vendedores, camelos, carroças, soldados...", "E foi bem ali, no meio daquela confusão, que uma coisa muito inesperada aconteceu com o Shasta."], "cavalo4")),
]};

N.capitulo(C2, "cavalo"); N.capitulo(C3, "cavalo");
/* ajudantes para os próximos capítulos */
Object.assign(Z, {fundo, falaZona, capa, fim, olhos, janela, rugido});
})();
