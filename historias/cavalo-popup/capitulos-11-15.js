"use strict";
/* ============ O Cavalo e seu Menino · Capítulos 11 a 15 (livro pop-up a nanquim) ============ */
(function(){
const N = window.Narnia, Q = window.Nanquim, E = window.CavElenco; if (!N || !Q || !E) return;
const {P, anao, leao, centauro, fauno, fogueira, F, txt, dica, fundo, fim, capa, som} = Q;
const {pp, bri, huin, aslam, estrelas, balao, T3} = E;

/* ---------- Capítulo 11 · O companheiro na névoa ---------- */
function cap11(api){
  const {falas, fala, onomatopeia, tom, sobre} = api;
  let nasceu = false;
  return [
  {fundo: P.pedra, dur: 1.5, pecas: [fundo(F.nevoa()), ...capa(3, T3, 11, "O companheiro na névoa")]},
  {fundo: P.verde, pecas: [fundo(F.floresta(P.verde)),
    pp("luna", {pose: "aceno"}, {x: 14, z: 46, in: .08, toque: falas(["— Rabadash? Atacando Anvard?", "— Rápido! Todos ao castelo!", "— Obrigado, menino corajoso!"], () => tom(262, .3, "triangle", .05))}),
    pp("shasta", {rosto: "serio"}, {x: -12, z: 56, in: .1}),
    txt(`<p>Shasta encontrou um grupo de caçadores na floresta. Era o <b>rei Luna</b>, um rei gordinho e alegre de barba branca! Shasta contou tudo, sem fôlego.</p>${dica("toque no rei Luna")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.pedra, pecas: [fundo(F.nevoa()),
    ...[-30, -6, 20].map((x, i) => ({svg: Q.nuvem(i + 2, P.papel), x, z: 30 + i*10, w: 30, lift: 6, in: .08 + i*.03, sombra: false, move: true, idle: "flutua"})),
    pp("shasta", {rosto: "espanto"}, {x: 0, z: 58, in: .12}),
    txt(`<p>Mas o cavalo de Shasta ficou para trás, e ele se perdeu numa <b>névoa</b> branca e espessa, na montanha. Não dava para ver nada!</p>${dica("arraste a névoa")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.tinta, dur: 2, pecas: [fundo(F.nevoa()),
    pp("shasta", {rosto: "espanto"}, {x: -16, z: 56, in: .08}),
    {svg: Q.svg("0 0 200 120", `<path d="${Q.blob(100, 70, 90, 44, 16, .2, 7)}" fill="${P.pedra}" opacity=".7" ${Q.K(4)}/>`), x: 16, z: 46, w: 28, in: .1, sombra: false, idle: "flutua",
      toque: falas(["— Conte-me suas tristezas.", "— Eu fui o leão que juntou você e Aravis.", "— Eu fui o gato nos Túmulos.", "— Eu empurrei o barquinho até a praia, quando você era bebê."], () => tom(110, 1, "sine", .06))},
    txt(`<p>Então Shasta percebeu: alguém estava andando do lado dele, no escuro. Alguém <b>enorme</b>, que respirava quente.</p><p>Uma voz grave e suave perguntou: — Por que está tão triste?</p>${dica("toque na sombra")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.amarelo, dur: 2, pecas: [fundo(balao(9)),
    aslam({x: 10, z: 36, w: 34, in: .08, toque: (p, e) => { onomatopeia("Eu mesmo.", e); [196, 247, 294, 392].forEach((f, i) => tom(f, 1, "sine", .05, i*.12)) }}, {brilho: true}),
    pp("shasta", {rosto: "espanto"}, {x: -24, z: 60, in: .12}),
    txt(`<p>— Quem é você? — perguntou Shasta.</p><p>— <b>Eu mesmo</b> — disse a voz, três vezes, cada vez de um jeito. E a névoa se abriu, e lá estava ele, dourado e brilhante: <b>Aslam</b>!</p>${dica("toque no Leão")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.verde, pecas: [fundo(F.montanhas(false)),
    {svg: Q.pegada(), x: 0, z: 50, w: 12, in: .08, deitado: true, sombra: false, toque: (p, e) => { if (nasceu) return; nasceu = true; onomatopeia("Uma fonte!", e); [523, 659, 784, 1046].forEach((f, i) => tom(f, .3, "sine", .04, i*.08)) }},
    ...[[-8, 46], [8, 48], [0, 40]].map(([x, z], i) => ({svg: Q.brilho(P.mar), x, z, w: 3, lift: 6 + i*4, in: .2 + i*.04, sombra: false, idle: "pisca"})),
    pp("shasta", {rosto: "feliz"}, {x: -24, z: 60, in: .1}),
    txt(`<p>Quando o Leão foi embora, ficou no chão uma <b>pegada enorme</b>. E dela começou a brotar uma água limpinha.</p><p>Shasta bebeu, lavou o rosto, e se sentiu forte de novo.</p>${dica("toque na pegada")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.mar, dur: 2.2, pecas: [fundo(F.floresta(P.verde)),
    pp("shasta", {rosto: "feliz", pose: "aceno"}, {x: 0, z: 56, in: .1}),
    txt(`<p>A névoa tinha passado. E Shasta descobriu onde estava: ele tinha atravessado a montanha de noite, sem perceber. Estava em <b>Nárnia</b>!</p>`, {in: .1, out: .8}),
    fim(`<p><b>Continua no capítulo 12...</b></p>`, "cavalo12"),
  ]},
  ];
}

/* ---------- Capítulo 12 · Shasta em Nárnia ---------- */
function cap12(api){
  const {falas, fala, onomatopeia, tom, sobre} = api;
  const boca = pp("shasta", {rosto: "feliz"}, {x: -8, z: 54, in: .1});
  const prato = (i) => ({svg: Q.svg("0 0 80 60", [`<ellipse cx="40" cy="34" rx="34" ry="20" fill="${P.papel}" ${Q.K(4)}/><circle cx="40" cy="32" r="10" fill="${P.amarelo}" ${Q.K(3)}/>`, `<path d="M10 30 Q40 10 70 30 Q40 50 10 30Z" fill="${P.tijolo}" ${Q.K(4)}/><path d="M20 30 L60 30" stroke="${P.papel}" stroke-width="4"/>`, `<path d="M20 40 Q40 0 60 40Z" fill="${P.marrom}" ${Q.K(4)}/><path d="M34 40 L34 56 L46 56 L46 40" fill="${P.papel}" ${Q.K(4)}/>`][i]),
    x: 26 + i*8, z: 76 + (i % 2)*6, w: 6, move: true, in: .14 + i*.03, idle: "flutua", solta: (p, e) => { if (sobre(e, [boca])){ p.some = true; onomatopeia(["Ovo!", "Bacon!", "Cogumelo!"][i], e); tom(600 + i*120, .15, "triangle", .04) } }});
  return [
  {fundo: P.verde, dur: 1.5, pecas: [fundo(F.floresta(P.verde)), ...capa(3, T3, 12, "Shasta em Nárnia")]},
  {fundo: P.amarelo, pecas: [fundo(F.floresta(P.verde)),
    {svg: Q.ourico(), x: 16, z: 54, w: 8, in: .1, idle: "treme", toque: falas(["— Bom dia! Bom dia!", "— Rabadash? Que horror!", "— Vou espalhar a notícia!"], () => tom(1200, .08, "square", .03))},
    pp("shasta", {rosto: "espanto"}, {x: -12, z: 56, in: .1}),
    txt(`<p>O primeiro narniano que Shasta conheceu foi um <b>ouriço</b> falante, todo espinhudo e muito simpático.</p>${dica("toque no ouriço")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.tijolo, pecas: [fundo(F.cabana()),
    ...[0, 1, 2].map(i => ({svg: anao({barba: [P.tijolo, P.juba, P.marrom][i], capuz: [P.verde, P.mar, P.tijolo][i]}), x: -36 + i*10, z: 54 + (i % 2)*4, w: 9, in: .1 + i*.03, toque: falas(["— Café da manhã!", "— Mais um ovinho?", "— Coma, coma!"])})),
    boca, prato(0), prato(1), prato(2),
    txt(`<p>Depois, três <b>anões</b> levaram Shasta para a casinha deles e fizeram o melhor café da manhã do mundo: ovos, bacon, cogumelos e torradas!</p>${dica("dê a comida para o Shasta")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.mar, dur: 2, pecas: [fundo(F.floresta(P.verde)),
    {svg: centauro({cor: P.marrom, barba: P.tinta}), x: -24, z: 40, w: 16, in: .08, idle: "onda"},
    {svg: Q.urso(), x: -6, z: 42, w: 11, in: .1, idle: "onda"},
    {svg: Q.bandeira(P.verde, P.amarelo), x: 10, z: 34, w: 6, in: .1, idle: "balanca"},
    pp("edmundo", {}, {x: 22, z: 44, w: 12, in: .12, idle: "onda"}),
    pp("shasta", {rosto: "espanto"}, {x: 34, z: 62, w: 10, in: .14}),
    txt(`<p>De repente, um exército passou: centauros, ursos, anões, gigantes, com bandeiras e trombetas! Era o exército de Nárnia, indo ajudar a Arquelândia!</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.verde, pecas: [fundo(F.floresta(P.verde)),
    pp("corin", {pose: "aceno", rosto: "feliz"}, {x: 10, z: 52, in: .08, toque: falas(["— Shasta! Você aqui!", "— Venha com a gente para a batalha!", "— Eu fugi dos adultos! Shhh!"])}),
    pp("shasta", {rosto: "feliz"}, {x: -10, z: 54, in: .1}),
    txt(`<p>E quem estava lá? O príncipe <b>Corin</b>! — Venha comigo! — disse ele. E Shasta, que nunca tinha segurado uma espada, foi junto para a batalha.</p>${dica("toque no Corin")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, dur: 2.2, pecas: [fundo(F.montanhas(true)), ...estrelas(6),
    pp("shasta", {armadura: true}, {x: -10, z: 56, in: .1}), pp("corin", {armadura: true}, {x: 10, z: 56, in: .12}),
    txt(`<p>Deram para os dois meninos uma cota de malha e um capacete. Eles marcharam a noite inteira, rumo ao castelo de <b>Anvard</b>.</p>`, {in: .1, out: .8}),
    fim(`<p><b>Continua no capítulo 13...</b></p>`, "cavalo13"),
  ]},
  ];
}

/* ---------- Capítulo 13 · A batalha de Anvard ---------- */
function cap13(api){
  const {falas, fala, onomatopeia, tom} = api;
  let bum = 0;
  return [
  {fundo: P.tijolo, dur: 1.5, pecas: [fundo(F.castelo(P.pedra, P.verde)), ...capa(3, T3, 13, "A batalha de Anvard")]},
  {fundo: P.pedra, dur: 2, pecas: [fundo(F.castelo(P.pedra, P.verde)),
    {svg: Q.svg("0 0 240 80", `<path d="M10 30 L200 30 L230 40 L200 50 L10 50Z" fill="${P.marrom}" ${Q.K(6)}/><path d="M200 30 Q240 20 236 40 Q240 60 200 50Z" fill="${P.pedra}" ${Q.K(5)}/>`), x: -2, z: 40, w: 24, in: .08, lift: 2,
      toque: (p, e) => { bum++; onomatopeia(["BUM!", "BAM!", "BUUM!"][bum % 3], e); tom(70, .4, "sawtooth", .06) }},
    pp("rabadash", {pose: "espada"}, {x: -24, z: 48, in: .1}), ...[-36, -12].map(x => pp("soldado", {}, {x, z: 52, w: 11, in: .12})),
    txt(`<p>O exército de Rabadash já estava no portão de Anvard, batendo com um tronco enorme para derrubar a porta: BUM! BUM!</p>${dica("toque no tronco")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.verde, dur: 2, pecas: [fundo(F.castelo(P.pedra, P.verde)),
    ...[-30, -14, 2, 18, 32].map((x, i) => ({svg: [centauro({cor: P.marrom}), Q.urso(), anao({barba: P.tijolo}), centauro({cor: P.tinta, barba: P.pedra}), Q.urso(P.tinta)][i], x, z: 30 + (i % 2)*8, w: [14, 11, 8, 14, 11][i], in: .08 + i*.04, move: true, idle: "onda",
      solta: (p, e) => { onomatopeia(["Avante!", "Por Nárnia!", "Uhuu!"][i % 3], e); tom(392 + i*60, .2, "square", .04) }})),
    som("TARARÁÁ!", {x: 0, z: 20, w: 40, in: .14, lift: 28}),
    txt(`<p>Mas então tocaram as trombetas: os <b>narnianos</b> chegaram! Centauros, ursos, anões e gigantes desceram da montanha!</p>${dica("arraste o exército de Nárnia")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.amarelo, pecas: [fundo(F.castelo(P.pedra, P.verde)),
    pp("luna", {pose: "espada"}, {x: -10, z: 50, in: .08}), pp("edmundo", {pose: "espada"}, {x: 10, z: 50, in: .1}),
    pp("corin", {pose: "espada", rosto: "bravo"}, {x: 26, z: 58, w: 10, in: .12, toque: (p, e) => fala("— Toma! Toma!", e)}),
    pp("shasta", {rosto: "espanto"}, {x: -28, z: 60, w: 10, in: .14, toque: (p, e) => fala("— Ai! Eu caí do cavalo!", e)}),
    txt(`<p>Foi uma grande confusão! O rei Luna e o rei Edmundo lutavam bravamente. Corin lutava como um leãozinho. E Shasta... caiu do cavalo e ficou escondido entre as patas!</p>${dica("toque nos meninos")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.tijolo, pecas: [
    fundo(Q.svg("0 0 640 240", `<path d="M0 240 L0 20 L640 20 L640 240Z" fill="${P.pedra}" ${Q.K(6)}/><path d="M300 40 L300 70 L330 70" fill="none" ${Q.K(10)}/>`)),
    pp("rabadash", {rosto: "bravo"}, {x: -4, z: 24, w: 13, lift: 16, in: .08, idle: "balanca", sombra: false, toque: falas(["— Me tirem daqui!", "— Eu sou o príncipe Rabadash!", "— Isso é uma afronta!"], () => tom(150, .2, "sawtooth", .04))}),
    som("Pendurado!", {x: 20, z: 30, w: 30, in: .16, lift: 30}),
    txt(`<p>E Rabadash? Ele pulou de um degrau para atacar... mas a armadura enganchou num gancho da parede, e ele ficou lá, <b>pendurado</b>, balançando as pernas, enquanto todo mundo ria!</p>${dica("toque no Rabadash")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.mar, pecas: [fundo(F.cabana()),
    {svg: Q.svg("0 0 200 120", `<ellipse cx="100" cy="60" rx="92" ry="52" fill="${P.mar}" ${Q.K(6)}/><path d="M50 60 Q100 30 150 60" fill="none" stroke="${P.magia}" stroke-width="6"/>`), x: 6, z: 46, w: 24, in: .08, deitado: true, sombra: false, toque: (p, e) => { onomatopeia("Vitória!", e); tom(784, .4, "sine", .04) }},
    pp("eremita", {}, {x: -22, z: 52, in: .1}), bri({x: 24, z: 50, w: 16, in: .12}), pp("aravis", {}, {x: 36, z: 58, w: 10, in: .14}),
    txt(`<p>Longe dali, o Eremita assistia a tudo pela água mágica do seu lago, e contava para Aravis e os cavalos: — Os narnianos venceram!</p>${dica("toque no lago mágico")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, dur: 2.2, pecas: [fundo(F.castelo(P.pedra, P.verde)), ...estrelas(6),
    pp("luna", {rosto: "feliz"}, {x: -10, z: 52, in: .08}), pp("shasta", {}, {x: 10, z: 56, in: .1}),
    txt(`<p>Depois da batalha, o rei Luna olhou para Shasta... e depois para Corin... e seus olhos se encheram de lágrimas.</p>`, {in: .1, out: .8}),
    fim(`<p><b>Continua no capítulo 14...</b></p>`, "cavalo14"),
  ]},
  ];
}

/* ---------- Capítulo 14 · Bri fica mais sábio ---------- */
function cap14(api){
  const {falas, fala, onomatopeia, tom} = api;
  let apareceu = false;
  return [
  {fundo: P.verde, dur: 1.5, pecas: [fundo(F.cabana()), ...capa(3, T3, 14, "Bri fica mais sábio")]},
  {fundo: P.amarelo, pecas: [fundo(F.cabana()),
    bri({x: 6, z: 48, in: .08, toque: falas(["— Aslam não é um leão de verdade, sabe?", "— É só um jeito de falar...", "— Ele é forte COMO um leão, entende?"], () => tom(220, .3, "triangle", .04))}),
    huin({x: -24, z: 54, w: 18, in: .1}), pp("aravis", {}, {x: 30, z: 58, w: 10, in: .12}),
    txt(`<p>Na casa do Eremita, Bri, sempre se achando o sabichão, explicava: — Aslam não pode ser um leão <b>de verdade</b>. Isso seria um absurdo!</p>${dica("toque no Bri")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.magia, dur: 2, pecas: [fundo(F.cabana()),
    aslam({x: 22, z: 34, w: 28, in: .08, toque: (p, e) => { if (apareceu) return; apareceu = true; fala("— Chegue mais perto, Bri. Toque em mim. Sinta o meu cheiro. Eu sou um animal de verdade.", e); tom(110, 1, "sine", .06) }}),
    bri({x: -20, z: 54, w: 22, in: .1, idle: "treme"}),
    som("!!!", {x: -20, z: 40, w: 12, fs: 7, in: .2, lift: 26}),
    txt(`<p>E nesse momento, por cima do muro, pulou um leão enorme e dourado. Era <b>Aslam</b>, de verdade!</p><p>Bri ficou tão envergonhado que tremia inteiro.</p>${dica("toque no Leão")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.verde, pecas: [fundo(F.cabana()),
    aslam({x: 18, z: 36, w: 26, in: .08}),
    huin({x: -20, z: 52, w: 20, in: .1, toque: (p, e) => fala("— Você é tão lindo... pode me comer, se quiser. Prefiro você a qualquer outro.", e)}),
    txt(`<p>Mas a Huin não teve medo. Ela foi devagarinho até o Leão e disse que ele era lindo.</p><p>Aslam deu um beijo no focinho dela: — Querida filha, eu sabia que você viria primeiro.</p>${dica("toque na Huin")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.mar, pecas: [fundo(F.cabana()),
    aslam({x: 18, z: 36, w: 24, in: .08, toque: (p, e) => fala("— As garras que te arranharam foram as minhas, Aravis. Para você aprender.", e)}),
    pp("aravis", {rosto: "serio"}, {x: -16, z: 56, in: .1}),
    txt(`<p>Aslam explicou para a Aravis: foi ele que arranhou as costas dela, de leve, para ela entender como a criada dela tinha sofrido quando Aravis fugiu.</p><p>Aravis ficou pensativa... e prometeu ser mais gentil.</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, dur: 2.2, pecas: [fundo(F.cabana()), ...estrelas(6),
    bri({x: -16, z: 52, w: 20, in: .08}), huin({x: 10, z: 54, w: 18, in: .1}), pp("aravis", {rosto: "feliz"}, {x: 30, z: 58, w: 10, in: .12}),
    txt(`<p>Depois disso, Bri ficou mais humilde. E todos ficaram mais amigos do que nunca.</p>`, {in: .1, out: .8}),
    fim(`<p><b>Continua no capítulo 15, o último...</b></p>`, "cavalo15"),
  ]},
  ];
}

/* ---------- Capítulo 15 · Rabadash, o ridículo ---------- */
function cap15(api){
  const {falas, fala, onomatopeia, tom, sobre} = api;
  let virou = false;
  const shasta = pp("shasta", {roupa: P.tijolo, trapos: false, descalco: false, meia: P.mar, bota: true, rosto: "feliz"}, {x: 10, z: 52, in: .1});
  const cor2 = Object.assign({}, shasta, {x: 0, z: 52, in: .08});
  return [
  {fundo: P.amarelo, dur: 1.5, pecas: [fundo(F.castelo(P.pedra, P.verde)), ...capa(3, T3, 15, "Rabadash, o ridículo")]},
  {fundo: P.tijolo, dur: 2, pecas: [fundo(F.salao(P.pedra, P.mar)),
    pp("luna", {rosto: "feliz"}, {x: -14, z: 48, in: .08, toque: falas(["— Meu filho! Meu filho perdido!", "— Vocês dois são gêmeos!", "— Seu nome verdadeiro é Cor!"], () => tom(392, .4, "triangle", .05))}),
    shasta, pp("corin", {rosto: "feliz"}, {x: 24, z: 54, in: .12}),
    txt(`<p>O rei Luna contou um segredo: Shasta e Corin eram <b>irmãos gêmeos</b>! Quando bebê, Shasta tinha sido levado embora num barquinho... e o pescador o encontrou.</p><p>Seu nome verdadeiro era <b>Cor</b>, príncipe da Arquelândia!</p>${dica("toque no rei Luna")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.verde, pecas: [fundo(F.salao(P.pedra, P.mar)),
    {svg: Q.coroa(), x: 36, z: 80, w: 7, move: true, in: .14, idle: "flutua", solta: (p, e) => { if (sobre(e, [cor2])){ p.some = true; onomatopeia("Príncipe Cor!", e); [523, 659, 784, 1046].forEach((f, i) => tom(f, .4, "triangle", .05, i*.09)) } }},
    cor2,
    pp("corin", {rosto: "feliz"}, {x: 18, z: 56, in: .1, toque: (p, e) => fala("— Ainda bem que eu não vou ser rei! Que alívio!", e)}),
    txt(`<p>E como Cor tinha nascido alguns minutinhos antes, um dia ele seria o rei da Arquelândia. Corin ficou feliz da vida: ele só queria lutar boxe e brincar!</p>${dica("dê a coroa ao príncipe Cor")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.pedra, pecas: [fundo(F.salao(P.pedra, P.mar)),
    pp("rabadash", {rosto: "bravo"}, {x: 10, z: 46, in: .08, toque: falas(["— Bárbaros! Demônios do norte!", "— Eu vou me vingar!", "— Ninguém manda em mim!"], () => tom(130, .3, "sawtooth", .05))}),
    pp("edmundo", {}, {x: -18, z: 52, in: .1}), pp("luna", {}, {x: -32, z: 54, in: .12}),
    txt(`<p>Os reis queriam perdoar Rabadash, se ele prometesse se comportar. Mas ele só gritava, fazia caretas e xingava todo mundo.</p>${dica("toque no Rabadash")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.magia, dur: 2, pecas: [fundo(balao(12)),
    aslam({x: -20, z: 36, w: 26, in: .08}),
    {svg: Q.burro(), x: 18, z: 46, w: 18, in: .1, some: false, toque: (p, e) => { if (virou) { onomatopeia("Ió! Ió!", e); tom(330, .2, "sawtooth", .04); tom(220, .3, "sawtooth", .04, .2); return } virou = true; onomatopeia("Ió!", e); tom(330, .2, "sawtooth", .04); tom(220, .3, "sawtooth", .04, .2) }},
    som("PUF!", {x: 18, z: 34, w: 18, in: .2, lift: 26}),
    txt(`<p>Então Aslam apareceu. E, como Rabadash continuava fazendo birra, as orelhas dele começaram a crescer... e crescer... até que ele virou um <b>burro</b>!</p><p>Ele só voltaria a ser gente se nunca mais fosse tão orgulhoso.</p>${dica("toque no burro")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.amarelo, dur: 2, pecas: [fundo(F.castelo(P.pedra, P.verde)),
    {svg: Q.bandeira(P.tijolo), x: -38, z: 22, w: 5, in: .08, idle: "balanca"}, {svg: Q.bandeira(P.verde), x: 38, z: 22, w: 5, in: .08, idle: "balanca"},
    bri({x: -24, z: 50, w: 18, in: .1, toque: (p, e) => fala("— Rumo a Nárnia, enfim!", e)}), huin({x: -6, z: 52, w: 16, in: .12, toque: (p, e) => fala("— Livres, Bri! Livres!", e)}),
    pp("aravis", {rosto: "feliz"}, {x: 14, z: 56, w: 11, in: .14}), Object.assign({}, shasta, {x: 28, z: 56, w: 11, in: .16}),
    txt(`<p>Bri e Huin galoparam felizes para <b>Nárnia</b>, livres para sempre. E Aravis ficou morando no castelo, como amiga de Cor.</p>${dica("toque nos cavalos")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, dur: 2.4, pecas: [fundo(F.castelo(P.pedra, P.verde)), ...estrelas(7),
    pp("aravis", {rosto: "feliz"}, {x: -8, z: 56, in: .1}), Object.assign({}, shasta, {x: 8, z: 56, in: .12}),
    txt(`<p>Quando cresceram, Cor e Aravis viveram muitas aventuras juntos... e um dia se casaram, e foram o rei e a rainha mais bondosos da Arquelândia.</p>`, {in: .1, out: .8}),
    fim(`<p><b>Fim de O Cavalo e seu Menino.</b> 🐴</p>`, null),
  ]},
  ];
}

const mini = e => N.peca(`<span class="bicho">${e}</span>`, {x: 0, y: 0, w: 100, e: "fade", c: "emoji"});
N.capitulo({id: "cavalo11", curto: "O companheiro na névoa", popup: true, mini: mini("🌫️"), cenas: cap11}, "cavalo");
N.capitulo({id: "cavalo12", curto: "Shasta em Nárnia", popup: true, mini: mini("🦔"), cenas: cap12}, "cavalo");
N.capitulo({id: "cavalo13", curto: "A batalha de Anvard", popup: true, mini: mini("🏰"), cenas: cap13}, "cavalo");
N.capitulo({id: "cavalo14", curto: "Bri fica mais sábio", popup: true, mini: mini("🐎"), cenas: cap14}, "cavalo");
N.capitulo({id: "cavalo15", curto: "Rabadash, o ridículo", popup: true, mini: mini("🫏"), cenas: cap15}, "cavalo");
})();
