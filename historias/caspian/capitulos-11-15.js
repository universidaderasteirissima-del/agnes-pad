"use strict";
/* ============ Príncipe Caspian · Capítulos 11 a 15 (livro pop-up a nanquim) ============ */
(function(){
const N = window.Narnia, Q = window.Nanquim, E = window.CasElenco; if (!N || !Q || !E) return;
const {P, anao, leao, centauro, fauno, fogueira, F, txt, dica, fundo, fim, capa, som} = Q;
const {pp, irmaos, trumpkin, nikabrik, cacaTrufas, aslam} = E;
const T4 = "Príncipe<br>Caspian";
const rato = (peca = {}) => Object.assign({svg: Q.rato(), w: 7, quem: "rato"}, peca);
const estrelas = (n, z = 12) => Array.from({length: n}, (_, i) => ({svg: Q.estrela(), x: -42 + i*(84/(n - 1)), z: z + (i % 2)*8, w: 3, lift: 22 + (i % 3)*6, in: .08 + i*.02, sombra: false, idle: "pisca"}));
const sombra = (cor = P.tinta) => Q.svg("0 0 120 200", `<path d="${Q.blob(60, 110, 50, 86, 14, .3, 5)}" fill="${cor}" ${Q.K(5)}/><circle cx="44" cy="80" r="8" fill="${P.amarelo}"/><circle cx="76" cy="80" r="8" fill="${P.amarelo}"/>`);

/* ---------- Capítulo 11 · O Leão ruge ---------- */
function cap11(api){
  const {falas, fala, onomatopeia, tom, tambor} = api;
  let rugiu = false, joga = 0;
  return [
  {fundo: P.amarelo, dur: 1.5, pecas: [fundo(F.monte()), ...capa(4, T4, 11, "O Leão ruge"), aslam({x: 0, z: 62, w: 20, in: .1})]},
  {fundo: P.noite, pecas: [fundo(F.monte()), ...estrelas(6),
    aslam({x: 0, z: 34, w: 30, in: .08}),
    pp("pedro", {}, {x: -30, z: 62, w: 11, in: .1}), pp("edmundo", {}, {x: -18, z: 64, w: 10, in: .1}), trumpkin({x: 22, z: 62, w: 10, in: .12, toque: falas(["— Leão? Que leão?", "— Eu não estou vendo nada...", "— Isso deve ser brincadeira."])}),
    txt(`<p>Aslam mandou Pedro, Edmundo e o anão irem depressa até o Monte, para ajudar Caspian.</p><p>Mas Trumpkin ainda não acreditava em leão nenhum...</p>${dica("toque no anão")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.magia, pecas: [fundo(F.monte()),
    aslam({x: -14, z: 40, w: 30, in: .08}),
    trumpkin({x: 18, z: 58, w: 11, in: .1, toque: (p, e) => { joga++; p.lift = joga % 2 ? 26 : 0; onomatopeia(joga % 2 ? "Uuuuii!" : "Ploft!", e); tom(joga % 2 ? 784 : 196, .3, "triangle", .05) }}),
    txt(`<p>Então o Leão pegou o anão com a boca, bem de leve, e jogou ele para cima, como um gatinho brincando! E depois colocou ele no chão, de pé.</p><p>— Filho da Terra, vamos ser amigos? — disse Aslam.</p>${dica("toque no anão")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.tinta, dur: 2, pecas: [fundo(F.monte()),
    aslam({x: 0, z: 36, w: 34, in: .08, toque: (p, e) => { if (rugiu) return; rugiu = true; [73, 98, 110].forEach((f, i) => tom(f, 1.6, "sawtooth", .07, i*.04)); api.proxima() }}, {ruge: true}),
    pp("lucia", {rosto: "feliz"}, {x: -28, z: 62, w: 10, in: .1}), pp("susana", {}, {x: -16, z: 64, w: 11, in: .12}),
    txt(`<p>Quando os meninos partiram, Aslam olhou para a floresta, abriu a boca enorme... e <b>rugiu</b>!</p>${dica("toque no Leão")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.amarelo, pecas: [
    fundo(Q.svg("0 0 640 260", `<path d="${Q.blob(320, 128, 300, 118, 26, .22, 11)}" fill="${P.papel}" ${Q.K(7)}/>`)),
    som("ROOOAAAR!", {x: 0, z: 30, w: 72, fs: 10, in: .06, lift: 26, idle: "treme"}),
    aslam({x: 0, z: 58, w: 26, in: .08}, {ruge: true}),
    txt(`<p>O rugido sacudiu a terra! Os bichos acordaram nas tocas, os peixes pularam nos rios... e lá no castelo de Miraz, os soldados tremeram.</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.verde, dur: 2, pecas: [fundo(F.floresta()),
    ...[-34, -18, -2, 14, 30].map((x, i) => ({svg: Q.driade(i, [P.verde, P.escuro, P.juba, P.verde, P.tijolo][i]), x, z: 36 + (i % 2)*8, w: 14, in: .1 + i*.04, move: true, idle: "onda",
      solta: (p, e) => { onomatopeia(["Shhhh!", "Fruuu!", "Ssshhh!"][i % 3], e); tom(392 + i*60, .3, "sine", .04) }})),
    txt(`<p>E as <b>árvores acordaram</b>! As dríades e os espíritos dos bosques saíram dançando, balançando os galhos, rindo como o vento nas folhas.</p>${dica("arraste as árvores para dançar")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, dur: 2.2, pecas: [fundo(F.clareira()), ...estrelas(7),
    aslam({x: 6, z: 34, w: 26, in: .08}),
    pp("lucia", {rosto: "dorme"}, {x: -24, z: 58, w: 10, in: .1, ang: .4}), pp("susana", {rosto: "dorme"}, {x: -10, z: 60, w: 10, in: .1, ang: .4}),
    txt(`<p>Houve uma grande festa na floresta, com uvas, danças e risadas, até tarde. Depois, Lúcia e Susana dormiram encostadas na juba quentinha do Leão.</p>`, {in: .1, out: .8}),
    fim(`<p><b>Continua no capítulo 12...</b></p>`, "caspian12"),
  ]},
  ];
}

/* ---------- Capítulo 12 · O plano do Nikabrik ---------- */
function cap12(api){
  const {falas, fala, onomatopeia, tom, sobre} = api;
  const sombras = [
    {svg: sombra(P.pedra), x: 18, z: 40, w: 10, in: .1, out: .7, sai: "voa", vx: 40, vr: 60, idle: "treme"},
    {svg: sombra(P.escuro), x: 32, z: 44, w: 10, in: .12, out: .72, sai: "voa", vx: 50, vr: -60, idle: "treme"},
  ];
  const sombras3 = sombras.map(x => Object.assign({}, x, {in: .06, out: 2}));
  return [
  {fundo: P.tinta, dur: 1.5, pecas: [fundo(F.monte()), ...capa(4, T4, 12, "O plano do Nikabrik")]},
  {fundo: P.marrom, pecas: [fundo(F.salao(P.marrom, P.tinta)),
    {svg: Q.tocha(), x: -40, z: 22, w: 4, lift: 6, in: .1, idle: "pulsa"}, {svg: Q.tocha(), x: 40, z: 22, w: 4, lift: 6, in: .1, idle: "pulsa"},
    pp("pedro", {}, {x: -10, z: 56, w: 11, in: .1}), pp("edmundo", {}, {x: 4, z: 58, w: 10, in: .12}), trumpkin({x: 20, z: 60, w: 10, in: .14}),
    txt(`<p>Pedro, Edmundo e Trumpkin chegaram ao Monte de Aslam no escuro e entraram pelos túneis, bem devagarinho, na ponta dos pés.</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.tinta, dur: 2, pecas: [fundo(F.salao(P.marrom, P.tinta)),
    nikabrik({x: 4, z: 44, w: 11, in: .1, toque: falas(["— Aslam não veio!", "— Vamos chamar outra ajuda...", "— Uma ajuda mais... sombria."], () => tom(130, .3, "sawtooth", .04))}),
    ...sombras,
    pp("caspian", {rosto: "bravo"}, {x: -22, z: 48, w: 11, in: .12}), cacaTrufas({x: -36, z: 52, w: 11, in: .14}),
    txt(`<p>Lá dentro, ouviram vozes. Nikabrik tinha trazido duas <b>criaturas sombrias</b>, e queria usar uma magia muito, muito ruim: chamar de volta a <b>Feiticeira Branca</b>!</p><p>— Nunca! — gritou Caspian.</p>${dica("toque no Nikabrik")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.tijolo, pecas: [fundo(F.salao(P.marrom, P.tinta)),
    {svg: Q.tocha(), x: 38, z: 78, w: 5, move: true, in: .1, idle: "pulsa", solta: (p, e) => { if (sobre(e, sombras3, 60)){ sombras3.forEach(s => s.some = true); onomatopeia("Fujam!", e); [784, 659, 523].forEach((f, i) => tom(f, .25, "triangle", .04, i*.08)) } }},
    ...sombras3,
    pp("pedro", {pose: "espada", rosto: "bravo"}, {x: -10, z: 54, w: 11, in: .08}), pp("edmundo", {pose: "espada", rosto: "bravo"}, {x: 4, z: 56, w: 10, in: .1}),
    txt(`<p>Pedro e Edmundo entraram correndo com as espadas! Na confusão, as criaturas sombrias fugiram para a escuridão, e Nikabrik foi com elas. Nunca mais voltaram.</p>${dica("leve a tocha até as sombras")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.amarelo, dur: 2, pecas: [fundo(F.salao(P.marrom, P.mar)),
    pp("pedro", {pose: "aceno", rosto: "feliz"}, {x: -10, z: 54, in: .08, toque: (p, e) => fala("— Eu não vim tomar seu lugar, Caspian. Vim ajudar.", e)}),
    pp("caspian", {pose: "aceno", rosto: "feliz"}, {x: 12, z: 56, in: .1, toque: (p, e) => fala("— Bem-vindo, Grande Rei Pedro!", e)}),
    som("Olá!", {x: 0, z: 40, w: 16, fs: 5, in: .3, lift: 26}),
    txt(`<p>Quando as luzes se acenderam, Caspian viu um menino alto com uma espada brilhante.</p><p>Era o <b>Grande Rei Pedro</b>, que a trompa tinha chamado!</p>${dica("toque nos dois reis")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, dur: 2.2, pecas: [fundo(F.salao(P.marrom, P.tinta)),
    {svg: fogueira(), x: 0, z: 44, w: 10, in: .1, idle: "pulsa", sombra: false},
    pp("pedro", {}, {x: -16, z: 56, w: 11, in: .1}), pp("caspian", {rosto: "feliz"}, {x: -2, z: 58, w: 11, in: .12}), pp("edmundo", {}, {x: 14, z: 58, w: 10, in: .14}), trumpkin({x: 28, z: 60, w: 9, in: .16}),
    txt(`<p>Os dois reis apertaram as mãos e viraram amigos na mesma hora. Juntos, começaram a planejar o que fazer.</p>`, {in: .1, out: .8}),
    fim(`<p><b>Continua no capítulo 13...</b></p>`, "caspian13"),
  ]},
  ];
}

/* ---------- Capítulo 13 · O Grande Rei no comando ---------- */
function cap13(api){
  const {falas, fala, onomatopeia, tom, sobre} = api;
  let entregue = false;
  const miraz = pp("miraz", {}, {x: 18, z: 48, in: .08});
  return [
  {fundo: P.mar, dur: 1.5, pecas: [fundo(F.acampamento()), ...capa(4, T4, 13, "O Grande Rei no comando")]},
  {fundo: P.papel, pecas: [fundo(F.salao(P.marrom, P.mar)),
    {svg: Q.mesa(), x: 0, z: 40, w: 30, in: .08},
    {svg: Q.carta(), x: 0, z: 40, w: 10, lift: 9, in: .12, idle: "flutua", toque: (p, e) => onomatopeia("Rabisca, rabisca...", e)},
    pp("pedro", {pose: "livro"}, {x: -16, z: 52, in: .1}), pp("caspian", {}, {x: 18, z: 54, in: .12}),
    txt(`<p>Pedro teve uma ideia: em vez de uma grande batalha, ele ia desafiar o rei Miraz para um <b>duelo</b>, só os dois. Quem vencesse, ganhava a guerra.</p><p>Então escreveu uma carta, bem caprichada.</p>${dica("toque na carta")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.tijolo, dur: 2, pecas: [fundo(F.acampamento()),
    miraz,
    {svg: Q.carta(), x: 38, z: 80, w: 9, move: true, in: .14, idle: "flutua", solta: (p, e) => { if (sobre(e, [miraz]) && !entregue){ entregue = true; p.some = true; onomatopeia("Hmmm!", e); tom(110, .4, "sawtooth", .04) } }},
    pp("edmundo", {}, {x: -14, z: 56, w: 10, in: .1}), {svg: centauro({cor: P.marrom, barba: P.tinta}), x: -2, z: 54, w: 18, in: .12},
    txt(`<p>Edmundo levou a carta até o acampamento de Miraz, junto com o centauro e um gigante enorme.</p>${dica("entregue a carta ao rei Miraz")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.pedra, pecas: [fundo(F.acampamento()),
    pp("miraz", {rosto: "bravo"}, {x: 0, z: 46, in: .08, toque: falas(["— Covarde, eu? Jamais!", "— Eu aceito o duelo!", "— Hmpf!"], () => tom(110, .3, "sawtooth", .04))}),
    pp("soldado", {chapeu: null, barba: P.juba}, {x: -22, z: 52, w: 13, in: .1, toque: (p, e) => fala("— (cochicho) Diga que tem medo... hehe", e)}),
    pp("soldado", {chapeu: null, barba: P.tinta}, {x: 22, z: 52, w: 13, in: .12, toque: (p, e) => fala("— (cochicho) Ele vai aceitar, aposto!", e)}),
    txt(`<p>Miraz não queria lutar. Mas dois lordes espertos ficaram cochichando: — Majestade não está com medo, está?</p><p>E Miraz, todo orgulhoso, gritou: — Eu aceito!</p>${dica("toque nos lordes que cochicham")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.verde, pecas: [fundo(F.clareira()),
    ...[-30, -16].map((x, i) => pp("soldado", {}, {x, z: 30, w: 9, in: .08})),
    ...[16, 30].map((x, i) => ({svg: i ? Q.urso() : centauro({cor: P.marrom}), x, z: 30, w: i ? 10 : 14, in: .08})),
    {svg: Q.bandeira(P.tijolo), x: -38, z: 22, w: 5, in: .1, idle: "balanca"}, {svg: Q.bandeira(P.verde), x: 40, z: 22, w: 5, in: .1, idle: "balanca"},
    txt(`<p>Os dois exércitos se arrumaram, um de cada lado do campo. No meio, prepararam um espaço para o duelo.</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, dur: 2.2, pecas: [fundo(F.clareira()), ...estrelas(6),
    pp("pedro", {pose: "espada"}, {x: -8, z: 54, in: .1}), pp("edmundo", {}, {x: 10, z: 58, w: 10, in: .12}), pp("caspian", {}, {x: 24, z: 58, w: 11, in: .14}),
    txt(`<p>Pedro respirou fundo e pegou sua espada. Amanhã seria o grande dia.</p>`, {in: .1, out: .8}),
    fim(`<p><b>Continua no capítulo 14...</b></p>`, "caspian14"),
  ]},
  ];
}

/* ---------- Capítulo 14 · Todos muito ocupados ---------- */
function cap14(api){
  const {falas, fala, onomatopeia, tom, sobre} = api;
  let golpes = 0, rabo = false;
  const rip = rato({x: 18, z: 56, w: 10, in: .1, ang: .5});
  return [
  {fundo: P.tijolo, dur: 1.5, pecas: [fundo(F.clareira()), ...capa(4, T4, 14, "Todos muito ocupados")]},
  {fundo: P.amarelo, pecas: [fundo(F.clareira()),
    pp("pedro", {pose: "espada", rosto: "bravo"}, {x: -14, z: 52, in: .08, toque: (p, e) => { golpes++; onomatopeia(["CLANG!", "TCHAN!", "CLANC!"][golpes % 3], e); tom(1100 - (golpes % 3)*150, .15, "square", .04) }}),
    pp("miraz", {pose: "espada"}, {x: 14, z: 52, in: .1, idle: "treme"}),
    txt(`<p>O duelo começou! As espadas batiam: CLANG! CLANG! Pedro era menor, mas era rápido e corajoso.</p>${dica("toque no Pedro")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.pedra, pecas: [fundo(F.clareira()),
    pp("miraz", {rosto: "espanto"}, {x: 14, z: 50, in: .08, ang: .3}),
    som("TROPEÇÃO!", {x: 14, z: 40, w: 34, in: .14, lift: 20}),
    pp("pedro", {}, {x: -14, z: 54, in: .1}),
    txt(`<p>De repente, Miraz tropeçou num tufo de grama e caiu! Os lordes espertos gritaram — Traição! — e fizeram a maior confusão.</p><p>No meio da bagunça, Miraz nunca mais se levantou, e a batalha começou.</p>`, {in: .12, out: .92}),
  ]},
  {fundo: P.verde, dur: 2, pecas: [fundo(F.floresta()),
    ...[-30, -10, 10, 30].map((x, i) => ({svg: Q.driade(i, [P.verde, P.escuro, P.juba, P.tijolo][i]), x, z: 20, w: 16, in: .08 + i*.04, move: true, limite: [-46, 46, 10, 60], idle: "onda",
      solta: (p, e) => { onomatopeia("VUUUSH!", e); tom(150, .4, "sine", .05) }})),
    ...[-20, 0, 20].map((x, i) => pp("soldado", {rosto: "espanto"}, {x, z: 66, w: 9, in: .12, out: .7, sai: "voa", vx: [-40, 0, 40][i], vr: 90})),
    txt(`<p>Mas então chegou Aslam com as <b>árvores acordadas</b>! Elas marchavam como gigantes, balançando os galhos. Os soldados de Miraz saíram correndo, assustados!</p>${dica("arraste as árvores")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.mar, pecas: [fundo(F.rio()),
    {svg: Q.ponte(), x: 0, z: 40, w: 60, in: .08, out: .6, sai: "voa", vx: 0, vr: 30, lift: 2},
    {svg: Q.svg("0 0 140 200", `<path d="${Q.blob(70, 110, 60, 86, 16, .2, 3)}" fill="${P.mar}" ${Q.K(6)}/><path d="${Q.blob(70, 40, 40, 30, 10, .3, 4)}" fill="${P.magia}" ${Q.K(5)}/><circle cx="56" cy="90" r="6" fill="${P.tinta}"/><circle cx="84" cy="90" r="6" fill="${P.tinta}"/><path d="M50 120 Q70 136 90 120" fill="none" ${Q.K(5)}/>`), x: 0, z: 46, w: 16, in: .3, lift: 4, idle: "onda", toque: (p, e) => { onomatopeia("Liberdade!", e); tom(220, .8, "sine", .05) }},
    txt(`<p>No rio, Aslam libertou o <b>Deus do Rio</b>, que estava preso pela ponte. Ele se levantou, deu uma sacudida enorme... e a ponte desmanchou na água!</p>${dica("toque no Deus do Rio")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.magia, pecas: [fundo(F.clareira()),
    rip, aslam({x: -26, z: 34, w: 22, in: .08}),
    {svg: Q.frasco(), x: 38, z: 82, w: 6, move: true, in: .14, idle: "flutua", solta: (p, e) => { if (sobre(e, [rip])){ onomatopeia("Curado!", e); [784, 988, 1175].forEach((f, i) => tom(f, .3, "sine", .04, i*.08)) } }},
    txt(`<p>Ripchip, o rato corajoso, se machucou na batalha. Lúcia pingou o frasco mágico e ele ficou bom... mas tinha perdido o <b>rabo</b>!</p>${dica("leve o frasco ao Ripchip")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.amarelo, pecas: [fundo(F.clareira()),
    aslam({x: -18, z: 36, w: 26, in: .08, toque: (p, e) => { if (rabo) return; rabo = true; onomatopeia("Plim! Um rabo novo!", e); [523, 659, 784, 1046].forEach((f, i) => tom(f, .4, "triangle", .05, i*.09)) }}),
    rato({x: 16, z: 56, w: 10, in: .1, toque: falas(["— Um rato sem rabo não tem honra!", "— Que vergonha, majestade..."])}),
    ...[24, 30, 36].map((x, i) => rato({x, z: 64 + i*2, w: 6, in: .12 + i*.03, idle: "treme"})),
    txt(`<p>Ripchip ficou envergonhado. Então todos os outros ratos quiseram cortar os próprios rabos também, para ficar igual ao chefe!</p><p>Aslam riu: — Pelo amor de vocês, ele terá o rabo de volta!</p>${dica("toque no Leão")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, dur: 2.2, pecas: [fundo(F.rio()), ...estrelas(6),
    aslam({x: 0, z: 34, w: 24, in: .08}), ...irmaos(-36, 10, 64, {rosto: "feliz"}, {w: 9}), pp("caspian", {rosto: "feliz"}, {x: 22, z: 62, w: 10, in: .14}), rato({x: 32, z: 66, in: .16}),
    txt(`<p>A guerra tinha acabado. Nárnia era livre de novo!</p>`, {in: .1, out: .8}),
    fim(`<p><b>Continua no capítulo 15, o último...</b></p>`, "caspian15"),
  ]},
  ];
}

/* ---------- Capítulo 15 · Aslam abre uma porta no ar ---------- */
function cap15(api){
  const {falas, fala, onomatopeia, tom, sobre} = api;
  let coroado = false;
  const casp = pp("caspian", {rosto: "feliz"}, {x: 10, z: 54, in: .1});
  const porta = {svg: Q.porta(), x: 0, z: 26, w: 16, in: .06, lift: 2};
  return [
  {fundo: P.magia, dur: 1.5, pecas: [fundo(F.clareira()), ...capa(4, T4, 15, "Aslam abre uma porta no ar")]},
  {fundo: P.amarelo, dur: 2, pecas: [fundo(F.clareira()),
    aslam({x: -18, z: 36, w: 26, in: .08}), casp,
    {svg: Q.coroa(), x: 36, z: 80, w: 7, move: true, in: .14, idle: "flutua", solta: (p, e) => { if (sobre(e, [casp]) && !coroado){ coroado = true; p.some = true; onomatopeia("Viva o rei Caspian!", e); [523, 659, 784, 1046, 1318].forEach((f, i) => tom(f, .4, "triangle", .05, i*.09)) } }},
    txt(`<p>Aslam chamou Caspian e perguntou: — Você se sente capaz de ser rei de Nárnia?</p><p>— Acho que não, senhor — disse ele. — Sou só um menino.</p><p>— Por isso mesmo — disse o Leão. — Você será um bom rei.</p>${dica("coloque a coroa no Caspian")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.noite, pecas: [fundo(F.clareira()), ...estrelas(7),
    {svg: fogueira(), x: 0, z: 44, w: 12, in: .1, idle: "pulsa", sombra: false},
    ...[-30, -18, 18, 30].map((x, i) => ({svg: [fauno(), Q.urso(), Q.esquilo(), cacaTrufas().svg][i], x, z: 54 + (i % 2)*4, w: [8, 12, 7, 12][i], in: .1 + i*.03, idle: "onda", move: true})),
    txt(`<p>Houve uma festa enorme, a noite inteira, com fogueiras, música, e comida mágica para todo mundo.</p>${dica("arraste os convidados")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.mar, dur: 2, pecas: [fundo(F.clareira()),
    {svg: Q.porta(), x: 0, z: 30, w: 16, in: .08, lift: 2, toque: (p, e) => { onomatopeia("Uuuuh!", e); tom(330, .8, "sine", .04); tom(494, .8, "sine", .04, .2) }},
    ...[[-14, 30], [14, 30], [0, 18]].map(([x, z], i) => ({svg: Q.brilho(), x, z, w: 3, lift: 12 + i*8, in: .12 + i*.04, sombra: false, idle: "pisca"})),
    aslam({x: 28, z: 40, w: 18, in: .1}),
    txt(`<p>Depois, Aslam fez uma coisa incrível: amarrou dois galhos e criou uma <b>porta no ar</b>. Uma porta que não estava em parede nenhuma!</p><p>Por ela, os Telmarinos que quisessem podiam voltar para a terra de onde seus avós tinham vindo.</p>${dica("toque na porta")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.tijolo, pecas: [fundo(F.clareira()),
    aslam({x: -22, z: 36, w: 22, in: .08}),
    pp("pedro", {}, {x: 6, z: 54, in: .1, toque: (p, e) => fala("— Eu e a Susana não vamos voltar a Nárnia. Estamos ficando grandes.", e)}),
    pp("susana", {}, {x: 20, z: 56, in: .12}),
    pp("lucia", {rosto: "espanto"}, {x: 34, z: 60, in: .14}),
    txt(`<p>Pedro contou uma coisa para a Lúcia e o Edmundo: Aslam tinha dito que ele e a Susana <b>não voltariam mais</b> para Nárnia. Estavam ficando grandes demais.</p><p>Mas ele estava em paz. — Vocês vão entender um dia — disse.</p>${dica("toque no Pedro")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.magia, dur: 2, pecas: [fundo(F.clareira()),
    porta,
    ...["pedro", "susana", "edmundo", "lucia"].map((n, i) => pp(n, {}, {x: -30 + i*14, z: 64, w: 10, in: .1 + i*.03, move: true, limite: [-46, 46, 20, 80],
      solta: (p, e) => { if (sobre(e, [porta]) && !p.foi){ p.foi = true; p.some = true; onomatopeia("Fuuup!", e); tom(880 + i*110, .5, "sine", .05) } }})),
    txt(`<p>Os quatro irmãos se despediram de Caspian, de Trumpkin, de Ripchip e de todos. Por último, abraçaram Aslam.</p><p>E passaram pela porta...</p>${dica("leve cada criança até a porta")}`, {in: .12, out: .92}),
  ]},
  {fundo: P.pedra, dur: 2.4, pecas: [
    fundo(Q.svg("0 0 640 240", `<path d="M0 240 L0 40 L640 40 L640 240Z" fill="${P.pedra}" ${Q.K(6)}/><path d="M60 40 L60 0 M580 40 L580 0" ${Q.K(10)}/><path d="M40 150 L600 150" stroke="${P.tinta}" stroke-width="8"/><path d="M200 120 L440 120 L440 140 L200 140Z" fill="${P.marrom}" ${Q.K(5)}/><path d="M220 140 L220 170 M420 140 L420 170" ${Q.K(6)}/><circle cx="520" cy="80" r="24" fill="${P.papel}" ${Q.K(5)}/><path d="M520 80 L520 64 M520 80 L532 86" ${Q.K(4)}/>`)),
    ...irmaos(-22, 14, 58, {rosto: "feliz"}, {w: 11}),
    {svg: Q.caixa(P.tijolo), x: 32, z: 66, w: 8, in: .14, move: true}, {svg: Q.caixa(P.mar), x: -36, z: 68, w: 8, in: .16, move: true},
    txt(`<p>...e de repente estavam de volta no banco da <b>estação</b>, de uniforme, com as malas, como se nada tivesse acontecido.</p><p>— Puxa — disse Edmundo. — Esqueci minha lanterna nova lá em Nárnia!</p>`, {in: .1, out: .8}),
    fim(`<p><b>Fim de Príncipe Caspian.</b> 🦁</p>`, null),
  ]},
  ];
}

const mini = e => N.peca(`<span class="bicho">${e}</span>`, {x: 0, y: 0, w: 100, e: "fade", c: "emoji"});
N.capitulo({id: "caspian11", curto: "O Leão ruge", popup: true, mini: mini("🌳"), cenas: cap11}, "caspian");
N.capitulo({id: "caspian12", curto: "O plano do Nikabrik", popup: true, mini: mini("🕯️"), cenas: cap12}, "caspian");
N.capitulo({id: "caspian13", curto: "O Grande Rei no comando", popup: true, mini: mini("📜"), cenas: cap13}, "caspian");
N.capitulo({id: "caspian14", curto: "Todos muito ocupados", popup: true, mini: mini("⚔️"), cenas: cap14}, "caspian");
N.capitulo({id: "caspian15", curto: "Uma porta no ar", popup: true, mini: mini("🚪"), cenas: cap15}, "caspian");
})();
