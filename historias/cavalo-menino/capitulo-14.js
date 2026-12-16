"use strict";
/* ============ O Cavalo e seu Menino · Capítulo 14 — Como Bri ficou mais sábio ============
   Pinturas repintadas: a paisagem com São Jerônimo, Landseer (o leão andando), Rosa Bonheur (o retrato do leão),
   Briton Rivière (Una e o leão), Sperling e Géricault (Bri e Huin), Paolo Uccello (os cavaleiros).
   Brincadeiras: o discurso do Bri, Aslam falando e o bigode dourado do Leão. */
(function(){
const N = window.Narnia, Z = window.NarniaPincel; if (!N || !Z || !Z.falaSeq) return;
const {tom, ACOES} = N;
const {CENAS, P, dica, aquarela, fundo, capa, fim, falaZona, falaSeq, brilho} = Z;

const ronrona = () => { for (let k = 0; k < 4; k++) tom(44 + (k % 2)*5, .5, "sawtooth", .04, k*.5) };

ACOES.briSabio = falaSeq(["— Quando dizem que Aslam é um leão...", "— ...é só um jeito de falar, entende?", "— Ele não pode ser um leão DE VERDADE!", "— Imagine: garras, bigodes, um rabo... que ideia ridícula!"],
  n => { tom(180, .18, "sawtooth", .03); tom(240, .22, "sawtooth", .03, .12) });
ACOES.aslamFala = falaSeq(["— Bri, meu pobre cavalo orgulhoso e assustado...", "— Chegue perto. Não tenha medo.", "— Toque em mim. Sinta o meu cheiro.", "— Estas são as minhas patas, este é o meu rabo...", "— ...e estes são os meus bigodes. Eu sou um animal de verdade."],
  n => { tom(87, 1, "sine", .05); tom(131, .9, "sine", .025, .1) });

Object.assign(CENAS, {
  c14capa: {semente: 1401, fundo: fundo("eremita-paisagem.jpg", [.1, 0, .9, 1])},
  c14jardim: {semente: 1402, fundo: fundo("eremita-paisagem.jpg", [.35, .05, 1, .95])},
  c14bri: {semente: 1403, fundo: fundo("bri-cabeca.jpg", [0, 0, 1, 1], {limiarTraco: 38})},
  c14chega: {semente: 1404, fundo: fundo("leao-anda.jpg", [0, 0, .68, 1], {limiarTraco: 40}),
    toque(x, y){ ronrona(); return {fn: brilho(x, y)} }},
  c14aslam: {semente: 1405, fundo: fundo("aslam.jpg", [0, .1, 1, .9], {limiarTraco: 36, tracos: 28000}),
    passos: () => [() => aquarela("#f2c44a", 60, () => brush.rect(0, 0, 900, 900), .3, .3, .1)]},
  c14bobo: {semente: 1406, fundo: fundo("bri.jpg", [0, 0, 1, 1])},
  c14huin: {semente: 1407, fundo: fundo("huin.jpg", [0, 0, 1, 1], {limiarTraco: 36})},
  c14aravis: {semente: 1408, fundo: fundo("una.jpg", [.12, 0, .86, 1], {limiarTraco: 38})},
  c14some: {semente: 1409, fundo: fundo("eremita-paisagem.jpg", [0, .15, .7, 1]),
    passos: () => [() => aquarela("#f2c44a", 90, () => brush.circle(450, 420, 260, .4), .5, .3, .1)]},
  c14fim: {semente: 1410, fundo: fundo("caca.jpg", [.4, 0, .8, 1], {tracos: 26000})},
});

const C14 = {id: "cavalo14", curto: "Bri fica mais sábio", mini: N.peca(`<span class="bicho">🐎</span>`, {x: 0, y: 0, w: 100, e: "fade", c: "emoji"}),
  paginas: [
  P("c14capa", capa(14, "Como Bri ficou mais sábio", ["Enquanto a batalha acontecia em Anvard, Aravis, Bri e Huin descansavam no jardim do eremita."]), {layout: "capa"}),
  P("c14jardim", ["Os arranhões da Aravis estavam sarando. Huin pastava tranquila. E Bri, como sempre, estava falando, falando, falando...", "Ele contava a todos como era Nárnia, como se fosse o maior especialista do mundo."]),
  P("c14bri", ["— Aslam? — disse Bri, todo importante. — Ah, as pessoas dizem que ele é um leão. Mas é só um jeito de falar...", dica("toque no Bri para ouvir o discurso")], {extra: falaZona("briSabio", {x: 6, y: 6, w: 86, s: "height:60%"})}),
  P("c14chega", ["Bri estava tão ocupado falando que não viu: pulando o muro do jardim, devagarinho, vinha chegando um <b>Leão</b> enorme e dourado.", "Ele parou bem atrás do Bri, em silêncio. Aravis e Huin ficaram paradas, sem respirar.", dica("toque no Leão")]),
  P("c14aslam", ["— ...imagine, garras e bigodes! — continuou Bri. — Que ridícu... — e virou a cabeça.", "Bri deu um pulo para trás, tremendo da crina até os cascos. Era <b>Aslam</b>! E Aslam falou com ele...", dica("toque no Aslam")], {extra: falaZona("aslamFala", {x: 6, y: 6, w: 86, s: "height:60%"})}),
  P("c14bobo", ["Bri baixou a cabeça. — Aslam... acho que eu sou um grande bobo.", "— Feliz é o cavalo que descobre isso enquanto ainda é jovem — disse Aslam, com carinho."]),
  P("c14huin", ["Então a pequena Huin, tremendo, foi andando até o Leão.", "— Você é tão lindo — disse ela baixinho. — Se quiser, pode me comer. Eu prefiro ser comida por você a ser alimentada por qualquer outro.", "— Querida filha — disse Aslam —, eu sabia que você não ia demorar a vir até mim. A alegria será sua."]),
  P("c14aravis", ["Depois Aslam olhou para a Aravis. — Fui eu que arranhei as suas costas — disse ele.", "— Quando você fugiu, uma criada da sua casa foi castigada por sua causa. Você precisava sentir como ela se sentiu.", "Aravis ficou quieta, pensando. E nunca mais esqueceu."]),
  P("c14some", ["— E agora, crianças, adeus por um tempo — disse Aslam.", "Ele brilhou como o sol... e sumiu. No jardim ficou só um perfume gostoso e uma luz dourada no ar."]),
  P("c14fim", fim(["Pouco depois, ouviram trombetas no portão do jardim. Chegavam cavaleiros elegantes, com bandeiras.", "E na frente deles vinha um menino com roupas de príncipe. Aravis olhou bem e quase não acreditou: era o <b>Shasta</b>!"], "cavalo15")),
]};
N.capitulo(C14, "cavalo");
})();
