"use strict";
/* ============ Príncipe Caspian · Capítulos 6 a 10 (livro pop-up a nanquim) ============ */
(function(){
const N = window.Narnia, Q = window.Nanquim, E = window.CasElenco; if (!N || !Q || !E) return;
const {P, anao, leao, centauro, fauno, texugo, fogueira, F, txt, dica, fundo, fim, capa, som} = Q;
const {pp, irmaos, trumpkin, nikabrik, cacaTrufas, aslam} = E;
const T4 = "Príncipe<br>Caspian";
const rato = (peca = {}) => Object.assign({svg: Q.rato(), w: 7, quem: "rato"}, peca);
const estrelas = (n, z = 12) => Array.from({length: n}, (_, i) => ({svg: Q.estrela(), x: -42 + i*(84/(n - 1)), z: z + (i % 2)*8, w: 3, lift: 22 + (i % 3)*6, in: .08 + i*.02, sombra: false, idle: "pisca"}));

/* ---------- Capítulo 6 · O povo escondido ---------- */
function cap6(api){
  const {falas, fala, onomatopeia, tom, sobre} = api;
  const esq = {svg: Q.esquilo(), x: 26, z: 54, w: 9, in: .1, idle: "treme", quem: "esquilo", toque: falas(["— Sou o Pula-Galho!", "— Tem nozes? Tem nozes?", "— Eu levo recado pra qualquer lugar!"])};
  const noz = (x, z) => ({svg: Q.svg("0 0 60 60", `<circle cx="30" cy="32" r="24" fill="${P.marrom}" ${Q.K(4)}/><path d="M30 8 L32 0" ${Q.K(4)}/><path d="M16 26 Q30 18 44 26" fill="none" stroke="${P.tinta}" stroke-width="3"/>`),
    x, z, w: 4, move: true, in: .14, idle: "flutua", solta: (p, e) => { if (sobre(e, [esq])){ p.some = true; onomatopeia("Nhac nhac!", e); tom(1200, .08, "square", .03); tom(1400, .08, "square", .03, .1) } }});
  let fole = 0;
  return [
  {fundo: P.verde, dur: 1.5, pecas: [fundo(F.floresta()), ...capa(4, T4, 6, "O povo escondido"), cacaTrufas({x: -14, z: 64, w: 12, in: .1}), pp("caspian", {rosto: "feliz"}, {x: 10, z: 62, in: .12, w: 11})]},
  {fundo: P.escuro, pecas: [fundo(F.floresta()),
    ...[-8, 10, 28].map((x, i) => ({svg: Q.urso(), x, z: 46 + i*3, w: 16, in: .1 + i*.04, idle: "balanca", toque: falas(["— Uaaaah... que sono...", "— Mel? Alguém falou mel?", "— Viva o rei Caspian! ...zzz"], () => tom(90 + i*20, .4, "sine", .05))})),
    cacaTrufas({x: -32, z: 62, in: .12}),
    txt(`<p>No dia seguinte, o Caça-Trufas levou Caspian para conhecer os <b>Velhos Narnianos</b> que viviam escondidos.</p><p>Primeiro, os <b>três ursos barrigudos</b>, que acordaram com muito sono.</p>${dica("toque nos ursos")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.tijolo, pecas: [fundo(F.floresta(P.marrom)),
    {svg: Q.folhosa(2), x: 30, z: 20, w: 26, in: .06}, esq,
    noz(-36, 80), noz(-28, 86), noz(36, 84),
    txt(`<p>Depois, um esquilo vermelho e falador: o <b>Pula-Galho</b>. Ele não parava quieto nem um segundo!</p>${dica("dê as nozes para o esquilo")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.tinta, pecas: [fundo(F.floresta(P.marrom)),
    {svg: fogueira(), x: 16, z: 36, w: 16, in: .08, idle: "pulsa", sombra: false},
    ...[0, 1, 2, 3].map(i => Object.assign({svg: anao({barba: [P.tijolo, P.juba, P.marrom, P.pedra][i], capuz: [P.tijolo, P.mar, P.verde, P.amarelo][i], machado: i === 1})}, {x: -4 + i*9, z: 52 + (i % 2)*5, w: 9, in: .1 + i*.03,
      toque: (p, e) => { fole++; onomatopeia(["TÃ!", "TIN!", "TÃ!", "BLAM!"][fole % 4], e); tom([220, 330, 247, 165][i], .3, "square", .04) }})),
    pp("caspian", {}, {x: -30, z: 60, in: .12}),
    txt(`<p>Numa caverna quente, os <b>Sete Irmãos</b>, anões ferreiros, batiam o martelo na bigorna.</p><p>Fizeram para Caspian uma armadura e uma espada de verdade!</p>${dica("toque nos anões ferreiros")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.mar, pecas: [fundo(F.clareira()),
    {svg: centauro({cor: P.marrom, barba: P.tinta}), x: 14, z: 44, w: 26, in: .1, toque: falas(["— Eu sou Tempestade-na-Montanha.", "— As estrelas não mentem.", "— Tarva e Alambil se encontraram: chegou a hora!"], () => tom(196, .6, "triangle", .05))},
    pp("caspian", {rosto: "espanto"}, {x: -16, z: 60, in: .12}),
    txt(`<p>E lá veio um <b>centauro</b>, metade homem, metade cavalo, chamado <b>Tempestade-na-Montanha</b>. Ele lia as estrelas e já sabia que Caspian viria.</p>${dica("toque no centauro")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.amarelo, pecas: [fundo(F.clareira()),
    rato({x: 10, z: 52, w: 10, in: .1, toque: falas(["— Ripchip, às suas ordens, majestade!", "— Meus ratos e eu lutaremos até o fim!", "— Ninguém ri de um rato com espada!"], () => tom(1568, .12, "square", .03))}),
    ...[-2, 22, 30].map((x, i) => rato({x, z: 60 + i*4, w: 6, in: .12 + i*.03, idle: "treme"})),
    pp("caspian", {rosto: "feliz"}, {x: -24, z: 56, in: .12}),
    txt(`<p>E então, um <b>rato</b> do tamanho de um gatinho, com uma pena vermelha na orelha e uma espadinha: <b>Ripchip</b>, o mais corajoso de todos!</p>${dica("toque no Ripchip")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, dur: 2, pecas: [fundo(F.clareira()), ...estrelas(7),
    {svg: Q.lua(), x: 36, z: 6, w: 9, lift: 30, in: .08, sombra: false},
    ...[-20, -4, 12, 28].map((x, i) => ({svg: fauno({pelo: [P.marrom, P.juba, P.marrom, P.tijolo][i]}), x, z: 46 + (i % 2)*6, w: 9, in: .1 + i*.03, move: true, idle: "onda",
      solta: (p, e) => { onomatopeia("♪", e); tom([523, 587, 659, 784][i], .3, "triangle", .04) }})),
    txt(`<p>À noite, na <b>Clareira da Dança</b>, os faunos dançaram ao som de flautas, debaixo da lua cheia. Caspian dançou com eles até ficar tonto de alegria.</p>${dica("arraste os faunos para dançar")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, dur: 2.2, pecas: [fundo(F.clareira()), ...estrelas(6),
    {svg: fogueira(), x: 0, z: 46, w: 11, in: .1, idle: "pulsa", sombra: false},
    pp("caspian", {rosto: "feliz"}, {x: -12, z: 58, in: .1}), cacaTrufas({x: 12, z: 60, w: 12, in: .12}), rato({x: 24, z: 62, in: .14}),
    txt(`<p>Pela primeira vez, Caspian sabia: a Velha Nárnia estava viva. E ele não estava mais sozinho.</p>`, {in: .1, out: .8}),
    fim(`<p><b>Continua no capítulo 7...</b></p>`, "caspian7"),
  ]},
  ];
}

/* ---------- Capítulo 7 · A Velha Nárnia em perigo ---------- */
function cap7(api){
  const {falas, fala, onomatopeia, tom, tambor} = api;
  let tocou = false;
  return [
  {fundo: P.tijolo, dur: 1.5, pecas: [fundo(F.monte()), ...capa(4, T4, 7, "A Velha Nárnia em perigo")]},
  {fundo: P.verde, pecas: [fundo(F.clareira()),
    pp("caspian", {}, {x: -4, z: 48, in: .08}), {svg: centauro({cor: P.marrom, barba: P.tinta}), x: 24, z: 44, w: 20, in: .1},
    cacaTrufas({x: -22, z: 56, w: 12, in: .1}), trumpkin({x: 10, z: 60, w: 9, in: .12}), nikabrik({x: 32, z: 62, w: 9, in: .14}), rato({x: -34, z: 62, in: .14}),
    txt(`<p>Os bichos fizeram um grande <b>conselho</b> para decidir o que fazer. Todos falavam ao mesmo tempo!</p>`, {in: .12, out: .52}),
    txt(`<p>De repente, alguém chegou correndo, sem fôlego...</p>`, {in: .52, out: .92}),
  ]},
  {fundo: P.tinta, pecas: [fundo(F.floresta()),
    pp("cornelius", {pose: "aceno", rosto: "espanto"}, {x: 10, z: 52, in: .08, toque: falas(["— Miraz descobriu tudo!", "— Ele vem com um exército!", "— Fujam para o Monte de Aslam!"], () => tom(300, .2, "square", .04))}),
    pp("caspian", {rosto: "espanto"}, {x: -16, z: 58, in: .1}),
    txt(`<p>Era o <b>Doutor Cornelius</b>! — Miraz sabe onde vocês estão. O exército dele vem aí, amanhã mesmo!</p>${dica("toque no doutor")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.pedra, dur: 2, pecas: [fundo(F.monte()),
    ...[-28, -14, 0, 14, 28].map((x, i) => ({svg: i % 2 ? Q.urso() : fauno(), x, z: 52 + (i % 2)*6, w: i % 2 ? 11 : 7, in: .12 + i*.03, idle: "onda"})),
    {svg: Q.svg("0 0 200 90", `<path d="M10 40 L190 40 L184 84 L16 84Z" fill="${P.pedra}" ${Q.K(6)}/><path d="M60 40 L80 84 M120 40 L110 84" stroke="${P.tinta}" stroke-width="5"/><path d="M10 40 L190 40" stroke="${P.tinta}" stroke-width="6"/>`), x: 0, z: 30, w: 16, in: .1, lift: 1},
    txt(`<p>Todos marcharam até o <b>Monte de Aslam</b>: uma colina grande, cheia de túneis por dentro. Lá no meio, bem escondida, estava a velha <b>Mesa de Pedra</b>, quebrada ao meio.</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.tijolo, pecas: [fundo(F.monte()),
    ...[-30, -18, -6].map((x, i) => pp("soldado", {}, {x, z: 40 + i*2, w: 11, in: .1 + i*.03})),
    rato({x: 18, z: 56, w: 9, in: .12, idle: "treme"}), {svg: Q.urso(), x: 30, z: 54, w: 13, in: .14, idle: "treme"},
    som("CLANG!", {x: 6, z: 36, w: 22, in: .2, lift: 20, idle: "treme"}),
    txt(`<p>Os soldados chegaram. Os Narnianos lutaram com coragem, dia após dia... mas os soldados eram muitos, muitos mesmo.</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, pecas: [fundo(F.monte()),
    pp("caspian", {rosto: "serio"}, {x: -12, z: 54, in: .1}), pp("cornelius", {}, {x: 8, z: 58, in: .12}), cacaTrufas({x: 26, z: 60, w: 12, in: .14}),
    txt(`<p>Estava todo mundo cansado e triste. Então Caspian lembrou da <b>trompa mágica</b>.</p><p>— É agora que precisamos de ajuda — disse ele.</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.magia, pecas: [
    {svg: Q.trompa(), x: 0, z: 40, w: 26, in: .08, lift: 10, idle: "pulsa", toque: (p, e) => { if (tocou) return; tocou = true; [196, 262, 330, 392].forEach((f, i) => tom(f, 1.2, "sawtooth", .03, i*.05)); api.proxima() }},
    ...[[-34, 20], [34, 24], [-20, 10], [22, 12]].map(([x, z], i) => ({svg: Q.brilho(), x, z, w: 4, in: .1 + i*.03, lift: 14 + i*4, sombra: false, idle: "pisca"})),
    txt(`<p>Ele levou a trompa à boca e soprou com toda a força!</p>${dica("toque na trompa")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.amarelo, pecas: [
    fundo(Q.svg("0 0 640 260", `<path d="${Q.blob(320, 128, 300, 118, 26, .2, 9)}" fill="${P.papel}" ${Q.K(7)}/>`)),
    som("TUUUUUUU!", {x: 0, z: 30, w: 70, fs: 9, in: .08, lift: 26, idle: "treme"}),
    pp("caspian", {pose: "trompa"}, {x: 0, z: 58, in: .1}),
    txt(`<p>O som cresceu e cresceu, como um trovão, por cima das árvores, por cima dos rios... até muito, muito longe.</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.verde, pecas: [fundo(F.floresta()),
    {svg: Q.esquilo(), x: 26, z: 54, w: 9, in: .1, idle: "treme", move: true},
    trumpkin({x: -4, z: 56, in: .12, toque: falas(["— Eu vou para Cair Paravel!", "— Não acredito muito em trompa mágica...", "— Mas palavra de anão é palavra de anão!"])}),
    txt(`<p>Ninguém sabia de onde a ajuda viria. Então mandaram mensageiros: o esquilo Pula-Galho correu para o Ermo do Lampião...</p><p>...e Trumpkin partiu para as ruínas de <b>Cair Paravel</b>, perto do mar.</p>${dica("toque no Trumpkin")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, dur: 2.2, pecas: [fundo(F.praia()),
    trumpkin({x: 0, z: 56, in: .1}), ...irmaos(-30, 9, 70, {}, {w: 9}),
    txt(`<p>E foi assim, crianças, que Trumpkin acabou caindo nas mãos dos soldados... e foi salvo pela flecha da Susana!</p>`, {in: .1, out: .8}),
    fim(`<p>A história do anão acabou. <b>Continua no capítulo 8...</b></p>`, "caspian8"),
  ]},
  ];
}

/* ---------- Capítulo 8 · Como saíram da ilha ---------- */
function cap8(api){
  const {falas, fala, onomatopeia, tom, sobre} = api;
  let golpes = 0, acertou = false, curou = false;
  const alvo = {svg: Q.svg("0 0 100 100", `<circle cx="50" cy="50" r="44" fill="${P.papel}" ${Q.K(5)}/><circle cx="50" cy="50" r="28" fill="${P.tijolo}" ${Q.K(4)}/><circle cx="50" cy="50" r="12" fill="${P.amarelo}" ${Q.K(4)}/>`), x: 30, z: 30, w: 10, lift: 8, in: .1};
  const trk = trumpkin({x: 12, z: 54, w: 13, in: .1});
  return [
  {fundo: P.mar, dur: 1.5, pecas: [fundo(F.praia()), ...capa(4, T4, 8, "Como saíram da ilha")]},
  {fundo: P.tijolo, pecas: [fundo(F.ruinas()),
    trumpkin({x: 18, z: 54, w: 13, in: .1, toque: falas(["— Vocês? Os reis antigos?", "— Mas são só crianças!", "— Caspian precisa de guerreiros!"])}),
    ...irmaos(-36, 10, 62, {rosto: "bravo"}, {w: 11}),
    txt(`<p>Quando Trumpkin terminou a história, Pedro disse: — Fomos nós que a trompa chamou. Nós somos os reis de Nárnia!</p><p>O anão coçou a barba. — Com todo o respeito... vocês são só crianças.</p>${dica("toque no anão")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.pedra, pecas: [fundo(F.ruinas()),
    pp("edmundo", {pose: "espada", rosto: "bravo"}, {x: -10, z: 54, in: .08, toque: (p, e) => { golpes++; onomatopeia(golpes >= 4 ? "Edmundo venceu!" : ["TIM!", "TÃ!", "CLANC!"][golpes % 3], e); tom(golpes >= 4 ? 784 : 1200 - golpes*120, .15, "square", .04) }}),
    trumpkin({x: 14, z: 54, w: 13, in: .1, idle: "treme"}),
    txt(`<p>— Então vamos ver — disse Edmundo, e pegou uma espada. Os dois lutaram de brincadeira: o anão era bom... mas Edmundo tinha sido rei e cavaleiro!</p>${dica("toque no Edmundo várias vezes")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.verde, pecas: [fundo(F.ruinas()), alvo,
    pp("susana", {pose: "arco", rosto: "bravo"}, {x: -10, z: 58, in: .1}),
    {svg: Q.flecha(), x: -30, z: 82, w: 12, move: true, in: .16, idle: "flutua", solta: (p, e) => { if (sobre(e, [alvo]) && !acertou){ acertou = true; p.some = true; onomatopeia("NO MEIO!", e); tom(900, .1, "square", .04); [523, 659, 784].forEach((f, i) => tom(f, .3, "triangle", .04, .15 + i*.1)) } }},
    txt(`<p>Depois foi a vez da Susana com o arco. O anão era um ótimo arqueiro... mas a flecha dela acertou <b>bem no meio</b>!</p>${dica("arraste a flecha até o alvo")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.magia, pecas: [fundo(F.ruinas()), trk,
    pp("lucia", {rosto: "feliz"}, {x: -12, z: 58, in: .1}),
    {svg: Q.frasco(), x: -30, z: 82, w: 6, move: true, in: .16, idle: "flutua", solta: (p, e) => { if (sobre(e, [trk]) && !curou){ curou = true; onomatopeia("Sarou!", e); [784, 988, 1175, 1568].forEach((f, i) => tom(f, .4, "sine", .04, i*.08)) } }},
    txt(`<p>Na luta, o anão tinha cortado a mão. A Lúcia pingou <b>uma gotinha</b> do frasco mágico... e a mão sarou na hora!</p><p>— Eu me rendo! — riu Trumpkin. — Vocês são mesmo os reis!</p>${dica("leve o frasco até o anão")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.mar, pecas: [
    fundo(F.mar()),
    {svg: Q.barco(), x: -20, z: 50, w: 30, in: .08, move: true, idle: "onda", limite: [-40, 40, 30, 70], solta: (p, e) => { onomatopeia("Splash!", e); tom(180, .3, "sine", .04) }},
    {svg: Q.onda(), x: -20, z: 60, w: 40, in: .06, sombra: false, idle: "onda"}, {svg: Q.onda(), x: 22, z: 64, w: 40, in: .06, sombra: false, idle: "onda"},
    txt(`<p>No dia seguinte, eles entraram no barco do anão e <b>remaram</b> pela costa, levando suas armas e presentes.</p>${dica("arraste o barco pelo mar")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, dur: 2.2, pecas: [fundo(F.noite()), ...estrelas(6),
    {svg: fogueira(), x: 0, z: 46, w: 11, in: .1, idle: "pulsa", sombra: false},
    trumpkin({x: 18, z: 58, w: 11, in: .1}), ...irmaos(-34, 10, 62, {rosto: "dorme"}, {w: 10}),
    txt(`<p>À noite, acamparam na praia. Trumpkin agora chamava a Lúcia de <b>“querida amiguinha”</b>, e ela adorou.</p>`, {in: .1, out: .8}),
    fim(`<p><b>Continua no capítulo 9...</b></p>`, "caspian9"),
  ]},
  ];
}

/* ---------- Capítulo 9 · O que Lúcia viu ---------- */
function cap9(api){
  const {falas, fala, onomatopeia, tom} = api;
  let votos = 0;
  return [
  {fundo: P.verde, dur: 1.5, pecas: [fundo(F.desfiladeiro()), ...capa(4, T4, 9, "O que Lúcia viu")]},
  {fundo: P.escuro, pecas: [fundo(F.floresta()),
    trumpkin({x: 22, z: 56, w: 10, in: .1}), ...irmaos(-30, 12, 60, {}, {w: 11}),
    ...[[-38, 26], [36, 28], [0, 22]].map(([x, z], i) => ({svg: Q.pinheiro(i), x, z, w: 12, in: .06, move: true, sombra: true})),
    txt(`<p>Eles caminharam pela floresta para chegar até Caspian. Mas a floresta tinha mudado tanto que <b>ninguém sabia o caminho</b>!</p>${dica("arraste as árvores")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.tijolo, pecas: [fundo(F.floresta()),
    {svg: Q.urso(P.tinta), x: 20, z: 40, w: 18, in: .08, out: .6, sai: "voa", vx: 40, vr: 80, idle: "treme"},
    som("GRRR!", {x: 20, z: 34, w: 20, in: .12, out: .5, lift: 20}),
    pp("susana", {pose: "arco"}, {x: -14, z: 58, in: .1}), pp("lucia", {rosto: "espanto"}, {x: -30, z: 62, in: .1}),
    txt(`<p>De repente, um urso <b>selvagem</b> — daqueles que não falam — apareceu rosnando! Trumpkin e Susana dispararam flechas, e o urso fugiu correndo para o mato.</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.pedra, pecas: [fundo(F.desfiladeiro()),
    ...irmaos(-30, 12, 62, {rosto: "espanto"}, {w: 11}), trumpkin({x: 22, z: 64, w: 10, in: .1}),
    txt(`<p>Andaram até a beira de um <b>desfiladeiro</b> enorme, com um rio lá no fundo. Era impossível atravessar!</p><p>— Vamos ter que dar a volta — disse Pedro.</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.magia, dur: 2, pecas: [fundo(F.desfiladeiro()),
    aslam({x: 16, z: 18, w: 22, in: .14, out: .7, lift: 10, sombra: false, idle: "flutua", toque: (p, e) => { onomatopeia("Aslam!", e); [392, 494, 587, 784].forEach((f, i) => tom(f, .6, "sine", .04, i*.1)) }}, {brilho: true}),
    pp("lucia", {pose: "aceno", rosto: "feliz"}, {x: -16, z: 60, in: .1}),
    txt(`<p>Mas a Lúcia olhou para o outro lado... e viu! Lá em cima, entre as pedras: <b>Aslam</b>, o Grande Leão! Ele queria que eles subissem por ali.</p>${dica("toque no Leão")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.tijolo, pecas: [fundo(F.desfiladeiro()),
    ...["pedro", "susana", "edmundo", "lucia"].map((n, i) => pp(n, {rosto: i === 3 ? "feliz" : "serio", pose: i === 3 || i === 2 ? "aceno" : "normal"}, {x: -30 + i*13, z: 58, w: 11, in: .1 + i*.03,
      toque: (p, e) => { votos++; const v = {pedro: "Vamos para baixo.", susana: "Eu não vi nada...", edmundo: "Eu acredito na Lu!", lucia: "Era ele! Era o Aslam!"}[n]; fala("— " + v, e) }})),
    trumpkin({x: 26, z: 62, w: 10, in: .14, toque: (p, e) => fala("— Eu voto por descer.", e)}),
    txt(`<p>Mas ninguém mais tinha visto o Leão. Fizeram uma votação: só o <b>Edmundo</b> acreditou na Lúcia.</p>${dica("toque em cada um para ver o voto")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, dur: 2.2, pecas: [fundo(F.desfiladeiro()),
    pp("lucia", {rosto: "dorme"}, {x: 0, z: 56, in: .1}),
    ...[-10, 6, 14].map((x, i) => ({svg: Q.svg("0 0 20 30", `<path d="M10 2 Q20 18 10 28 Q0 18 10 2Z" fill="${P.magia}" ${Q.K(2.5)}/>`), x, z: 52, w: 1.5, lift: 10 + i*2, in: .2 + i*.05, sombra: false, idle: "flutua"})),
    txt(`<p>Então eles desceram pelo caminho errado. A Lúcia foi andando atrás de todos, chorando baixinho.</p><p>Ela sabia o que tinha visto.</p>`, {in: .1, out: .8}),
    fim(`<p><b>Continua no capítulo 10...</b></p>`, "caspian10"),
  ]},
  ];
}

/* ---------- Capítulo 10 · A volta do Leão ---------- */
function cap10(api){
  const {falas, fala, onomatopeia, tom, sobre} = api;
  const acordados = new Set();
  const dormem = irmaos(-30, 12, 64, {rosto: "dorme"}, {w: 10, ang: .4});
  dormem.splice(3, 1);
  dormem.forEach(p => p.toque = (q, e) => { if (acordados.has(q.quem)) return; acordados.add(q.quem); fala(acordados.size < 3 ? "— Hã? O quê? Que sono..." : "— Tá bom, Lu, a gente vai!", e); tom(330 + acordados.size*80, .25, "triangle", .04) });
  return [
  {fundo: P.noite, dur: 1.5, pecas: [fundo(F.noite()), ...capa(4, T4, 10, "A volta do Leão"), ...estrelas(5)]},
  {fundo: P.noite, pecas: [fundo(F.floresta()), ...estrelas(7),
    {svg: Q.lua(), x: 36, z: 6, w: 9, lift: 30, in: .08, sombra: false},
    ...[-30, -10, 14, 32].map((x, i) => ({svg: Q.driade(i), x, z: 24 + (i % 2)*6, w: 14, in: .1 + i*.03, idle: "onda"})),
    pp("lucia", {rosto: "espanto"}, {x: 0, z: 62, in: .1}),
    txt(`<p>No meio da noite, Lúcia acordou. Alguém estava chamando o nome dela. As <b>árvores</b>, iluminadas pela lua, pareciam quase... dançar.</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.mar, dur: 2, pecas: [fundo(F.clareira()), ...estrelas(6),
    aslam({x: 12, z: 36, w: 32, in: .1, toque: falas(["— Seja bem-vinda, minha filha.", "— A cada ano que você crescer, me achará maior.", "— Por que não veio até mim, Lúcia?"], () => tom(147, .8, "sine", .06))}),
    pp("lucia", {rosto: "feliz", pose: "aceno"}, {x: -16, z: 58, in: .14}),
    txt(`<p>E ali, no meio de uma clareira, estava <b>Aslam</b>! Lúcia correu e afundou o rosto na juba dourada dele.</p><p>— Aslam, você está maior! — disse ela.</p>${dica("toque no Leão")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.magia, pecas: [fundo(F.clareira()),
    aslam({x: 16, z: 34, w: 30, in: .08}), pp("lucia", {rosto: "serio"}, {x: -10, z: 58, in: .1}),
    txt(`<p>— Agora volte e acorde os outros — disse o Leão. — Diga que me sigam. Se eles não vierem, você terá que vir sozinha.</p><p>Lúcia engoliu em seco. Era difícil... mas ela foi.</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, pecas: [fundo(F.desfiladeiro()), ...estrelas(6),
    ...dormem, trumpkin({x: 26, z: 66, w: 9, in: .14, ang: .4}),
    pp("lucia", {pose: "aceno"}, {x: 32, z: 52, in: .12}),
    txt(`<p>Ela acordou cada um. Todos resmungaram. Mas foram, morrendo de sono, atrás da Lúcia.</p>${dica("toque em cada um para acordar")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, dur: 2, pecas: [fundo(F.desfiladeiro()), ...estrelas(5),
    aslam({x: 30, z: 26, w: 20, in: .08, lift: 4}, {brilho: true}),
    ...Array.from({length: 5}, (_, i) => ({svg: Q.pegada(), x: 20 - i*10, z: 40 + i*8, w: 5, in: .12 + i*.04, deitado: true, sombra: false, toque: (p, e) => tom(523 + i*90, .3, "sine", .04)})),
    ...irmaos(8, 9, 74, {}, {w: 9}),
    txt(`<p>Só a Lúcia via o Leão, andando na frente, por um caminho escondido que descia pelo desfiladeiro.</p><p>Aos pouquinhos, primeiro Edmundo, depois os outros, começaram a ver uma <b>sombra</b>... e depois o próprio Aslam!</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.tinta, dur: 2.2, pecas: [fundo(F.monte()),
    aslam({x: 0, z: 34, w: 30, in: .08}, {brilho: true}), ...irmaos(-36, 10, 66, {rosto: "espanto"}, {w: 10}),
    txt(`<p>Pedro se ajoelhou: — Desculpe, Aslam. A Susana pediu desculpas para a Lúcia. E o Leão, com os olhos brilhando, perdoou todo mundo.</p>`, {in: .1, out: .8}),
    fim(`<p><b>Continua no capítulo 11...</b></p>`, "caspian11"),
  ]},
  ];
}

const mini = e => N.peca(`<span class="bicho">${e}</span>`, {x: 0, y: 0, w: 100, e: "fade", c: "emoji"});
N.capitulo({id: "caspian6", curto: "O povo escondido", popup: true, mini: mini("🐿️"), cenas: cap6}, "caspian");
N.capitulo({id: "caspian7", curto: "A Velha Nárnia em perigo", popup: true, mini: mini("📯"), cenas: cap7}, "caspian");
N.capitulo({id: "caspian8", curto: "Como saíram da ilha", popup: true, mini: mini("🛶"), cenas: cap8}, "caspian");
N.capitulo({id: "caspian9", curto: "O que Lúcia viu", popup: true, mini: mini("👀"), cenas: cap9}, "caspian");
N.capitulo({id: "caspian10", curto: "A volta do Leão", popup: true, mini: mini("🦁"), cenas: cap10}, "caspian");
})();
