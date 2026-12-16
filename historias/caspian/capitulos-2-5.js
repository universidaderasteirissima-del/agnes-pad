"use strict";
/* ============ Príncipe Caspian · Capítulos 2 a 5 (livro pop-up a nanquim) ============
   Também define o elenco do livro 4 (window.CasElenco), usado pelos capítulos seguintes. */
(function(){
const N = window.Narnia, Q = window.Nanquim; if (!N || !Q) return;
const {P, gente, ALT_PESSOA, anao, leao, cavalo, texugo, fogueira, F, txt, dica, fundo, fim, capa, som} = Q;

/* ---------- elenco ---------- */
const O = {
  pedro:   {cabelo: "curto", corCabelo: P.tinta, roupa: P.mar, gravata: P.tijolo, meia: P.pedra},
  susana:  {cabelo: "longo", corCabelo: P.marrom, roupa: P.verde, saia: true, meia: P.papel},
  edmundo: {cabelo: "bagunca", corCabelo: P.tinta, roupa: P.pedra, gravata: P.mar, meia: P.marrom},
  lucia:   {cabelo: "bob", corCabelo: P.amarelo, roupa: P.tijolo, saia: true, meia: P.papel},
  caspian: {cabelo: "curto", corCabelo: P.tinta, roupa: P.tijolo, manto: P.mar, meia: P.marrom},
  miraz:   {adulto: true, cabelo: "curto", corCabelo: P.tinta, barba: P.tinta, roupa: P.tinta, manto: P.tijolo, chapeu: "coroa", rosto: "bravo", gordo: true},
  rainha:  {adulto: true, cabelo: "longo", corCabelo: P.tinta, roupa: P.tijolo, saia: true, chapeu: "coroa", meia: P.papel},
  cornelius: {cabelo: "careca", corCabelo: P.pedra, barba: P.papel, barbaLonga: true, roupa: P.mar, chapeu: "ponta", corChapeu: P.mar},
  ama:     {adulto: true, cabelo: "bob", corCabelo: P.pedra, roupa: P.verde, saia: true, meia: P.papel, rosto: "feliz"},
  soldado: {adulto: true, armadura: true, chapeu: "elmo", corChapeu: P.tijolo, roupa: P.tijolo, barba: P.marrom, rosto: "bravo"},
};
const W = {pedro: 15.4, susana: 14.7, edmundo: 13.6, lucia: 12, caspian: 14.6, miraz: 17, rainha: 16, cornelius: 10.5, ama: 15, soldado: 16};
const pp = (nome, extra = {}, peca = {}) => { const o = Object.assign({}, O[nome], extra); return Object.assign({svg: gente(o), w: W[nome], quem: nome, alt: ALT_PESSOA(o)}, peca) };
const irmaos = (x0, dx, z, extra = {}, peca = {}) => ["pedro", "susana", "edmundo", "lucia"].map((n, i) => pp(n, extra, Object.assign({x: x0 + i*dx, z, in: .1 + i*.03}, peca)));
const trumpkin = (peca = {}, o = {}) => Object.assign({svg: anao(Object.assign({barba: P.tijolo, capuz: P.verde}, o)), w: 11, quem: "trumpkin"}, peca);
const nikabrik = (peca = {}) => Object.assign({svg: anao({barba: P.tinta, capuz: P.tinta, roupa: P.pedra, machado: true}), w: 11, quem: "nikabrik"}, peca);
const cacaTrufas = (peca = {}) => Object.assign({svg: texugo(), w: 15, quem: "texugo"}, peca);
const aslam = (peca = {}, o = {}) => Object.assign({svg: leao(o), w: 30, quem: "aslam"}, peca);
window.CasElenco = {O, W, pp, irmaos, trumpkin, nikabrik, cacaTrufas, aslam};

/* ---------- Capítulo 2 · O tesouro antigo ---------- */
function cap2(api){
  const {falas, fala, onomatopeia, tom, sobre} = api;
  const presentes = {};
  const entrega = (quem, nome) => (p, e) => { const k = sobre(e, alvos); if (k && k.quem === quem && !presentes[quem]){ presentes[quem] = 1; p.some = true;
      [523, 659, 784, 1046].forEach((f, i) => tom(f, .4, "triangle", .05, i*.09)); onomatopeia(nome, e) } else if (k) fala("Isso não é meu!", e) };
  const alvos = irmaos(-26, 14, 50, {rosto: "feliz"});
  return [
  {fundo: P.noite, dur: 1.5, pecas: [fundo(F.ruinas()), ...capa(4, "Príncipe<br>Caspian", 2, "O tesouro antigo"), ...irmaos(-36, 10, 66, {}, {w: 9})]},
  {fundo: P.magia, pecas: [fundo(F.ruinas()),
    {svg: Q.folhosa(3), x: -30, z: 24, w: 22, in: .06}, {svg: Q.folhosa(4), x: 30, z: 26, w: 22, in: .08},
    ...irmaos(-22, 14, 56, {rosto: "espanto"}),
    txt(`<p>De manhã, Pedro olhou bem para as macieiras e para as ruínas e ficou pensativo.</p>`, {in: .12, out: .52}),
    txt(`<p>— As árvores estão plantadas em fila, como um pomar. Alguém plantou essas macieiras... há muito, muito tempo.</p>`, {in: .52, out: .92}),
  ]},
  {fundo: P.amarelo, pecas: [fundo(F.ruinas()),
    pp("edmundo", {pose: "aceno", rosto: "espanto"}, {x: -8, z: 50, in: .08}),
    pp("pedro", {}, {x: 14, z: 54, in: .1}), pp("lucia", {rosto: "espanto"}, {x: 28, z: 58, in: .12}),
    {svg: Q.cavaleiro(), x: -28, z: 74, w: 6, move: true, in: .18, idle: "flutua", toque: (p, e) => { onomatopeia("Ouro!", e); tom(1046, .4, "triangle", .05) }},
    txt(`<p>Edmundo achou uma coisinha brilhando na grama: um <b>cavalinho de xadrez</b> de ouro!</p><p>— Eu tinha um igualzinho... quando eu era rei em Nárnia — disse ele baixinho.</p>${dica("arraste o cavalinho de ouro")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.mar, pecas: [
    fundo(Q.svg("0 0 640 260", `<path d="${Q.blob(320, 128, 300, 118, 26, .16, 4)}" fill="${P.papel}" ${Q.K(7)}/>`)),
    {svg: F.castelo(P.papel, P.tijolo), x: 0, z: 10, w: 70, in: .1, sombra: false},
    ...irmaos(-24, 16, 64, {rosto: "espanto"}),
    som("CAIR PARAVEL!", {x: 0, z: 40, w: 50, fs: 6.5, in: .35, lift: 34, idle: "pulsa"}),
    txt(`<p>Então Pedro entendeu tudo. O salão, o estrado, o pomar, a ilha...</p>`, {in: .12, out: .45}),
    txt(`<p>— Aqui era <b>Cair Paravel</b>! O nosso castelo! Onde nós fomos reis e rainhas!</p><p>Mas como podia estar em ruínas, se fazia só um ano?</p>`, {in: .45, out: .92}),
  ]},
  {fundo: P.verde, pecas: [fundo(F.ruinas()),
    {svg: Q.svg("0 0 120 200", `<path d="M10 200 L10 40 Q60 -10 110 40 L110 200Z" fill="${P.marrom}" ${Q.K(6)}/><path d="M30 60 L90 60 M30 110 L90 110 M30 160 L90 160" stroke="${P.tinta}" stroke-width="4" opacity=".5"/><circle cx="92" cy="120" r="7" fill="${P.amarelo}" ${Q.K(3)}/>`), x: 0, z: 14, w: 14, in: .08},
    {svg: Q.svg("0 0 160 220", `${Array.from({length: 6}, (_, i) => `<path d="M${14 + i*26} 0 Q${22 + i*26} 80 ${10 + i*26} 216" fill="none" stroke="${P.escuro}" stroke-width="8"/>`).join("")}${Array.from({length: 24}, (_, i) => `<path d="M${10 + (i % 6)*26} ${14 + Math.floor(i/6)*50} l-10 -8 l10 -10 l10 10Z" fill="${P.verde}" ${Q.K(3)}/>`).join("")}`),
      x: 0, z: 18, w: 18, lift: 1, move: true, in: .12, sombra: false, idle: "balanca", limite: [-46, 46, 0, 30],
      solta: (p, e) => { if (Math.abs(p.ox) > 8 && !p.achou){ p.achou = true; onomatopeia("Uma porta!", e); [392, 523, 659].forEach((f, i) => tom(f, .3, "triangle", .04, i*.1)) } }},
    ...irmaos(-30, 20, 64, {}),
    txt(`<p>Pedro lembrou: atrás do salão havia uma <b>porta secreta</b>, que levava à sala do tesouro.</p>${dica("tire a hera da frente da porta")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.tinta, pecas: [fundo(F.salao(P.marrom, P.tinta)),
    {svg: Q.bau(), x: -30, z: 30, w: 14, in: .1, toque: (p, e) => { onomatopeia("Plim!", e); tom(1318, .3, "triangle", .04) }},
    {svg: Q.bau(), x: 30, z: 32, w: 14, in: .12, toque: (p, e) => { onomatopeia("Plim!", e); tom(1568, .3, "triangle", .04) }},
    {svg: Q.tocha(), x: -40, z: 20, w: 4, in: .1, lift: 6, idle: "pulsa"}, {svg: Q.tocha(), x: 40, z: 20, w: 4, in: .1, lift: 6, idle: "pulsa"},
    ...irmaos(-20, 13, 60, {rosto: "espanto"}),
    txt(`<p>Desceram uma escada escura, com a lanterna do Edmundo. E lá embaixo... a <b>sala do tesouro</b>! Baús, armaduras, joias, tudo coberto de poeira.</p>${dica("toque nos baús")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, dur: 2.2, pecas: [fundo(F.salao(P.marrom, P.tinta)),
    ...alvos,
    {svg: Q.espada(), x: -40, z: 80, w: 6, move: true, in: .14, idle: "flutua", solta: entrega("pedro", "A espada do Pedro!")},
    {svg: Q.arco(), x: -30, z: 84, w: 7, move: true, in: .16, idle: "flutua", solta: entrega("susana", "O arco da Susana!")},
    {svg: Q.frasco(), x: 36, z: 84, w: 6.5, move: true, in: .18, idle: "flutua", solta: entrega("lucia", "O frasco da Lúcia!")},
    txt(`<p>Ali estavam os <b>presentes do Papai Noel</b>, que eles tinham ganhado em Nárnia: a espada e o escudo do Pedro, o arco da Susana, e o frasco de remédio mágico da Lúcia.</p>${dica("entregue cada presente ao seu dono")}`, {x: 0, w: 52, in: .12, out: .92}),
  ]},
  {fundo: P.tijolo, pecas: [fundo(F.salao(P.marrom, P.tinta)),
    {svg: Q.trompa(), x: 0, z: 30, w: 16, in: .1, lift: 10, idle: "pulsa", ang: .9},
    som("?", {x: 0, z: 30, w: 10, fs: 9, in: .2, lift: 22}),
    pp("susana", {rosto: "espanto"}, {x: -24, z: 58, in: .1}), pp("lucia", {}, {x: 22, z: 60, in: .12}),
    txt(`<p>Só faltava uma coisa: a <b>trompa mágica</b> da Susana. Quem tocasse aquela trompa receberia ajuda, sempre.</p><p>— Eu devo ter perdido em Nárnia, naquele último dia — suspirou ela.</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, dur: 2.2, pecas: [fundo(F.noite()),
    {svg: fogueira(), x: 0, z: 46, w: 12, in: .1, idle: "pulsa", sombra: false},
    ...irmaos(-30, 12, 62, {rosto: "feliz"}),
    txt(`<p>Eles subiram de volta, acenderam uma fogueira e comeram maçãs, olhando as estrelas de Nárnia.</p><p>Quanto tempo será que tinha passado ali, desde que eles foram embora?</p>`, {in: .1, out: .8}),
    fim(`<p><b>Continua no capítulo 3...</b></p>`, "caspian3"),
  ]},
  ];
}

/* ---------- Capítulo 3 · O anão ---------- */
function cap3(api){
  const {falas, fala, onomatopeia, tom} = api;
  let salvo = false;
  const soldado1 = pp("soldado", {}, {x: -8, z: 34, in: .1, out: .6, sai: "voa", vx: -30, vr: -200, lift: 4});
  const soldado2 = pp("soldado", {pose: "espada"}, {x: 10, z: 34, in: .1, out: .64, sai: "voa", vx: 30, vr: 200, lift: 4});
  return [
  {fundo: P.mar, dur: 1.5, pecas: [fundo(F.praia()), ...capa(4, "Príncipe<br>Caspian", 3, "O anão"), {svg: Q.barco(), x: 0, z: 50, w: 20, in: .1, idle: "onda"}]},
  {fundo: P.amarelo, pecas: [fundo(F.praia()),
    {svg: Q.barco(), x: 0, z: 36, w: 32, in: .06, idle: "onda"}, soldado1, soldado2,
    trumpkin({x: 2, z: 36, w: 8, in: .12, lift: 3, idle: "treme"}),
    ...irmaos(-36, 9, 76, {rosto: "espanto"}, {w: 10}),
    txt(`<p>No dia seguinte, eles viram um <b>barco</b> chegando pela água. Dentro dele, dois soldados de capacete... e um <b>anão</b> amarrado!</p>`, {in: .12, out: .5}),
    txt(`<p>— Vão jogar o coitado no mar! — gritou Lúcia.</p>${dica("toque na Susana")}`, {in: .5, out: .92}),
    pp("susana", {pose: "arco", rosto: "bravo"}, {x: 34, z: 70, in: .5, toque: (p, e) => { if (salvo) return; salvo = true; onomatopeia("TCHAC!", e); tom(900, .1, "square", .04); tom(200, .3, "sawtooth", .04, .1); api.proxima() }}),
  ]},
  {fundo: P.mar, pecas: [fundo(F.praia()),
    {svg: Q.barco(), x: 0, z: 36, w: 32, in: .06, idle: "onda"},
    som("SPLASH!", {x: -20, z: 30, w: 26, in: .1, out: .5, lift: 16}), som("SPLASH!", {x: 24, z: 32, w: 26, in: .16, out: .5, lift: 20}),
    trumpkin({x: 2, z: 36, w: 8, in: .1, lift: 3}),
    pp("susana", {pose: "arco"}, {x: 34, z: 70, in: .1}),
    txt(`<p>A flecha da Susana acertou o capacete de um dos soldados: <i>TCHAC!</i> Os dois levaram um susto tão grande que pularam na água e fugiram nadando.</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.verde, pecas: [fundo(F.praia()),
    trumpkin({x: 0, z: 50, w: 14, in: .08, toque: falas(["— Obrigado, obrigado!", "— Meu nome é Trumpkin.", "— Vocês são fantasmas? Não? Ufa!", "— Que mira, mocinha!"])}),
    ...irmaos(-36, 10, 70, {rosto: "feliz"}, {w: 11}),
    txt(`<p>Eles puxaram o barco e desamarraram o anão. Ele tinha uma barba vermelha enorme e uma voz grossa.</p>${dica("toque no anão")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.tijolo, pecas: [fundo(F.ruinas()),
    {svg: fogueira(), x: 0, z: 50, w: 12, in: .1, idle: "pulsa", sombra: false},
    trumpkin({x: 16, z: 58, w: 12, in: .12}), ...irmaos(-36, 10, 64, {rosto: "feliz"}, {w: 11}),
    txt(`<p>Fizeram um café da manhã com peixe assado na fogueira e maçãs. O anão comeu com tanta vontade que ficou com a barba cheia de migalhas.</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, pecas: [fundo(F.castelo(P.pedra, P.tinta)),
    trumpkin({x: 0, z: 54, w: 14, in: .1, toque: falas(["— Lá no castelo do rei Miraz...", "— ...eles têm medo do mar e da floresta.", "— Acham que é cheio de fantasmas!"])}),
    txt(`<p>— Os soldados do rei <b>Miraz</b> queriam me afogar — contou o anão. — Porque eu sou um anão... e porque eu estava ajudando o verdadeiro rei.</p>${dica("toque no anão")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.magia, pecas: [
    {svg: Q.trompa(), x: 0, z: 30, w: 20, in: .1, lift: 12, idle: "pulsa"},
    ...[[-30, 30], [30, 34], [-18, 20], [18, 22]].map(([x, z], i) => ({svg: Q.brilho(), x, z, w: 4, in: .15 + i*.03, lift: 10 + i*4, sombra: false, idle: "pisca"})),
    trumpkin({x: 22, z: 62, w: 12, in: .12}), ...irmaos(-32, 10, 64, {rosto: "espanto"}, {w: 11}),
    txt(`<p>— E vocês? — perguntou Trumpkin. — Por acaso ouviram uma <b>trompa</b> tocando?</p>`, {in: .12, out: .45}),
    txt(`<p>Os quatro se olharam. A trompa da Susana! Alguém tinha tocado a trompa mágica... e ela tinha puxado os quatro lá da estação!</p>`, {in: .45, out: .92}),
  ]},
  {fundo: P.noite, dur: 2.2, pecas: [fundo(F.noite()),
    {svg: fogueira(), x: 0, z: 46, w: 12, in: .1, idle: "pulsa", sombra: false},
    trumpkin({x: 18, z: 58, w: 12, in: .1}), ...irmaos(-34, 10, 64, {rosto: "feliz"}, {w: 11}),
    txt(`<p>— Então sentem aí — disse Trumpkin, mexendo no fogo. — Vou contar a história do <b>príncipe Caspian</b>.</p>`, {in: .1, out: .8}),
    fim(`<p><b>Continua no capítulo 4...</b></p>`, "caspian4"),
  ]},
  ];
}

/* ---------- Capítulo 4 · A história de Caspian ---------- */
function cap4(api){
  const {falas, fala, onomatopeia, tom} = api;
  return [
  {fundo: P.tinta, dur: 1.5, pecas: [fundo(F.castelo(P.pedra, P.tinta)), ...capa(4, "Príncipe<br>Caspian", 4, "O príncipe e o castelo")]},
  {fundo: P.pedra, pecas: [fundo(F.castelo(P.pedra, P.tinta)),
    pp("miraz", {}, {x: -24, z: 50, in: .08}), pp("rainha", {}, {x: -8, z: 50, in: .1}), pp("caspian", {}, {x: 18, z: 56, in: .14, toque: falas(["— Eu sou o Caspian!", "— Meu tio Miraz é o rei.", "— Mas eu queria ter amigos..."])}),
    txt(`<p>Há muito tempo, num castelo enorme, morava um menino chamado <b>Caspian</b>. Ele era príncipe, mas não tinha pai nem mãe.</p>`, {in: .12, out: .52}),
    txt(`<p>Quem mandava era o tio dele, o rei <b>Miraz</b>, um homem bravo de barba preta, e a rainha Prunaprismia.</p>${dica("toque no Caspian")}`, {in: .52, out: .92}),
  ]},
  {fundo: P.mar, pecas: [
    fundo(Q.svg("0 0 640 260", `<path d="${Q.blob(320, 128, 300, 118, 26, .16, 7)}" fill="${P.papel}" ${Q.K(7)}/>`)),
    {svg: Q.fauno(), x: -24, z: 12, w: 9, in: .1, lift: 6, sombra: false, move: true, idle: "flutua"},
    {svg: leao(), x: 6, z: 12, w: 20, in: .12, lift: 6, sombra: false, move: true, idle: "flutua"},
    {svg: Q.urso(), x: 30, z: 12, w: 10, in: .14, lift: 6, sombra: false, move: true, idle: "flutua"},
    pp("ama", {}, {x: -14, z: 62, in: .1}), pp("caspian", {rosto: "feliz"}, {x: 10, z: 64, in: .12}),
    txt(`<p>A <b>ama</b> de Caspian contava histórias da <b>Velha Nárnia</b>: de bichos que falavam, faunos que dançavam, árvores que acordavam... e de um grande Leão chamado <b>Aslam</b>.</p>${dica("arraste os bichos das histórias")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.tijolo, pecas: [fundo(F.salao(P.pedra, P.tinta)),
    pp("miraz", {pose: "aceno"}, {x: -16, z: 50, in: .08, toque: falas(["— Bichos falantes? Bobagem!", "— Isso nunca existiu!", "— Nunca mais fale nisso, menino!"], n => tom(110, .3, "sawtooth", .05))}),
    pp("caspian", {rosto: "espanto"}, {x: 16, z: 58, in: .12}),
    txt(`<p>Um dia, Caspian contou essas histórias para o tio. Miraz ficou vermelho de raiva.</p><p>A ama foi mandada embora do castelo, e Caspian chorou muito.</p>${dica("toque no rei Miraz")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.verde, pecas: [fundo(F.salao(P.pedra, P.mar)),
    pp("cornelius", {pose: "livro", rosto: "feliz"}, {x: -10, z: 56, in: .08, toque: falas(["— Bom dia, alteza!", "— Hoje vamos estudar as estrelas.", "— E outras coisas... secretas."])}),
    pp("caspian", {}, {x: 16, z: 58, in: .12}),
    txt(`<p>Então chegou um novo professor: o <b>Doutor Cornelius</b>. Ele era baixinho, gordinho, com uma barba branca enorme que chegava até a cintura.</p>${dica("toque no professor")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, dur: 2, pecas: [fundo(F.torre(), {w: 70}),
    ...[[-40, 20], [-30, 34], [34, 18], [42, 34], [-20, 12], [24, 10]].map(([x, z], i) => ({svg: Q.estrela(), x, z, w: 4, lift: 20 + i*2, in: .1 + i*.02, sombra: false, idle: "pisca", toque: (p, e) => { tom([784, 880, 1046, 1175, 1318, 1568][i], .8, "sine", .05); onomatopeia("✦", e) }})),
    pp("cornelius", {}, {x: -10, z: 62, in: .12}), pp("caspian", {rosto: "espanto"}, {x: 10, z: 64, in: .14}),
    txt(`<p>Uma noite, o doutor levou Caspian para o alto da torre, para ver dois planetas se encontrando no céu: <b>Tarva</b> e <b>Alambil</b>. Era sinal de boa sorte!</p>${dica("toque nas estrelas")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.mar, pecas: [fundo(F.torre(), {w: 70}),
    pp("cornelius", {chapeu: null}, {x: -10, z: 60, w: 12, in: .1, toque: (p, e) => onomatopeia("Meio-anão!", e)}),
    pp("caspian", {rosto: "espanto"}, {x: 14, z: 62, in: .12}),
    som("!", {x: -10, z: 50, w: 8, fs: 9, in: .3, lift: 22}),
    txt(`<p>Lá em cima, o doutor tirou o chapéu e contou um segredo: ele era <b>meio-anão</b>! As histórias da ama eram todas verdadeiras.</p>`, {in: .12, out: .52}),
    txt(`<p>— Os Telmarinos, o seu povo, conquistaram Nárnia — disse ele. — Os bichos falantes e os anões tiveram que se esconder na floresta.</p>`, {in: .52, out: .92}),
  ]},
  {fundo: P.tinta, dur: 2.2, pecas: [fundo(F.noite()),
    pp("cornelius", {}, {x: -12, z: 60, in: .1}), pp("caspian", {rosto: "bravo"}, {x: 12, z: 62, in: .12}),
    txt(`<p>— E tem mais — sussurrou o doutor. — O verdadeiro rei era o seu pai. Miraz tomou o trono dele. Por isso, um dia, <b>você</b> deve ser o rei.</p>`, {in: .1, out: .8}),
    fim(`<p>Caspian nunca esqueceu aquela noite. <b>Continua no capítulo 5...</b></p>`, "caspian5"),
  ]},
  ];
}

/* ---------- Capítulo 5 · A fuga de Caspian ---------- */
function cap5(api){
  const {falas, fala, onomatopeia, tom, sobre} = api;
  let temTrompa = false;
  const casp = pp("caspian", {rosto: "espanto"}, {x: 14, z: 58, in: .12});
  return [
  {fundo: P.tinta, dur: 1.5, pecas: [fundo(F.noite()), ...capa(4, "Príncipe<br>Caspian", 5, "A fuga"), {svg: cavalo({cor: P.tinta, sela: P.tijolo}), x: 0, z: 66, w: 18, in: .1}]},
  {fundo: P.amarelo, pecas: [fundo(F.castelo(P.pedra, P.tijolo)),
    {svg: Q.bandeira(), x: -36, z: 24, w: 6, in: .1, idle: "balanca"}, {svg: Q.bandeira(), x: 36, z: 24, w: 6, in: .12, idle: "balanca"},
    pp("miraz", {rosto: "feliz", pose: "aceno"}, {x: -10, z: 52, in: .1}), pp("rainha", {rosto: "feliz"}, {x: 6, z: 52, in: .12}),
    txt(`<p>Um dia, os sinos tocaram no castelo: a rainha tinha tido um <b>bebê</b>, um filho de Miraz.</p><p>Agora o rei queria que o filho dele fosse o próximo rei... e não o Caspian.</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, pecas: [fundo(F.salao(P.pedra, P.noite)),
    pp("cornelius", {pose: "aceno"}, {x: -16, z: 56, in: .08, toque: falas(["— Acorde, alteza! Depressa!", "— O senhor está em perigo!", "— Fuja para o sul, para a floresta!"])}),
    casp,
    {svg: Q.trompa(), x: -30, z: 80, w: 9, move: true, in: .16, idle: "flutua", solta: (p, e) => { if (sobre(e, [casp]) && !temTrompa){ temTrompa = true; p.some = true; onomatopeia("A trompa da rainha Susana!", e); [392, 523, 659].forEach((f, i) => tom(f, .4, "sawtooth", .03, i*.1)) } }},
    txt(`<p>No meio da noite, o doutor acordou Caspian: — Fuja! E leve isto. É a <b>trompa mágica da rainha Susana</b>. Só toque quando precisar muito de ajuda.</p>${dica("entregue a trompa ao Caspian")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, pecas: [fundo(F.floresta()),
    {svg: cavalo({cor: P.tinta, sela: P.tijolo}), x: 0, z: 54, w: 26, in: .08, idle: "flutua"},
    pp("caspian", {pose: "aceno"}, {x: 2, z: 55, w: 11, lift: 7, in: .12, idle: "flutua"}),
    {svg: Q.lua(), x: 34, z: 8, w: 8, in: .1, lift: 26, sombra: false},
    txt(`<p>Caspian montou no seu cavalo, <b>Destrier</b>, e galopou para fora do castelo, a noite inteira, para o sul.</p>${dica("toque no cavalo")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.tinta, pecas: [fundo(F.floresta()),
    som("CRÁÁÁ!", {x: 20, z: 20, w: 30, fs: 7, in: .14, lift: 28, idle: "treme"}),
    {svg: Q.nuvem(3, P.pedra), x: -20, z: 10, w: 24, lift: 24, in: .08, sombra: false, idle: "flutua"}, {svg: Q.nuvem(5, P.pedra), x: 22, z: 10, w: 22, lift: 26, in: .1, sombra: false, idle: "flutua"},
    {svg: cavalo({cor: P.tinta, sela: P.tijolo}), x: 0, z: 54, w: 26, in: .08, idle: "treme"},
    txt(`<p>Veio uma tempestade terrível, com raios e trovões! O cavalo se assustou e disparou pela floresta escura.</p><p>Caspian bateu a cabeça num galho... e desmaiou.</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.marrom, pecas: [fundo(F.floresta(P.marrom)),
    pp("caspian", {rosto: "dorme"}, {x: 0, z: 46, in: .08, ang: .3}),
    cacaTrufas({x: -24, z: 64, in: .12, toque: falas(["— Coitadinho, está acordando.", "— Eu sou o Caça-Trufas, um texugo.", "— Texugos não esquecem. Nós esperamos o rei verdadeiro!"])}),
    trumpkin({x: 22, z: 62, in: .14}), nikabrik({x: 36, z: 66, in: .16}),
    txt(`<p>Quando acordou, Caspian estava numa toca quentinha. Em volta dele, três rostos curiosos: um <b>texugo</b> e dois <b>anões</b>!</p>${dica("toque no texugo")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.tijolo, pecas: [fundo(F.floresta(P.marrom)),
    nikabrik({x: 22, z: 54, w: 13, in: .08, toque: falas(["— Um Telmarino! Inimigo!", "— Não confio nele!", "— Hmpf."], n => tom(150, .2, "sawtooth", .04))}),
    trumpkin({x: 38, z: 60, in: .1}),
    cacaTrufas({x: -24, z: 62, in: .1}), pp("caspian", {}, {x: -4, z: 56, in: .12}),
    txt(`<p>O anão preto, <b>Nikabrik</b>, não gostou nada: — É um Telmarino! Vamos mandar ele embora!</p><p>Mas o texugo disse: — Ele é o <b>verdadeiro rei</b> de Nárnia. Nós vamos ajudá-lo.</p>${dica("toque no anão de barba preta")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, dur: 2.2, pecas: [fundo(F.floresta(P.marrom)),
    {svg: fogueira(), x: 0, z: 46, w: 11, in: .1, idle: "pulsa", sombra: false},
    cacaTrufas({x: -26, z: 60, in: .1}), pp("caspian", {rosto: "feliz"}, {x: -8, z: 58, in: .12}), trumpkin({x: 14, z: 60, in: .14}), nikabrik({x: 30, z: 62, in: .16}),
    txt(`<p>Eles deram uma sopa quentinha para Caspian. Pela primeira vez, ele estava com amigos da Velha Nárnia de verdade!</p>`, {in: .1, out: .8}),
    fim(`<p><b>Continua no capítulo 6...</b></p>`, "caspian6"),
  ]},
  ];
}

const mini = e => N.peca(`<span class="bicho">${e}</span>`, {x: 0, y: 0, w: 100, e: "fade", c: "emoji"});
N.capitulo({id: "caspian2", curto: "O tesouro antigo", popup: true, mini: mini("🗝️"), cenas: cap2}, "caspian");
N.capitulo({id: "caspian3", curto: "O anão", popup: true, mini: mini("🧔"), cenas: cap3}, "caspian");
N.capitulo({id: "caspian4", curto: "O príncipe e o castelo", popup: true, mini: mini("🏰"), cenas: cap4}, "caspian");
N.capitulo({id: "caspian5", curto: "A fuga de Caspian", popup: true, mini: mini("🐎"), cenas: cap5}, "caspian");
})();
