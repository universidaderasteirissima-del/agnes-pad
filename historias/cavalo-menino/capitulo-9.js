"use strict";
/* ============ O Cavalo e seu Menino · Capítulo 9 — Através do deserto ============
   Pinturas repintadas: os túmulos, Gérôme (o deserto à noite), Fromentin (o lago no oásis), a caravana.
   Brincadeiras: acender a estrela-guia e tocar a água do vale para beber.
   Também cria ajudantes para os capítulos 10 a 15 (falaSeq, ondas, brilho). */
(function(){
const N = window.Narnia, Z = window.NarniaPincel; if (!N || !Z || !Z.fundo) return;
const {tom, ACOES} = N;
const {CENAS, P, dica, aquarela, solido, traco, fundo, capa, fim, falaZona, estrela, NOTAS} = Z;

/* ---------- ajudantes compartilhados ---------- */
const circulo = (cx, cy, r, n = 28) => Array.from({length: n + 1}, (_, i) => { const a = i/n*Math.PI*2; return [cx + Math.cos(a)*r, cy + Math.sin(a)*r*.45] });
/* fala em sequência: cada toque mostra a próxima frase do balão */
const falaSeq = (lista, som) => el => {
  const n = (+el.dataset.n || 0) % lista.length; el.dataset.n = n + 1;
  const b = el.querySelector(".fala-bri"); b.textContent = lista[n]; b.classList.remove("vem"); void b.offsetWidth; b.classList.add("vem");
  if (som) som(n);
};
/* ondinhas na água */
const ondas = (x, y, cor = "#e6f4ff") => () => {
  aquarela("#7fb6d0", 80, () => brush.polygon(circulo(x, y, 34)), .4, .3, .1);
  traco("pen", cor, 1.3, () => [14, 30, 50].forEach(r => brush.spline(circulo(x, y, r), .3)));
};
const plop = () => { tom(880, .12, "sine", .06); tom(560, .2, "sine", .04, .06); tom(1320, .08, "sine", .02, .1) };
/* brilho dourado com raios */
const brilho = (x, y, cor = "#f2c44a") => () => {
  aquarela(cor, 120, () => brush.circle(x, y, 40, .2), .5, .3, 0);
  traco("pen", cor, 1.4, () => { for (let i = 0; i < 12; i++){ const a = i/12*Math.PI*2; brush.line(x + Math.cos(a)*16, y + Math.sin(a)*16, x + Math.cos(a)*52, y + Math.sin(a)*52) } });
};
Object.assign(Z, {falaSeq, ondas, plop, brilho, circulo});

/* ---------- brincadeiras deste capítulo ---------- */
ACOES.aravisConta = falaSeq(["— Shasta! Você está aqui!", "— Eu ouvi tudo, escondida atrás de um sofá...", "— O príncipe Rabadash vai atacar a Arquelândia!", "— Precisamos chegar antes dele. Agora!"],
  n => { tom(440 + n*40, .2, "triangle", .04); tom(560 + n*40, .2, "triangle", .03, .1) });

Object.assign(CENAS, {
  c9capa: {semente: 901, fundo: fundo("tumulos.jpg", [0, 0, .7, .86], {opFundo: .88}),
    passos: () => [() => aquarela("#22254e", 150, () => brush.rect(0, 0, 900, 900), .2, .3, .3)]},
  c9encontro: {semente: 902, fundo: fundo("tumulos-perto.jpg", [.1, 0, .8, .9]),
    passos: () => [() => aquarela("#22254e", 150, () => brush.rect(0, 0, 900, 900), .2, .3, .4)]},
  c9cavalos: {semente: 903, fundo: fundo("huin.jpg", [0, 0, 1, 1], {limiarTraco: 36}),
    passos: () => [() => aquarela("#22254e", 90, () => brush.rect(0, 0, 900, 900), .2, .3, .25)]},
  c9partida: {semente: 904, fundo: fundo("noite.jpg", [.4, 0, 1, .7], {tinta: "#0e1424"}),
    passos: () => [() => aquarela("#fff6c8", 230, () => brush.circle(700, 130, 10, .05), .4, .3, .6)],
    toque(x, y){ if (y > 560) return null; tom(NOTAS[Math.floor(Math.random()*NOTAS.length)]*1.5, 1.2, "sine", .05); return {fn: () => estrela(x, y)} }},
  c9amanhecer: {semente: 905, fundo: fundo("deserto.jpg", [0, 0, .6, .7]),
    passos: () => [() => aquarela("#e08a3a", 70, () => brush.rect(0, 0, 900, 900), .2, .3, .18)]},
  c9calor: {semente: 906, fundo: fundo("deserto.jpg", [.4, .1, 1, .8]),
    passos: () => [() => aquarela("#f3d06a", 220, () => brush.circle(680, 170, 70, .1), .5, .3, .5)]},
  c9caravana: {semente: 907, fundo: fundo("viagem.jpg", [0, 0, 1, 1])},
  c9vale: {semente: 908, fundo: fundo("oasis.jpg", [.25, 0, 1, 1])},
  c9agua: {semente: 909, fundo: fundo("oasis.jpg", [.15, .3, .75, 1]),
    toque(x, y){ if (y < 380) return null; plop(); return {fn: ondas(x, y)} }},
  c9dorme: {semente: 910, fundo: fundo("oasis.jpg", [0, 0, .7, 1]),
    passos: () => [() => aquarela("#1d2a5a", 110, () => brush.rect(0, 0, 900, 900), .2, .3, .3)]},
});

const C9 = {id: "cavalo9", curto: "Através do deserto", mini: N.peca(`<span class="bicho">🏜️</span>`, {x: 0, y: 0, w: 100, e: "fade", c: "emoji"}),
  paginas: [
  P("c9capa", capa(9, "Através do deserto", ["Era noite nos túmulos dos reis antigos. Shasta esperava sozinho... e Aravis vinha correndo pela escuridão."]), {layout: "capa"}),
  P("c9encontro", ["— Shasta? É você? — sussurrou uma voz entre os túmulos.", "Era a Aravis! Os dois ficaram tão contentes de se ver que até esqueceram que, no começo da viagem, nem gostavam muito um do outro.", dica("toque na Aravis para ouvir a notícia")], {extra: falaZona("aravisConta", {x: 6, y: 6, w: 86, s: "height:60%"})}),
  P("c9cavalos", ["Logo chegaram também Bri e Huin, trazidos por um criado da Lasaraleen.", "— Não há tempo a perder — disse Huin. — Temos que atravessar o deserto e avisar o rei Luna, da Arquelândia, antes que Rabadash chegue lá!"]),
  P("c9partida", ["E partiram na mesma hora, no meio da noite, pela areia fria do deserto.", "Para não se perderem, seguiam uma estrela bem brilhante, lá no norte, por cima do <b>monte Pire</b>, a montanha de dois picos.", dica("toque no céu para acender as estrelas")]),
  P("c9amanhecer", ["Cavalgaram a noite inteira. Quando o sol nasceu, viram que estavam no meio do nada: só areia, para todos os lados.", "Nem uma árvore, nem uma pedra, nem um passarinho."]),
  P("c9calor", ["E então veio o calor. A areia brilhava tanto que doía nos olhos. Os cavalos suavam, Shasta e Aravis tinham a boca seca de sede.", "Ninguém falava nada. Só se ouvia o <i>chuf, chuf</i> dos cascos na areia."]),
  P("c9caravana", ["Bri, que era o mais orgulhoso, foi ficando para trás, cansado.", "Mas a pequena Huin continuava firme, passo após passo, sem reclamar.", "— Vamos — dizia ela baixinho. — Falta pouco."]),
  P("c9vale", ["No fim da tarde, quando já não aguentavam mais, a areia acabou de repente na beira de um vale estreito.", "E lá embaixo havia uma coisa maravilhosa: <b>verde</b>! Capim, árvores e um riozinho correndo entre as pedras."]),
  P("c9agua", ["Eles desceram correndo. Os cavalos meteram o focinho na água e beberam, beberam, beberam.", "Shasta e Aravis enfiaram a cabeça inteira no rio. Nunca uma água tinha sido tão gostosa!", dica("toque na água para beber")]),
  P("c9dorme", fim(["Depois comeram capim (os cavalos) e as frutas da sacola (as crianças), e se deitaram na grama macia.", "— Só um pouquinho — disse Bri. — Depois a gente continua.", "Mas estavam tão cansados que dormiram a noite inteira... e acordaram tarde demais!"], "cavalo10")),
]};
N.capitulo(C9, "cavalo");
})();
