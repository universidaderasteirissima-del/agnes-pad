"use strict";
/* ============ O Cavalo e seu Menino · Capítulos 6 a 10 (livro pop-up a nanquim) ============ */
(function(){
const N = window.Narnia, Q = window.Nanquim, E = window.CavElenco; if (!N || !Q || !E) return;
const {P, leao, fogueira, F, txt, dica, fundo, fim, capa, som} = Q;
const {pp, bri, huin, aslam, estrelas, balao, T3} = E;

/* ---------- Capítulo 6 · O gato dos túmulos ---------- */
function cap6(api){
  const {falas, fala, onomatopeia, tom, sobre} = api;
  const gato = {svg: Q.gato(P.tinta), x: 18, z: 52, w: 9, in: .1, move: true, idle: "balanca", toque: (p, e) => { onomatopeia("Rrrrron...", e); tom(90, .6, "sine", .05) }};
  return [
  {fundo: P.tinta, dur: 1.5, pecas: [fundo(F.tumulos()), ...capa(3, T3, 6, "O gato dos túmulos"), ...estrelas(5)]},
  {fundo: P.noite, pecas: [fundo(F.tumulos()), ...estrelas(7),
    pp("shasta", {rosto: "espanto"}, {x: -6, z: 56, in: .08, idle: "treme"}),
    txt(`<p>A noite caiu nos Túmulos. Shasta estava com fome, com frio... e com <b>medo</b>. Dizem que lá era assombrado!</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.mar, pecas: [fundo(F.tumulos()), ...estrelas(6),
    pp("shasta", {rosto: "feliz"}, {x: -10, z: 56, in: .08}), gato,
    txt(`<p>Então apareceu um <b>gato</b> grande, de olhos verdes e brilhantes. Ele se encostou nas costas do Shasta, quentinho, e ficou ronronando.</p><p>Shasta se sentiu menos sozinho.</p>${dica("toque no gato")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.tinta, pecas: [fundo(F.deserto()), ...estrelas(5),
    ...[-30, 28, 40].map((x, i) => ({svg: Q.chacal(), x, z: 34 + i*4, w: 12, in: .1 + i*.04, idle: "treme", move: true, toque: (p, e) => { onomatopeia("Auuuu!", e); tom(520 - i*40, .6, "sawtooth", .03) }})),
    pp("shasta", {rosto: "espanto"}, {x: 0, z: 58, in: .12}),
    txt(`<p>Mais tarde, chegaram os <b>chacais</b>, uivando no deserto. Auuuu! Shasta tremeu inteiro.</p>${dica("toque nos chacais")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.amarelo, pecas: [fundo(balao(5)),
    {svg: leao(), x: 10, z: 40, w: 26, in: .08, idle: "flutua"},
    ...[-30, 36].map((x, i) => ({svg: Q.chacal(), x, z: 60, w: 10, in: .1, out: .5, sai: "voa", vx: i ? 50 : -50, vr: 120})),
    pp("shasta", {rosto: "espanto"}, {x: -16, z: 60, w: 10, in: .1}),
    som("ROAR!", {x: 10, z: 30, w: 26, in: .14, out: .6, lift: 24}),
    txt(`<p>De repente, surgiu um animal enorme, grande como um <b>leão</b>! Os chacais fugiram correndo. E o animal deitou do lado do Shasta... e ele dormiu.</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.areia, pecas: [fundo(F.deserto()),
    {svg: Q.sol(), x: 30, z: 8, w: 14, lift: 26, in: .08, sombra: false, idle: "gira"},
    pp("shasta", {rosto: "serio"}, {x: -6, z: 56, in: .1}), {svg: Q.gato(P.tinta), x: 16, z: 58, w: 7, in: .12},
    txt(`<p>De manhã, o sol estava muito quente, e o gato tinha ido embora. Shasta esperou e esperou... o dia inteiro, ali na sombra dos túmulos.</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, dur: 2.2, pecas: [fundo(F.tumulos()), ...estrelas(6),
    pp("shasta", {rosto: "dorme"}, {x: 0, z: 56, in: .1, ang: .4}),
    txt(`<p>E onde estariam Aravis, Bri e Huin? Vamos voltar um pouquinho na história para descobrir...</p>`, {in: .1, out: .8}),
    fim(`<p><b>Continua no capítulo 7...</b></p>`, "cavalo7"),
  ]},
  ];
}

/* ---------- Capítulo 7 · Aravis em Tashbaan ---------- */
function cap7(api){
  const {falas, fala, onomatopeia, tom, sobre} = api;
  const sofa = {svg: Q.svg("0 0 260 140", `<path d="M10 60 Q10 20 50 20 L210 20 Q250 20 250 60 L250 130 L10 130Z" fill="${P.tijolo}" ${Q.K(6)}/><path d="M30 80 L230 80 L230 120 L30 120Z" fill="${P.amarelo}" ${Q.K(5)}/>`), x: 10, z: 42, w: 30, in: .08};
  let escondida = false;
  return [
  {fundo: P.magia, dur: 1.5, pecas: [fundo(F.cidade()), ...capa(3, T3, 7, "Aravis em Tashbaan")]},
  {fundo: P.areia, pecas: [fundo(F.cidade()),
    pp("lasaraleen", {}, {x: 14, z: 46, in: .08, lift: 6, toque: falas(["— Aravis!! Querida!", "— Que roupa horrorosa é essa?!", "— Você precisa ver meus vestidos novos!", "— E as festas, querida, as festas!"], () => tom(880, .1, "square", .03))}),
    pp("aravis", {rosto: "espanto"}, {x: -10, z: 56, in: .1}),
    txt(`<p>Enquanto isso, na cidade, Aravis foi vista por uma velha amiga: <b>Lasaraleen</b>, uma moça rica que adorava roupas, festas e fofocas.</p>${dica("toque na Lasaraleen")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.tijolo, pecas: [fundo(F.palacio()),
    pp("lasaraleen", {rosto: "feliz"}, {x: 10, z: 50, in: .08}),
    pp("aravis", {rosto: "serio"}, {x: -10, z: 52, in: .1, toque: (p, e) => fala("— Lasaraleen, por favor, me ajude a fugir!", e)}),
    txt(`<p>Aravis contou tudo. Lasaraleen achou um absurdo não querer casar com o rico Ahoshta... mas aceitou ajudar a amiga.</p><p>— Tem um portãozinho no jardim do palácio, perto do rio — disse ela.</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.verde, pecas: [fundo(F.jardim()),
    pp("aravis", {rosto: "serio"}, {x: -26, z: 60, in: .08, move: true, limite: [-46, 46, 30, 76]}),
    pp("lasaraleen", {rosto: "espanto"}, {x: -12, z: 62, in: .1}),
    txt(`<p>À noite, as duas entraram escondidas no palácio do Tisroc, andando nas pontas dos pés pelos corredores dourados.</p>${dica("arraste a Aravis pelo palácio")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.amarelo, dur: 2, pecas: [fundo(F.salao(P.amarelo, P.noite)), sofa,
    pp("aravis", {rosto: "espanto"}, {x: -30, z: 70, in: .1, move: true, solta: (p, e) => { if (sobre(e, [sofa]) && !escondida){ escondida = true; p.some = true; onomatopeia("Psiu! Escondida!", e); tom(300, .3, "sine", .04) } }}),
    som("Passos!", {x: 30, z: 26, w: 22, in: .16, lift: 20, idle: "treme"}),
    txt(`<p>Mas de repente ouviram passos! Alguém vinha vindo! As duas se esconderam depressa atrás de um <b>sofá</b> enorme.</p>${dica("esconda a Aravis atrás do sofá")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, dur: 2.2, pecas: [fundo(F.salao(P.amarelo, P.noite)),
    {svg: sofa.svg, x: -10, z: 50, w: 28, in: .08},
    pp("tisroc", {}, {x: 18, z: 36, w: 13, in: .12}),
    txt(`<p>E quem entrou na sala foi ninguém menos que o <b>Tisroc</b>, o grande rei da Calormânia!</p>`, {in: .1, out: .8}),
    fim(`<p><b>Continua no capítulo 8...</b></p>`, "cavalo8"),
  ]},
  ];
}

/* ---------- Capítulo 8 · O plano de Rabadash ---------- */
function cap8(api){
  const {falas, fala, onomatopeia, tom} = api;
  return [
  {fundo: P.tijolo, dur: 1.5, pecas: [fundo(F.palacio()), ...capa(3, T3, 8, "O plano de Rabadash")]},
  {fundo: P.amarelo, pecas: [fundo(F.salao(P.amarelo, P.noite)),
    pp("tisroc", {}, {x: -14, z: 44, in: .08, toque: falas(["— Calma, meu filho.", "— Hmmm, deixe-me pensar...", "— Que os deuses te protejam."])}),
    pp("rabadash", {pose: "espada"}, {x: 10, z: 46, in: .1, toque: falas(["— Eu quero a rainha Susana!", "— Vou atacar a Arquelândia!", "— E depois Nárnia!"], () => tom(110, .3, "sawtooth", .05))}),
    pp("ahoshta", {}, {x: 30, z: 50, in: .12, idle: "treme"}),
    txt(`<p>Com o Tisroc vieram o príncipe <b>Rabadash</b>, muito bravo, e o velho Ahoshta. Rabadash estava furioso: a rainha Susana tinha fugido no navio!</p>${dica("toque no Rabadash e no Tisroc")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.tinta, dur: 2, pecas: [fundo(F.montanhas(true)),
    {svg: F.castelo(P.pedra, P.verde), x: 16, z: 14, w: 40, in: .08, sombra: false},
    ...Array.from({length: 6}, (_, i) => ({svg: Q.cavalo({cor: P.tinta, sela: P.tijolo}), x: -40 + i*7, z: 64 - i*3, w: 9, in: .1 + i*.03, idle: "flutua", move: true})),
    txt(`<p>E então Rabadash contou seu plano: ia levar <b>duzentos cavaleiros</b>, atravessar o deserto, e atacar de surpresa o castelo de <b>Anvard</b>, na Arquelândia.</p><p>Depois, iria até Nárnia pegar a rainha.</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.mar, pecas: [fundo(F.salao(P.amarelo, P.noite)),
    {svg: Q.svg("0 0 260 140", `<path d="M10 60 Q10 20 50 20 L210 20 Q250 20 250 60 L250 130 L10 130Z" fill="${P.tijolo}" ${Q.K(6)}/>`), x: -6, z: 50, w: 28, in: .08},
    pp("aravis", {rosto: "espanto"}, {x: -6, z: 46, w: 10, in: .12, lift: 2}),
    som("!!!", {x: -6, z: 40, w: 12, fs: 7, in: .2, lift: 26}),
    txt(`<p>Atrás do sofá, Aravis ouviu tudo! Ela precisava avisar alguém... antes que o exército de Rabadash chegasse.</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, pecas: [fundo(F.rio()), ...estrelas(6),
    pp("aravis", {rosto: "serio"}, {x: 10, z: 50, in: .08}),
    {svg: Q.barco(), x: 10, z: 56, w: 18, in: .1, idle: "onda", move: true, limite: [-30, 40, 40, 70]},
    pp("lasaraleen", {pose: "aceno"}, {x: -24, z: 44, w: 11, in: .1}),
    txt(`<p>Quando todos saíram, Lasaraleen levou Aravis até o <b>portãozinho do rio</b>. As duas se despediram, e Aravis atravessou a água num barquinho.</p>${dica("arraste o barco")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, dur: 2.2, pecas: [fundo(F.tumulos()), ...estrelas(6),
    pp("aravis", {rosto: "feliz"}, {x: -16, z: 56, in: .1}), pp("shasta", {rosto: "feliz", pose: "aceno"}, {x: 6, z: 56, in: .12}),
    bri({x: 30, z: 52, w: 18, in: .14}),
    txt(`<p>E nos Túmulos, finalmente, todos se encontraram: Shasta, Aravis, Bri e Huin! Não havia tempo a perder.</p>`, {in: .1, out: .8}),
    fim(`<p><b>Continua no capítulo 9...</b></p>`, "cavalo9"),
  ]},
  ];
}

/* ---------- Capítulo 9 · Através do deserto ---------- */
function cap9(api){
  const {falas, fala, onomatopeia, tom, sobre} = api;
  const agua = {svg: Q.svg("0 0 200 80", `<path d="${Q.blob(100, 42, 92, 30, 14, .1, 3)}" fill="${P.mar}" ${Q.K(5)}/><path d="M50 40 Q70 30 90 40 M110 46 Q130 36 150 46" fill="none" stroke="${P.magia}" stroke-width="5"/>`), x: 20, z: 52, w: 22, in: .08, deitado: true, sombra: false};
  let beberam = 0;
  return [
  {fundo: P.amarelo, dur: 1.5, pecas: [fundo(F.deserto()), ...capa(3, T3, 9, "Através do deserto")]},
  {fundo: P.noite, pecas: [fundo(F.deserto()), ...estrelas(7), {svg: Q.lua(), x: 36, z: 6, w: 8, lift: 26, in: .08, sombra: false},
    bri({x: -12, z: 50, in: .08, idle: "flutua"}), pp("shasta", {}, {x: -10, z: 51, w: 10, lift: 7, in: .1, idle: "flutua"}),
    huin({x: 16, z: 54, in: .1, idle: "flutua"}), pp("aravis", {}, {x: 18, z: 55, w: 10, lift: 7, in: .12, idle: "flutua"}),
    txt(`<p>Eles galoparam a noite inteira pelo <b>deserto</b>, na direção de uma estrela no norte. Só areia, areia e mais areia!</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.tijolo, pecas: [fundo(F.deserto()),
    {svg: Q.sol(), x: 30, z: 8, w: 14, lift: 26, in: .08, sombra: false, idle: "gira", toque: (p, e) => { onomatopeia("Que calor!", e); tom(1000, .1, "square", .03) }},
    bri({x: -14, z: 52, in: .1, idle: "treme"}), huin({x: 14, z: 54, in: .12, idle: "treme"}),
    txt(`<p>De dia, o sol queimava como fogo. Os cavalos estavam cansados, e todos tinham muita, muita sede.</p>${dica("toque no sol")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.verde, pecas: [fundo(F.oasis()), agua,
    ...[["bri", -24], ["huin", -8]].map(([n, x]) => (n === "bri" ? bri : huin)({x, z: 72, w: 16, in: .1, move: true, solta: (p, e) => { if (sobre(e, [agua]) && !p.bebeu){ p.bebeu = true; beberam++; onomatopeia("Glub glub!", e); tom(400, .3, "sine", .05) } }})),
    txt(`<p>Até que, no fim do dia, acharam um <b>vale verdinho</b> com um riacho de água fresca! Que alegria!</p>${dica("leve os cavalos até a água")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.mar, pecas: [fundo(F.oasis()),
    ...[["shasta", -24], ["aravis", -8]].map(([n, x]) => pp(n, {rosto: "dorme"}, {x, z: 60, w: 10, in: .1, ang: .4})),
    bri({x: 14, z: 54, w: 18, in: .12}), huin({x: 30, z: 56, w: 16, in: .14}),
    som("zzz", {x: -16, z: 52, w: 14, fs: 5, in: .2, lift: 16, idle: "flutua"}),
    txt(`<p>Eles estavam tão cansados que dormiram demais! E quando acordaram, Bri ficou enrolando, comendo grama, dizendo que um cavalo precisa de seu lanchinho...</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.tinta, dur: 2.2, pecas: [fundo(F.montanhas(true)),
    ...Array.from({length: 5}, (_, i) => ({svg: Q.cavalo({cor: P.tinta, sela: P.tijolo}), x: -40 + i*6, z: 30, w: 7, in: .1 + i*.03, idle: "flutua"})),
    bri({x: 22, z: 60, w: 18, in: .1}),
    txt(`<p>Então ouviram um barulho atrás deles: era o exército de <b>Rabadash</b>! Eles tinham que correr, já!</p>`, {in: .1, out: .8}),
    fim(`<p><b>Continua no capítulo 10...</b></p>`, "cavalo10"),
  ]},
  ];
}

/* ---------- Capítulo 10 · O eremita da fronteira ---------- */
function cap10(api){
  const {falas, fala, onomatopeia, tom} = api;
  let coragem = false;
  return [
  {fundo: P.verde, dur: 1.5, pecas: [fundo(F.cabana()), ...capa(3, T3, 10, "O eremita da fronteira")]},
  {fundo: P.amarelo, pecas: [fundo(F.montanhas(true)),
    bri({x: -16, z: 52, in: .08, idle: "flutua"}), huin({x: 12, z: 54, in: .1, idle: "flutua"}),
    {svg: leao(), x: 34, z: 40, w: 18, in: .12, idle: "flutua"}, som("ROAR!", {x: 34, z: 34, w: 20, in: .16, lift: 20}),
    txt(`<p>Eles correram como nunca. Mas um <b>leão</b> apareceu atrás deles e começou a perseguir os cavalos!</p><p>Huin estava ficando para trás...</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.tijolo, dur: 2, pecas: [fundo(F.montanhas(true)),
    pp("shasta", {pose: "aceno", rosto: "bravo"}, {x: 0, z: 56, in: .08, toque: (p, e) => { if (coragem) return; coragem = true; onomatopeia("Vá embora, leão!", e); [392, 523, 659].forEach((f, i) => tom(f, .3, "triangle", .05, i*.1)) }}),
    {svg: leao(), x: 24, z: 44, w: 22, in: .1},
    huin({x: -26, z: 52, w: 18, in: .1}), pp("aravis", {rosto: "espanto"}, {x: -24, z: 53, w: 9, lift: 6, in: .12}),
    txt(`<p>Então Shasta fez uma coisa muito corajosa: pulou do Bri e correu para defender a Huin e a Aravis, mesmo sem espada!</p>${dica("toque no Shasta")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.verde, pecas: [fundo(F.cabana()),
    pp("eremita", {}, {x: -6, z: 46, in: .08, toque: falas(["— Entrem, entrem depressa!", "— Eu esperava por vocês.", "— Aqui vocês estão seguros."])}),
    {svg: Q.porta(), x: 20, z: 40, w: 12, in: .08},
    txt(`<p>O leão deu uma arranhada nas costas da Aravis... e foi embora. Na frente deles, um portão se abriu: era a casa de um velhinho de barba branca, até os pés — o <b>Eremita</b>.</p>${dica("toque no eremita")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.magia, pecas: [fundo(F.cabana()),
    pp("eremita", {pose: "aceno"}, {x: -24, z: 46, in: .08, toque: (p, e) => fala("— Corra! Avise o rei Luna da Arquelândia!", e)}),
    pp("shasta", {rosto: "serio"}, {x: 20, z: 56, in: .1, move: true, limite: [-46, 46, 30, 80], solta: (p, e) => { onomatopeia("Correndo!", e); tom(700, .1, "square", .03) }}),
    txt(`<p>— Não pare agora! — disse o Eremita para Shasta. — Corra para o norte e avise o <b>rei Luna</b> que Rabadash vem aí!</p><p>E Shasta correu, sozinho, com as pernas tremendo de cansaço.</p>${dica("arraste o Shasta")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, dur: 2.2, pecas: [fundo(F.cabana()), ...estrelas(6),
    pp("eremita", {}, {x: -18, z: 50, in: .08}), pp("aravis", {rosto: "dorme"}, {x: -2, z: 56, in: .1, ang: .4}),
    bri({x: 22, z: 52, w: 18, in: .12}), huin({x: 34, z: 56, w: 16, in: .14}),
    txt(`<p>Enquanto isso, o Eremita cuidou da Aravis e dos cavalos. E o Bri ficou quietinho, envergonhado por ter fugido do leão.</p>`, {in: .1, out: .8}),
    fim(`<p><b>Continua no capítulo 11...</b></p>`, "cavalo11"),
  ]},
  ];
}

const mini = e => N.peca(`<span class="bicho">${e}</span>`, {x: 0, y: 0, w: 100, e: "fade", c: "emoji"});
N.capitulo({id: "cavalo6", curto: "O gato dos túmulos", popup: true, mini: mini("🐈‍⬛"), cenas: cap6}, "cavalo");
N.capitulo({id: "cavalo7", curto: "Aravis em Tashbaan", popup: true, mini: mini("🛋️"), cenas: cap7}, "cavalo");
N.capitulo({id: "cavalo8", curto: "O plano de Rabadash", popup: true, mini: mini("🗡️"), cenas: cap8}, "cavalo");
N.capitulo({id: "cavalo9", curto: "Através do deserto", popup: true, mini: mini("🏜️"), cenas: cap9}, "cavalo");
N.capitulo({id: "cavalo10", curto: "O eremita da fronteira", popup: true, mini: mini("🧙"), cenas: cap10}, "cavalo");
})();
