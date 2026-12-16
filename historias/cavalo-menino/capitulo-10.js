"use strict";
/* ============ O Cavalo e seu Menino · Capítulo 10 — O eremita da fronteira sul ============
   Pinturas repintadas: Rosa Bonheur (os cavaleiros nas montanhas), Fromentin (o oásis), Thomas Cole (o vale verde),
   George Stubbs (o leão e o cavalo), Gérôme (o leão na pedra), Pinturicchio (o eremita).
   Brincadeiras: ouvir o exército chegando, o rugido do leão e os conselhos do eremita. */
(function(){
const N = window.Narnia, Z = window.NarniaPincel; if (!N || !Z || !Z.falaSeq) return;
const {tom, ACOES} = N;
const {CENAS, P, dica, aquarela, fundo, capa, fim, falaZona, olhos, rugido, falaSeq} = Z;

const cascos = () => [0, .11, .28, .39, .56, .67].forEach(t => { tom(85, .07, "triangle", .08, t); tom(130, .05, "square", .015, t) });
const poeira = (x, y) => () => { aquarela("#c9a874", 130, () => brush.circle(x, y, 70, .5), .5, .5, .1); aquarela("#e2c896", 120, () => brush.circle(x + 40, y - 30, 45, .5), .5, .5, .1) };

ACOES.eremita = falaSeq(["— Meu filho, não perca nem um minuto!", "— Corra até o rei Luna, da Arquelândia.", "— Avise que Rabadash está chegando com duzentos cavaleiros!", "— Não pare, nem para olhar para trás.", "— Eu cuido da menina e dos cavalos."],
  n => { tom(220 - n*6, .35, "sine", .05); tom(330 - n*6, .3, "sine", .025, .08) });

Object.assign(CENAS, {
  c10capa: {semente: 1001, fundo: fundo("eremita-paisagem.jpg", [0, 0, .8, 1])},
  c10tarde: {semente: 1002, fundo: fundo("oasis.jpg", [.35, 0, 1, .9]),
    passos: () => [() => aquarela("#f0c060", 60, () => brush.rect(0, 0, 900, 900), .2, .3, .15)]},
  c10exercito: {semente: 1003, fundo: fundo("exercito.jpg", [0, 0, .7, 1]),
    toque(x, y){ cascos(); return {fn: poeira(x, y)} }},
  c10verde: {semente: 1004, fundo: fundo("passo.jpg", [0, .1, .75, 1])},
  c10leao: {semente: 1005, fundo: fundo("leao-cavalo.jpg", [.2, .15, 1, 1], {limiarTraco: 40}),
    toque(x, y){ rugido(); return {fn: olhos(x, y)} }},
  c10corre: {semente: 1006, fundo: fundo("galope.jpg", [0, 0, 1, 1])},
  c10shasta: {semente: 1007, fundo: fundo("leao-rocha.jpg", [.2, 0, 1, 1])},
  c10portao: {semente: 1008, fundo: fundo("eremita-paisagem.jpg", [.25, .1, 1, 1])},
  c10eremita: {semente: 1009, fundo: fundo("eremita.jpg", [0, 0, 1, .82], {limiarTraco: 40})},
  c10cuida: {semente: 1010, fundo: fundo("bri-cabeca.jpg", [0, 0, 1, 1], {limiarTraco: 38})},
  c10fim: {semente: 1011, fundo: fundo("passo.jpg", [.35, 0, 1, .85])},
});

const C10 = {id: "cavalo10", curto: "O eremita da fronteira", mini: N.peca(`<span class="bicho">🧙</span>`, {x: 0, y: 0, w: 100, e: "fade", c: "emoji"}),
  paginas: [
  P("c10capa", capa(10, "O eremita da fronteira sul", ["Depois de atravessar o deserto, os quatro amigos dormiram no vale verde. Dormiram demais..."]), {layout: "capa"}),
  P("c10tarde", ["Quando acordaram, o sol já estava alto! Bri se espreguiçou, comeu capim com calma e disse:", "— Ninguém consegue galopar de barriga vazia.", "Mas Huin estava aflita: — Vamos logo! Cada minuto conta!"]),
  P("c10exercito", ["Foi só quando subiram o vale que viram, lá atrás, uma nuvem de poeira no deserto: era o exército do <b>príncipe Rabadash</b>, duzentos cavaleiros galopando para o norte!", dica("toque na pintura para ouvir os cavaleiros")]),
  P("c10verde", ["Eles atravessaram um rio largo e chegaram à <b>Arquelândia</b>: um lugar de capim verdinho, árvores e montanhas azuis, cheio de passarinhos.", "Mas não havia tempo para olhar a paisagem. Correram, correram..."]),
  P("c10leao", ["De repente, ouviram um rugido. Um <b>leão</b> enorme vinha atrás deles, correndo mais rápido do que qualquer cavalo!", dica("toque no leão")]),
  P("c10corre", ["Bri e Huin correram como nunca tinham corrido na vida. O leão chegou pertinho da Huin e arranhou as costas da Aravis com as garras.", "Na frente deles apareceu um muro verde, com um portão aberto."]),
  P("c10shasta", ["E então Shasta fez uma coisa muito corajosa: pulou do cavalo e voltou correndo na direção do leão, sem espada, sem nada, só para proteger a Aravis!", "— Vai embora! — gritou ele.", "O leão parou... olhou para ele... deu meia-volta e foi embora."]),
  P("c10portao", ["Eles entraram pelo portão e se viram num jardim redondo, cercado por um muro de grama.", "No meio havia uma fonte de água bem limpinha e uma árvore enorme."]),
  P("c10eremita", ["Ali morava um velhinho magro, de barba comprida, que vivia sozinho rezando e cuidando das suas cabras: era o <b>eremita da fronteira sul</b>.", "Ele já sabia de tudo, e olhou bem sério para o Shasta.", dica("toque no eremita")], {extra: falaZona("eremita", {x: 6, y: 6, w: 86, s: "height:60%"})}),
  P("c10cuida", ["O eremita levou a Aravis para dentro da sua casinha e cuidou dos arranhões dela.", "E Bri ficou quieto, de cabeça baixa. Pela primeira vez, ele estava com vergonha: tinha fugido do leão, e um menino pequeno tinha voltado para enfrentá-lo."]),
  P("c10fim", fim(["Shasta estava cansadíssimo e com fome. Mas não reclamou.", "Respirou fundo e saiu correndo pelo campo, sozinho, para avisar o rei.", "Ele ainda não sabia, mas uma coisa muito importante ia acontecer com ele naquela noite..."], "cavalo11")),
]};
N.capitulo(C10, "cavalo");
})();
