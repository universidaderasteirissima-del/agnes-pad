"use strict";
/* ============ O Cavalo e seu Menino · Capítulo 15 — Rabadash, o ridículo ============
   Pinturas repintadas: Lasinsky (Anvard), Leighton (a corte), Aivazovsky (o mar), Benjamin-Constant (o trono),
   Rosa Bonheur (o retrato do leão e o burro), Gérôme (Tashbaan), Lewis (o banquete).
   Brincadeiras: as reclamações de Rabadash, o burro que zurra e a festa no castelo. Último capítulo do livro 3. */
(function(){
const N = window.Narnia, Z = window.NarniaPincel; if (!N || !Z || !Z.falaSeq) return;
const {tom, ACOES} = N;
const {CENAS, P, dica, aquarela, fundo, capa, fim, falaZona, falaSeq, brilho, estrela, NOTAS} = Z;

const zurro = () => { for (let k = 0; k < 3; k++){ tom(620, .22, "sawtooth", .035, k*.55); tom(310, .3, "sawtooth", .045, k*.55 + .22) } };
const confete = (x, y) => () => { for (let i = 0; i < 7; i++){ const c = ["#c0391b", "#d9a92a", "#2a6fa8", "#3c8a3c", "#a8327a"][i % 5]; aquarela(c, 170, () => brush.circle(x + (Math.random() - .5)*120, y + (Math.random() - .5)*120, 7 + Math.random()*6, .3), .3, .3, .6) } };

ACOES.rabadash = falaSeq(["— Eu não peço perdão a ninguém!", "— Vocês vão ver! O exército do meu pai vai voltar!", "— O grande Tash vai acabar com todos vocês!", "— Bárbaros! Feiticeiros! Demônios do norte!"],
  n => { tom(160 - n*8, .25, "sawtooth", .04); tom(120 - n*8, .3, "sawtooth", .04, .15) });
ACOES.burro = falaSeq(["— Iii-óóó!", "— Iii-óóó! Iii-óóó!", "(as orelhas do Rabadash ficaram compridas, compridas...)", "(e o príncipe virou um burro de verdade!)"], () => zurro());

Object.assign(CENAS, {
  c15capa: {semente: 1501, fundo: fundo("castelo.jpg", [.12, .06, .9, .85])},
  c15cor: {semente: 1502, fundo: fundo("corte.jpg", [0, 0, 1, 1])},
  c15barco: {semente: 1503, fundo: fundo("mar.jpg", [.2, 0, .9, 1], {tracos: 18000}),
    passos: () => [() => aquarela("#1d2a5a", 90, () => brush.rect(0, 0, 900, 900), .2, .3, .25)]},
  c15corin: {semente: 1504, fundo: fundo("galope.jpg", [0, 0, 1, 1])},
  c15julgamento: {semente: 1505, fundo: fundo("trono.jpg", [0, .25, .7, 1])},
  c15aslam: {semente: 1506, fundo: fundo("aslam.jpg", [0, .05, 1, .85], {limiarTraco: 36, tracos: 28000}),
    passos: () => [() => aquarela("#f2c44a", 60, () => brush.rect(0, 0, 900, 900), .3, .3, .1)],
    toque(x, y){ tom(523, .8, "sine", .04); tom(784, 1, "sine", .03, .15); return {fn: brilho(x, y)} }},
  c15burro: {semente: 1507, fundo: fundo("burro.jpg", [0, .1, 1, 1], {limiarTraco: 38})},
  c15tash: {semente: 1508, fundo: fundo("tashbaan-sol.jpg", [.3, 0, .95, 1])},
  c15festa: {semente: 1509, fundo: fundo("banquete.jpg", [0, 0, 1, 1]),
    toque(x, y){ tom(NOTAS[Math.floor(Math.random()*NOTAS.length)], .5, "triangle", .05); tom(NOTAS[Math.floor(Math.random()*NOTAS.length)]*2, .4, "sine", .03, .1); return {fn: confete(x, y)} }},
  c15fim: {semente: 1510, fundo: fundo("castelo.jpg", [0, .25, 1, 1]),
    passos: () => [() => aquarela("#22254e", 160, () => brush.rect(0, 0, 900, 900), .2, .3, .45)],
    toque(x, y){ if (y > 500) return null; tom(NOTAS[Math.floor(Math.random()*NOTAS.length)]*1.5, 1.2, "sine", .05); return {fn: () => estrela(x, y)} }},
});

const C15 = {id: "cavalo15", curto: "Rabadash, o ridículo", mini: N.peca(`<span class="bicho">🫏</span>`, {x: 0, y: 0, w: 100, e: "fade", c: "emoji"}),
  paginas: [
  P("c15capa", capa(15, "Rabadash, o ridículo", ["O menino pobre, filho de pescador, tinha chegado ao jardim do eremita vestido de príncipe. Como assim?"]), {layout: "capa"}),
  P("c15cor", ["— Aravis — disse ele, meio envergonhado —, o meu nome de verdade não é Shasta. É <b>Cor</b>.", "— Eu sou filho do rei Luna, e irmão gêmeo do Corin. Sou um príncipe da Arquelândia!"]),
  P("c15barco", ["Quando ele e o Corin eram bebês, um homem malvado roubou o pequeno Cor e fugiu de barco pelo mar.", "Mas o barco foi levado pelas ondas até a praia da Calormânia, onde o pescador Arsheesh encontrou o bebê... e o chamou de Shasta."]),
  P("c15corin", ["Como Cor era o mais velho, um dia seria ele o rei da Arquelândia.", "E o Corin ficou feliz da vida! — Oba! Eu nunca vou ter que ser rei! Vou poder brincar a vida inteira!"]),
  P("c15julgamento", ["Enquanto isso, no castelo, o príncipe <b>Rabadash</b> foi tirado do gancho e levado diante dos reis.", "O rei Luna ofereceu perdão, se ele prometesse se comportar. Mas Rabadash só gritava e fazia caretas.", dica("toque no Rabadash")], {extra: falaZona("rabadash", {x: 6, y: 6, w: 86, s: "height:60%"})}),
  P("c15aslam", ["Então, de repente, todos ficaram em silêncio. <b>Aslam</b> estava ali, no meio do salão.", "— Rabadash — disse o Leão —, ainda dá tempo. Esqueça o seu orgulho e aceite o perdão.", "Mas Rabadash mostrou a língua e mexeu as orelhas para assustar o Leão...", dica("toque no Aslam")]),
  P("c15burro", ["E as orelhas dele começaram a crescer... crescer... e ficaram compridas e peludas! O rosto ficou comprido, as mãos viraram cascos...", "Rabadash tinha virado um <b>burro</b>!", dica("toque no burro")], {extra: falaZona("burro", {x: 6, y: 6, w: 86, s: "height:60%"})}),
  P("c15tash", ["Aslam explicou: ele só voltaria a ser gente diante do templo de Tash, na festa da sua cidade. E se um dia se afastasse de lá, viraria burro de novo.", "Por isso, Rabadash nunca mais fez guerra. Mas, nas costas dele, todo mundo o chamava de <b>Rabadash, o Ridículo</b>!"]),
  P("c15festa", ["Naquela noite houve uma grande festa no castelo de Anvard, com música, danças e muita comida.", "Bri e Huin foram, finalmente, morar em <b>Nárnia</b>, livres, como sempre sonharam. E visitavam os amigos sempre que podiam.", dica("toque na festa")]),
  P("c15fim", fim(["Os anos passaram. Cor e Aravis cresceram, ficaram grandes amigos... e quando ficaram adultos, se casaram.", "Foram o rei e a rainha da Arquelândia, e tiveram um filho chamado <b>Ram, o Grande</b>, o rei mais famoso daquela terra.", "<b>Fim de O Cavalo e seu Menino.</b> Boa noite! 🌙"], "caspian1", "Fim do livro 3 · toque no céu para acender as estrelas")),
]};
N.capitulo(C15, "cavalo");
})();
