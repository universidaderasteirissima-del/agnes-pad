"use strict";
/* ============ O Cavalo e seu Menino · Capítulo 4 — Shasta e os narnianos ============
   Pinturas repintadas: Edmund Blair Leighton (os nobres de Nárnia e a rainha Susana),
   John Frederick Lewis (as ruas e a casa em Tashbaan). Brincadeira: as trombetas de Nárnia. */
(function(){
const N = window.Narnia, Z = window.NarniaPincel; if (!N || !Z || !Z.fundo) return;
const {tom} = N;
const {CENAS, P, dica, solido, traco, aquarela, fundo, capa, fim} = Z;

/* trombetas: um leque de raios dourados e uma fanfarra */
const fanfarra = () => [392, 523, 659, 784].forEach((f, k) => { tom(f, .35, "sawtooth", .03, k*.12); tom(f*2, .3, "triangle", .02, k*.12) });
const brilhoDourado = (x, y) => () => {
  aquarela("#f2c94a", 90, () => brush.circle(x, y, 40, .3), .5, .3, 0);
  traco("pen", "#d9a92a", 1.4, () => { for (let i = 0; i < 12; i++){ const a = i/12*360; brush.line(x + Math.cos(a*Math.PI/180)*14, y + Math.sin(a*Math.PI/180)*14, x + Math.cos(a*Math.PI/180)*46, y + Math.sin(a*Math.PI/180)*46) } });
  solido("#fff0b0", 240, () => brush.circle(x, y, 8, .1));
};

Object.assign(CENAS, {
  c4capa: {semente: 401, fundo: fundo("corte.jpg", [0, 0, 1, .8], {limiarTraco: 40})},
  c4rua: {semente: 402, fundo: fundo("rua-cheia.jpg", [.1, 0, .75, 1])},
  c4nobres: {semente: 403, fundo: fundo("corte.jpg", [.3, .2, 1, 1], {limiarTraco: 40}),
    toque(x, y){ fanfarra(); return {fn: brilhoDourado(x, y)} }},
  c4corin: {semente: 404, fundo: fundo("rainha-espada.jpg", [0, 0, 1, .85], {limiarTraco: 40})},
  c4levado: {semente: 405, fundo: fundo("rua-cheia.jpg", [.4, .1, 1, 1])},
  c4casa: {semente: 406, fundo: fundo("recepcao.jpg", [.15, 0, .85, 1])},
  c4susana: {semente: 407, fundo: fundo("susana.jpg", [0, 0, 1, .75], {limiarTraco: 38})},
  c4comida: {semente: 408, fundo: fundo("banquete.jpg", [0, .2, .7, 1])},
  c4sofa: {semente: 409, fundo: fundo("recepcao.jpg", [0, .35, .6, 1])},
  c4segredo: {semente: 410, fundo: fundo("susana.jpg", [.15, .05, 1, .6], {limiarTraco: 38})},
});

const C4 = {id: "cavalo4", curto: "Shasta e os narnianos", mini: N.peca(`<span class="bicho">🎺</span>`, {x: 0, y: 0, w: 100, e: "fade", c: "emoji"}),
  paginas: [
  P("c4capa", capa(4, "Shasta e os narnianos", ["Shasta, Aravis, Bri e Huin entraram disfarçados em Tashbaan, no meio de uma multidão enorme."]), {layout: "capa"}),
  P("c4rua", ["As ruas de Tashbaan eram estreitas, cheias de gente, de camelos, de cheiros e de barulho. Tinha vendedores gritando, soldados passando, carroças por todo lado.", "De repente, alguém gritou: — Abram caminho! E a multidão se afastou para os lados."]),
  P("c4nobres", ["Vinha descendo a rua um grupo de pessoas muito diferentes de todas as outras: gente de pele clara e cabelo loiro, com roupas coloridas, que andava rindo e conversando, sem medo de nada.", "Eram os <b>nobres de Nárnia</b>! E junto com eles vinham as trombetas.", dica("toque na pintura para soar as trombetas")]),
  P("c4corin", ["Um deles olhou para o Shasta e gritou: — Ali está ele! <b>Corin!</b> Seu levado! Onde é que você se meteu?", "E segurou o Shasta pelo ombro. Eles achavam que ele era o <b>príncipe Corin</b>, um menino da Arquelândia que tinha fugido do grupo naquela manhã."]),
  P("c4levado", ["Shasta não sabia o que dizer. Se contasse a verdade, os soldados de Tashbaan podiam descobrir que ele era um menino fugido.", "Então ficou quietinho e foi levado pelos narnianos. E, no meio da confusão, Aravis, Bri e Huin ficaram para trás..."]),
  P("c4casa", ["Os narnianos levaram o Shasta para a casa onde estavam hospedados: um palácio fresco e silencioso, com fontes de água, tapetes e janelas de madeira rendada."]),
  P("c4susana", ["Lá dentro estava uma moça muito bonita e muito bondosa: era a rainha <b>Susana</b> de Nárnia.", "— Corin, você nos deixou tão preocupados! — disse ela, com carinho. Shasta ficou com o coração apertado: ninguém nunca tinha falado assim com ele."]),
  P("c4comida", ["Deram ao Shasta uma comida que ele nunca tinha provado: frutas geladas, doces de amêndoa, sorvete e uma bebida fresquinha.", "Shasta comeu até não poder mais."]),
  P("c4sofa", ["Depois, mandaram que ele descansasse num sofá macio. Um fauno simpático, o <b>Sr. Tumnus</b>, veio ver se ele estava bem.", "Shasta fechou os olhos, fingindo dormir... mas ficou bem acordado, escutando tudo."]),
  P("c4segredo", fim(["E foi assim que o Shasta, deitado no sofá, ouviu um segredo muito sério.", "Os narnianos estavam em perigo em Tashbaan. E queriam fugir da cidade, bem escondidinho..."], "cavalo5")),
]};
N.capitulo(C4, "cavalo");
})();
