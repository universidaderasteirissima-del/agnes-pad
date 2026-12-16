"use strict";
/* ============ O Cavalo e seu Menino · Capítulos 1 a 5 (livro pop-up a nanquim) ============
   Também define o elenco do livro 3 (window.CavElenco). */
(function(){
const N = window.Narnia, Q = window.Nanquim; if (!N || !Q) return;
const {P, gente, ALT_PESSOA, leao, cavalo, fauno, fogueira, F, txt, dica, fundo, fim, capa, som} = Q;
const T3 = "O Cavalo<br>e seu Menino";

/* ---------- elenco ---------- */
const O = {
  shasta:   {cabelo: "curto", corCabelo: P.amarelo, roupa: P.areia, trapos: true, descalco: true},
  corin:    {cabelo: "curto", corCabelo: P.amarelo, roupa: P.tijolo, meia: P.mar, bota: true},
  aravis:   {cabelo: "longo", corCabelo: P.tinta, pele: P.pele2, roupa: P.tijolo, saia: true, faixa: P.amarelo, meia: P.papel, espadaCinta: true},
  arsheesh: {adulto: true, pele: P.pele2, barba: P.pedra, roupa: P.marrom, chapeu: "turbante", corChapeu: P.papel, gordo: true, rosto: "bravo"},
  tarcaa:   {adulto: true, pele: P.pele2, barba: P.tinta, roupa: P.tijolo, manto: P.amarelo, chapeu: "turbante", corChapeu: P.papel, joia: P.magia, pluma: P.tijolo, espadaCinta: true, rosto: "serio"},
  susana:   {adulto: true, cabelo: "longo", corCabelo: P.tinta, roupa: P.verde, saia: true, chapeu: "tiara", meia: P.papel},
  edmundo:  {adulto: true, cabelo: "curto", corCabelo: P.tinta, roupa: P.mar, manto: P.tijolo, chapeu: "coroa", espadaCinta: true},
  lasaraleen: {cabelo: "longo", corCabelo: P.tinta, pele: P.pele2, roupa: P.magia, saia: true, chapeu: "tiara", gordo: true, meia: P.amarelo, rosto: "feliz"},
  tisroc:   {adulto: true, pele: P.pele2, barba: P.papel, barbaLonga: true, roupa: P.amarelo, manto: P.tijolo, chapeu: "turbante", corChapeu: P.amarelo, joia: P.tijolo, gordo: true},
  rabadash: {adulto: true, pele: P.pele2, barba: P.tinta, roupa: P.tinta, manto: P.tijolo, chapeu: "turbante", corChapeu: P.tijolo, joia: P.amarelo, pluma: P.amarelo, espadaCinta: true, rosto: "bravo"},
  ahoshta:  {adulto: true, pele: P.pele2, barba: P.pedra, barbaLonga: true, roupa: P.verde, chapeu: "turbante", corChapeu: P.verde, gordo: true},
  eremita:  {adulto: true, cabelo: "careca", corCabelo: P.papel, barba: P.papel, barbaLonga: true, barbaPes: true, roupa: P.pedra, descalco: true, rosto: "feliz"},
  luna:     {adulto: true, cabelo: "curto", corCabelo: P.papel, barba: P.papel, roupa: P.tijolo, manto: P.verde, chapeu: "coroa", gordo: true, bota: true, rosto: "feliz"},
  soldado:  {adulto: true, pele: P.pele2, armadura: true, chapeu: "elmo", corChapeu: P.tijolo, roupa: P.tijolo, barba: P.tinta, rosto: "bravo"},
};
const W = {shasta: 12.5, corin: 12.5, aravis: 13, arsheesh: 15, tarcaa: 15, susana: 14, edmundo: 15, lasaraleen: 13.5, tisroc: 16, rabadash: 15, ahoshta: 15, eremita: 15, luna: 16, soldado: 14};
const pp = (nome, extra = {}, peca = {}) => { const o = Object.assign({}, O[nome], extra); return Object.assign({svg: gente(o), w: W[nome], quem: nome}, peca) };
const bri = (peca = {}, o = {}) => Object.assign({svg: cavalo(Object.assign({cor: P.marrom, crina: P.tinta, fala: true}, o)), w: 26, quem: "bri"}, peca);
const huin = (peca = {}, o = {}) => Object.assign({svg: cavalo(Object.assign({cor: P.papel, crina: P.pedra, fala: true}, o)), w: 23, quem: "huin"}, peca);
const aslam = (peca = {}, o = {}) => Object.assign({svg: leao(o), w: 30, quem: "aslam"}, peca);
const estrelas = (n, z = 12) => Array.from({length: n}, (_, i) => ({svg: Q.estrela(), x: -42 + i*(84/(n - 1)), z: z + (i % 2)*8, w: 3, lift: 22 + (i % 3)*6, in: .08 + i*.02, sombra: false, idle: "pisca"}));
const balao = (s) => Q.svg("0 0 640 260", `<path d="${Q.blob(320, 128, 300, 118, 26, .2, s)}" fill="${P.papel}" ${Q.K(7)}/>`);
window.CavElenco = {O, W, pp, bri, huin, aslam, estrelas, balao, T3};

/* ---------- Capítulo 1 · Shasta foge de casa ---------- */
function cap1(api){
  const {falas, fala, onomatopeia, tom, sobre} = api;
  let peixes = 0, montou = false;
  const cav = bri({x: 16, z: 50, in: .1});
  return [
  {fundo: P.mar, dur: 1.5, pecas: [fundo(F.praia()), ...capa(3, T3, 1, "Shasta foge de casa"), pp("shasta", {}, {x: 0, z: 66, in: .1, w: 10})]},
  {fundo: P.areia, pecas: [fundo(F.praia()),
    {svg: Q.barco(), x: 24, z: 36, w: 24, in: .08, idle: "onda"},
    pp("arsheesh", {}, {x: -12, z: 50, in: .1, toque: falas(["— Menino preguiçoso!", "— Conserte as redes!", "— E limpe esses peixes!"], () => tom(140, .3, "sawtooth", .04))}),
    pp("shasta", {rosto: "serio"}, {x: 6, z: 56, in: .12}),
    ...[0, 1, 2].map(i => ({svg: Q.svg("0 0 100 50", `<path d="M10 25 Q40 0 76 25 Q40 50 10 25Z M76 25 L96 8 L96 42Z" fill="${[P.mar, P.pedra, P.tijolo][i]}" ${Q.K(4)}/><circle cx="26" cy="22" r="4" fill="${P.tinta}"/>`),
      x: 22 + i*8, z: 74 + (i % 2)*6, w: 6, in: .14 + i*.03, idle: "treme", toque: (p, e) => { peixes++; p.some = true; onomatopeia(["Plof!", "Splash!", "Plic!"][i], e); tom(600 + i*120, .12, "square", .03) }})),
    txt(`<p>Muito longe, ao sul de Nárnia, na terra da <b>Calormânia</b>, um menino chamado <b>Shasta</b> morava com um pescador rabugento, o Arsheesh.</p><p>Shasta trabalhava o dia inteiro e quase nunca ganhava um carinho.</p>${dica("toque nos peixes")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.tijolo, pecas: [fundo(F.cabana()),
    pp("tarcaa", {}, {x: -14, z: 48, in: .08}), bri({x: 22, z: 46, in: .1, w: 22}),
    pp("shasta", {rosto: "espanto"}, {x: 4, z: 58, in: .12}),
    txt(`<p>Um dia, chegou um homem importante, num cavalo lindo: um <b>Tarcaã</b>, um senhor da Calormânia, com turbante e espada de ouro.</p><p>Ele quis passar a noite na cabana do pescador.</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, pecas: [fundo(F.cabana()), ...estrelas(6),
    pp("shasta", {rosto: "espanto"}, {x: 26, z: 58, in: .1}),
    {svg: Q.svg("0 0 200 120", `<path d="M10 110 L10 20 L190 20 L190 110Z" fill="${P.marrom}" ${Q.K(6)}/><path d="M80 110 L80 50 L120 50 L120 110Z" fill="${P.amarelo}" ${Q.K(5)}/>`), x: -10, z: 34, w: 30, in: .08},
    som("bla bla...", {x: -10, z: 30, w: 24, fs: 4, in: .16, lift: 22}),
    txt(`<p>De noite, Shasta escutou a conversa pela porta: o Tarcaã queria <b>levar Shasta</b> para trabalhar para ele. E o pescador contou um segredo: Shasta não era filho dele! Tinha sido encontrado num barquinho, quando era bebê.</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.mar, pecas: [fundo(F.cabana()), ...estrelas(5),
    bri({x: 8, z: 46, in: .08, toque: falas(["— Psiu! Não grite!", "— Sim, eu falo. Eu sou um cavalo falante de Nárnia!", "— Meu nome é Bri.", "— Vamos fugir juntos para o norte?"], () => tom(220, .3, "triangle", .05))}),
    pp("shasta", {rosto: "espanto"}, {x: -16, z: 56, in: .12}),
    txt(`<p>Shasta foi até o estábulo e disse baixinho para o cavalo: — Queria que você pudesse falar...</p><p>E o cavalo respondeu: — <b>Mas eu posso!</b></p>${dica("toque no cavalo")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.verde, pecas: [fundo(F.montanhas(true)),
    {svg: Q.svg("0 0 300 200", `<path d="M10 190 Q60 120 120 150 Q180 90 290 30" fill="none" stroke="${P.amarelo}" stroke-width="10" stroke-dasharray="20 14"/>${Q.estrelinha(280, 30, 18)}`), x: 10, z: 20, w: 40, in: .1, lift: 6, sombra: false},
    bri({x: -10, z: 54, in: .1}),
    txt(`<p>Bri contou que tinha sido roubado de Nárnia quando era um potrinho. Nárnia! Uma terra no norte, com bichos que falam, florestas e liberdade.</p><p>— Nárnia e o norte! — disseram os dois.</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, dur: 2, pecas: [fundo(F.montanhas(true)), ...estrelas(7), {svg: Q.lua(), x: 36, z: 8, w: 8, lift: 26, in: .08, sombra: false},
    cav,
    pp("shasta", {pose: "aceno", rosto: "feliz"}, {x: -30, z: 72, in: .12, move: true, solta: (p, e) => { if (sobre(e, [cav]) && !montou){ montou = true; p.some = true; cav.svg = cav.svg; onomatopeia("Upa! Rumo ao norte!", e); [392, 494, 587, 784].forEach((f, i) => tom(f, .3, "triangle", .05, i*.1)) } }}),
    txt(`<p>Naquela mesma noite, Shasta subiu nas costas de Bri, e os dois fugiram para o norte, sob a lua.</p>${dica("leve o Shasta até o Bri")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, dur: 2.2, pecas: [fundo(F.montanhas(true)), ...estrelas(6),
    bri({x: 6, z: 54, in: .08, idle: "flutua"}), pp("shasta", {rosto: "feliz"}, {x: 8, z: 55, w: 10, lift: 7, in: .1, idle: "flutua"}),
    txt(`<p>Começava ali a grande aventura de um menino e seu cavalo.</p>`, {in: .1, out: .8}),
    fim(`<p><b>Continua no capítulo 2...</b></p>`, "cavalo2"),
  ]},
  ];
}

/* ---------- Capítulo 2 · Os leões na noite ---------- */
function cap2(api){
  const {falas, fala, onomatopeia, tom} = api;
  let quedas = 0;
  return [
  {fundo: P.noite, dur: 1.5, pecas: [fundo(F.noite()), ...capa(3, T3, 2, "Os leões na noite")]},
  {fundo: P.areia, pecas: [fundo(F.montanhas(false)),
    bri({x: 4, z: 48, in: .08}),
    pp("shasta", {rosto: "espanto"}, {x: 6, z: 49, w: 10, lift: 7, in: .1, toque: (p, e) => { quedas++; p.lift = quedas % 2 ? 0 : 7; onomatopeia(quedas % 2 ? "Tchibum! Caiu!" : "Upa!", e); tom(quedas % 2 ? 150 : 500, .2, "triangle", .05); if (quedas % 2) setTimeout(() => fala("— Segure com os joelhos! — disse Bri.", e), 500) }}),
    txt(`<p>Shasta nunca tinha andado a cavalo. Ele caiu... e caiu de novo... e de novo!</p><p>Bri ensinava com paciência (e às vezes dava risada).</p>${dica("toque no Shasta")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, pecas: [fundo(F.noite()), ...estrelas(6),
    bri({x: -14, z: 50, in: .08, idle: "treme"}), pp("shasta", {rosto: "espanto"}, {x: -12, z: 51, w: 10, lift: 7, in: .1, idle: "treme"}),
    som("ROAAR!", {x: 26, z: 30, w: 26, in: .14, lift: 20, idle: "treme"}),
    txt(`<p>Uma noite, ouviram um rugido no escuro: um <b>leão</b>! Bri saiu galopando o mais rápido que podia.</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.mar, pecas: [fundo(F.noite()),
    bri({x: -20, z: 50, in: .08}), huin({x: 18, z: 50, in: .1}),
    pp("aravis", {rosto: "bravo"}, {x: 20, z: 51, w: 10, lift: 7, in: .12}),
    ...[-36, 38].map((x, i) => ({svg: leao({cor: P.areia}), x, z: 30, w: 14, in: .14, out: .7, sai: "voa", vx: i ? 40 : -40, vr: 40, idle: "treme"})),
    txt(`<p>Do outro lado, outro cavalo corria também, com outra pessoa montada! E agora eram <b>dois leões</b>, um de cada lado, empurrando os dois cavalos para perto um do outro.</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.areia, pecas: [fundo(F.praia()),
    huin({x: 18, z: 48, in: .08, toque: falas(["— Eu sou a Huin.", "— Também sou de Nárnia!", "— Por favor, vamos juntos?"], () => tom(330, .3, "triangle", .04))}),
    pp("aravis", {rosto: "bravo"}, {x: -2, z: 54, in: .1, toque: falas(["— Eu sou Aravis Tarquina!", "— Não fale comigo, menino pescador.", "— Hmpf."])}),
    bri({x: -26, z: 48, in: .1, w: 22}), pp("shasta", {}, {x: -14, z: 58, in: .12}),
    txt(`<p>Os leões foram embora. A outra cavaleira era uma menina orgulhosa chamada <b>Aravis</b>. E a égua dela, a <b>Huin</b>, também era uma cavala falante de Nárnia!</p>${dica("toque na Aravis e na Huin")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.tijolo, pecas: [fundo(F.palacio()),
    pp("ahoshta", {}, {x: 20, z: 46, in: .08, toque: (p, e) => fala("— Hehehe... minha noivinha!", e)}),
    pp("aravis", {rosto: "bravo"}, {x: -8, z: 54, in: .1}),
    txt(`<p>Aravis contou sua história: o pai dela queria que ela se casasse com <b>Ahoshta</b>, um homem velho, feio e muito rico. Ela não quis! E fugiu de casa com a Huin.</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, dur: 2.2, pecas: [fundo(F.noite()), ...estrelas(6), {svg: fogueira(), x: 0, z: 46, w: 11, in: .1, idle: "pulsa", sombra: false},
    bri({x: -26, z: 50, w: 20, in: .1}), huin({x: 26, z: 50, w: 18, in: .1}), pp("shasta", {}, {x: -8, z: 60, w: 10, in: .12}), pp("aravis", {}, {x: 10, z: 60, w: 10, in: .14}),
    txt(`<p>Os quatro decidiram seguir juntos até Nárnia. Mas antes, teriam que passar por <b>Tashbaan</b>, a grande cidade do Tisroc.</p>`, {in: .1, out: .8}),
    fim(`<p><b>Continua no capítulo 3...</b></p>`, "cavalo3"),
  ]},
  ];
}

/* ---------- Capítulo 3 · Os portões de Tashbaan ---------- */
function cap3(api){
  const {falas, fala, onomatopeia, tom, sobre} = api;
  let sujo = 0;
  return [
  {fundo: P.amarelo, dur: 1.5, pecas: [fundo(F.cidade()), ...capa(3, T3, 3, "Os portões de Tashbaan")]},
  {fundo: P.areia, pecas: [fundo(F.cidade()),
    ...["bri", "huin"].map((n, i) => (n === "bri" ? bri : huin)({x: -16 + i*30, z: 50, in: .08 + i*.03, w: 20, toque: (p, e) => { sujo++; onomatopeia(["Lama!", "Splat!", "Sujinho!"][sujo % 3], e); tom(160 + sujo*20, .2, "sine", .04) }})),
    txt(`<p>Para não serem reconhecidos, eles se disfarçaram: sujaram os cavalos de lama, e Shasta e Aravis vestiram roupas velhas e rasgadas.</p>${dica("toque nos cavalos para sujar")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.tijolo, dur: 2, pecas: [fundo(F.cidade()),
    ...Array.from({length: 6}, (_, i) => pp(["soldado", "arsheesh", "tarcaa", "soldado", "ahoshta", "arsheesh"][i], {rosto: "serio"}, {x: -36 + i*14, z: 34 + (i % 2)*6, w: 10, in: .08 + i*.02, idle: "onda", move: true})),
    pp("shasta", {rosto: "espanto"}, {x: 22, z: 62, w: 11, in: .14}),
    txt(`<p><b>Tashbaan</b> era enorme! Casas em cima de casas, torres douradas, e gente, muita gente, empurrando e gritando pelas ruas.</p>${dica("arraste o povo para abrir caminho")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.mar, pecas: [fundo(F.cidade()),
    pp("edmundo", {}, {x: -14, z: 46, in: .08}), pp("susana", {}, {x: 2, z: 48, in: .1}),
    {svg: fauno({cachecol: P.tijolo}), x: 18, z: 50, w: 8, in: .12},
    pp("shasta", {rosto: "espanto"}, {x: 30, z: 60, in: .14}),
    txt(`<p>De repente, passou um grupo diferente: gente do norte, de pele clara e roupas coloridas, rindo e conversando. Eram os <b>narnianos</b>!</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.verde, pecas: [fundo(F.cidade()),
    pp("edmundo", {pose: "aceno", rosto: "bravo"}, {x: -6, z: 48, in: .08, toque: falas(["— Corin! Onde você estava?", "— Sua mãe... quer dizer, a rainha estava preocupada!", "— Venha já com a gente!"])}),
    pp("shasta", {rosto: "espanto"}, {x: 16, z: 56, in: .1}),
    som("?!", {x: 16, z: 46, w: 10, fs: 7, in: .2, lift: 26}),
    txt(`<p>Um deles, o <b>rei Edmundo</b>, olhou para Shasta e gritou: — Príncipe <b>Corin</b>! Até que enfim!</p><p>Eles acharam que Shasta era outro menino!</p>${dica("toque no rei")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, dur: 2.2, pecas: [fundo(F.palacio()),
    pp("edmundo", {}, {x: -14, z: 52, in: .1}), pp("shasta", {rosto: "espanto"}, {x: 6, z: 58, in: .12}),
    bri({x: 36, z: 70, w: 14, in: .14, idle: "treme"}),
    txt(`<p>E levaram Shasta embora, para um palácio... deixando Bri, Huin e Aravis sozinhos no meio da multidão!</p>`, {in: .1, out: .8}),
    fim(`<p><b>Continua no capítulo 4...</b></p>`, "cavalo4"),
  ]},
  ];
}

/* ---------- Capítulo 4 · Shasta e os narnianos ---------- */
function cap4(api){
  const {falas, fala, onomatopeia, tom, sobre} = api;
  const boca = pp("shasta", {rosto: "feliz"}, {x: -10, z: 54, in: .1});
  const comida = (i) => ({svg: Q.svg("0 0 80 60", [`<path d="${Q.blob(40, 32, 32, 22, 10, .1, 2)}" fill="${P.tijolo}" ${Q.K(4)}/>`, `<path d="M10 50 Q40 -10 70 50Z" fill="${P.amarelo}" ${Q.K(4)}/>`, `<circle cx="40" cy="32" r="24" fill="${P.verde}" ${Q.K(4)}/><circle cx="32" cy="26" r="5" fill="${P.papel}"/>`][i]),
    x: 26 + i*8, z: 76 + (i % 2)*6, w: 6, move: true, in: .14 + i*.03, idle: "flutua", solta: (p, e) => { if (sobre(e, [boca])){ p.some = true; onomatopeia(["Nham!", "Hmm!", "Delícia!"][i], e); tom(700 + i*100, .15, "triangle", .04) } }});
  return [
  {fundo: P.verde, dur: 1.5, pecas: [fundo(F.palacio()), ...capa(3, T3, 4, "Shasta e os narnianos")]},
  {fundo: P.mar, pecas: [fundo(F.salao(P.papel, P.mar)),
    pp("susana", {rosto: "feliz"}, {x: 10, z: 48, in: .08, toque: falas(["— Corin, que susto você nos deu!", "— Coma alguma coisa, meu querido.", "— Está tudo bem agora."])}),
    pp("shasta", {rosto: "espanto"}, {x: -10, z: 56, in: .1}),
    txt(`<p>No palácio, a linda <b>rainha Susana</b> abraçou Shasta. Ele não teve coragem de dizer que não era o Corin.</p>${dica("toque na rainha")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.amarelo, pecas: [fundo(F.salao(P.papel, P.mar)),
    {svg: Q.mesa(), x: 4, z: 46, w: 30, in: .08}, boca, comida(0), comida(1), comida(2),
    txt(`<p>Trouxeram comida para ele: lagosta, frutas, doces e sorvete! Shasta nunca tinha comido nada tão gostoso.</p>${dica("dê a comida para o Shasta")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.tijolo, pecas: [fundo(F.salao(P.papel, P.mar)),
    pp("rabadash", {}, {x: 24, z: 40, w: 12, in: .08, idle: "flutua", lift: 8, sombra: false}),
    {svg: Q.nuvem(4), x: 24, z: 40, w: 26, in: .06, lift: 4, sombra: false},
    pp("susana", {rosto: "serio"}, {x: -16, z: 52, in: .1}), pp("edmundo", {rosto: "serio"}, {x: 0, z: 54, in: .12}),
    txt(`<p>Então Shasta ouviu os adultos conversando: o príncipe <b>Rabadash</b>, filho do Tisroc, queria se casar com a rainha Susana à força. E ela não queria!</p><p>Os narnianos precisavam fugir de Tashbaan sem ninguém perceber.</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.mar, pecas: [fundo(F.mar()),
    {svg: Q.navio(P.papel), x: 10, z: 30, w: 34, in: .08, idle: "onda", move: true, limite: [-30, 40, 20, 50]},
    {svg: fauno({cachecol: P.tijolo}), x: -18, z: 56, w: 9, in: .1, toque: falas(["— Eu sou o Tumnus!", "— Tive uma ideia!", "— Vamos dar uma festa no navio... e fugir de noite!"], () => tom(587, .3, "triangle", .04))},
    txt(`<p>O fauno <b>Tumnus</b> teve uma ideia: eles iam fingir que davam uma festa no navio... e, de noite, soltariam as velas e iriam embora para casa!</p>${dica("toque no fauno")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, dur: 2.2, pecas: [fundo(F.salao(P.papel, P.noite)),
    pp("shasta", {rosto: "espanto"}, {x: -10, z: 56, in: .1}), pp("corin", {pose: "aceno", rosto: "feliz"}, {x: 22, z: 44, in: .14, lift: 6}),
    {svg: Q.svg("0 0 120 140", `<path d="M10 136 L10 20 Q60 -10 110 20 L110 136Z" fill="${P.noite}" ${Q.K(6)}/>`), x: 22, z: 36, w: 16, in: .1, sombra: false},
    txt(`<p>Quando Shasta ficou sozinho no quarto, alguém pulou pela janela: um menino <b>igualzinho a ele</b>! Era o verdadeiro príncipe Corin!</p>`, {in: .1, out: .8}),
    fim(`<p><b>Continua no capítulo 5...</b></p>`, "cavalo5"),
  ]},
  ];
}

/* ---------- Capítulo 5 · O príncipe Corin ---------- */
function cap5(api){
  const {falas, fala, onomatopeia, tom} = api;
  return [
  {fundo: P.tijolo, dur: 1.5, pecas: [fundo(F.palacio()), ...capa(3, T3, 5, "O príncipe Corin")]},
  {fundo: P.verde, pecas: [fundo(F.salao(P.papel, P.noite)),
    pp("corin", {rosto: "feliz"}, {x: 12, z: 52, in: .08, toque: falas(["— Você é idêntico a mim!", "— Eu briguei com um menino que falou mal da rainha.", "— Ganhei! Mas fiquei com o olho roxo."])}),
    pp("shasta", {rosto: "espanto"}, {x: -10, z: 54, in: .1}),
    txt(`<p>Os dois meninos se olharam, espantados. Eram iguais, como dois pingos d'água!</p><p>Corin era o príncipe da <b>Arquelândia</b>, um reino vizinho de Nárnia.</p>${dica("toque no Corin")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.amarelo, pecas: [fundo(F.salao(P.papel, P.noite)),
    pp("corin", {rosto: "feliz", pose: "aceno"}, {x: 12, z: 52, in: .08}),
    pp("shasta", {rosto: "feliz"}, {x: -10, z: 54, in: .1, toque: (p, e) => fala("— Eu preciso voltar para os meus amigos!", e)}),
    txt(`<p>Shasta contou sua história e disse que precisava ir embora, antes que o verdadeiro Corin fosse descoberto.</p><p>— Saia pelo telhado — disse Corin. — E vá até os <b>Túmulos</b>, fora da cidade.</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, dur: 2, pecas: [
    fundo(Q.svg("0 0 640 240", `<path d="M0 240 L0 120 L120 120 L120 80 L260 80 L260 140 L400 140 L400 60 L520 60 L520 110 L640 110 L640 240Z" fill="${P.areia}" ${Q.K(6)}/>`)),
    ...estrelas(7),
    pp("shasta", {rosto: "serio"}, {x: -30, z: 44, w: 11, in: .1, move: true, limite: [-46, 46, 30, 70], solta: (p, e) => { onomatopeia("Pula!", e); tom(600, .15, "triangle", .04) }}),
    txt(`<p>Shasta subiu pela janela e foi pulando de telhado em telhado, no escuro, com o coração batendo forte.</p>${dica("arraste o Shasta pelos telhados")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, pecas: [fundo(F.cidade()), ...estrelas(6),
    pp("shasta", {rosto: "serio"}, {x: 10, z: 54, in: .08}),
    {svg: Q.svg("0 0 200 120", `<path d="M10 116 L10 30 Q100 -20 190 30 L190 116Z" fill="${P.pedra}" ${Q.K(6)}/><path d="M80 116 L80 60 L120 60 L120 116Z" fill="${P.tinta}" ${Q.K(4)}/>`), x: -24, z: 30, w: 24, in: .1},
    txt(`<p>Ele saiu pelos portões da cidade, atravessou o rio, e foi andando pela areia até os velhos <b>Túmulos</b>, uns casarões de pedra no deserto.</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.tinta, dur: 2.2, pecas: [fundo(F.tumulos()), ...estrelas(6),
    pp("shasta", {rosto: "espanto"}, {x: 0, z: 56, in: .1}),
    txt(`<p>Lá estava tudo escuro e silencioso. Nem sinal de Bri, de Huin ou de Aravis.</p><p>Shasta estava sozinho.</p>`, {in: .1, out: .8}),
    fim(`<p><b>Continua no capítulo 6...</b></p>`, "cavalo6"),
  ]},
  ];
}

const mini = e => N.peca(`<span class="bicho">${e}</span>`, {x: 0, y: 0, w: 100, e: "fade", c: "emoji"});
N.capitulo({id: "cavalo1", curto: "Shasta foge de casa", popup: true, mini: mini("🐴"), cenas: cap1}, "cavalo");
N.capitulo({id: "cavalo2", curto: "Os leões na noite", popup: true, mini: mini("🦁"), cenas: cap2}, "cavalo");
N.capitulo({id: "cavalo3", curto: "Os portões de Tashbaan", popup: true, mini: mini("🏙️"), cenas: cap3}, "cavalo");
N.capitulo({id: "cavalo4", curto: "Shasta e os narnianos", popup: true, mini: mini("👑"), cenas: cap4}, "cavalo");
N.capitulo({id: "cavalo5", curto: "O príncipe Corin", popup: true, mini: mini("👦"), cenas: cap5}, "cavalo");
})();
