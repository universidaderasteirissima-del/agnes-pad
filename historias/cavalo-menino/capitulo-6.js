"use strict";
/* ============ O Cavalo e seu Menino · Capítulo 6 — Shasta entre os túmulos ============
   Pinturas repintadas: os túmulos dos califas e dos mamelucos, Gérôme (o deserto à noite, o leão à espreita),
   Henriëtte Ronner-Knip (o gato). Brincadeira: fazer carinho no gato e ouvir o ronronar. */
(function(){
const N = window.Narnia, Z = window.NarniaPincel; if (!N || !Z || !Z.fundo) return;
const {tom, ACOES} = N;
const {CENAS, P, dica, aquarela, fundo, capa, fim, falaZona, estrela, NOTAS} = Z;

/* ronronar: um zumbido grave que sobe e desce, e coraçõezinhos */
ACOES.gato = (el, ev) => {
  for (let k = 0; k < 6; k++){ tom(48 + (k % 2)*6, .45, "sawtooth", .035, k*.45); tom(96, .4, "sine", .02, k*.45 + .1) }
  const r = el.getBoundingClientRect(), c = document.createElement("span");
  c.className = "coracao-voa"; c.textContent = "♥";
  c.style.left = ((ev.clientX - r.left)/r.width*100) + "%"; c.style.top = ((ev.clientY - r.top)/r.height*100) + "%";
  el.appendChild(c); setTimeout(() => c.remove(), 1500);
  const b = el.querySelector(".fala-bri"); b.textContent = ["prrrr...", "prrrrrr...", "miau.", "prrr... prrr..."][(+el.dataset.n || 0) % 4]; el.dataset.n = (+el.dataset.n || 0) + 1;
  b.classList.remove("vem"); void b.offsetWidth; b.classList.add("vem");
};
const uivo = () => { tom(520, .8, "sine", .03); tom(700, 1, "sine", .025, .3); tom(460, .9, "sine", .02, .7) };

Object.assign(CENAS, {
  c6capa: {semente: 601, fundo: fundo("tumulos.jpg", [0, 0, .7, .86], {opFundo: .88})},
  c6chegada: {semente: 602, fundo: fundo("tumulos-perto.jpg", [.3, 0, 1, 1])},
  c6sozinho: {semente: 603, fundo: fundo("tumulos-perto.jpg", [0, .1, .6, 1]),
    passos: () => [() => aquarela("#2a2a5a", 90, () => brush.rect(0, 0, 900, 900), .2, .3, .25)]},
  c6noite: {semente: 604, fundo: fundo("noite.jpg", [.45, 0, 1, .7], {tinta: "#0e1424"}),
    toque(x, y){ if (y > 560) return null; uivo(); return {fn: () => estrela(x, y)} }},
  c6gato: {semente: 605, fundo: fundo("gato.jpg", [0, 0, 1, 1], {limiarTraco: 38, tracos: 26000})},
  c6dorme: {semente: 606, fundo: fundo("gato-dorme.jpg", [0, 0, 1, 1], {limiarTraco: 38})},
  c6leao: {semente: 607, fundo: fundo("leao-deserto.jpg", [0, 0, .7, 1])},
  c6manha: {semente: 608, fundo: fundo("tumulos.jpg", [.3, 0, 1, .86], {opFundo: .88})},
  c6deserto: {semente: 609, fundo: fundo("deserto.jpg", [0, 0, .6, .7])},
  c6espera: {semente: 610, fundo: fundo("tumulos-perto.jpg", [.2, 0, .9, .9]),
    passos: () => [() => aquarela("#c0602a", 60, () => brush.rect(0, 0, 900, 900), .2, .3, .2)]},
});

const C6 = {id: "cavalo6", curto: "O gato dos túmulos", mini: N.peca(`<span class="bicho">🐈</span>`, {x: 0, y: 0, w: 100, e: "fade", c: "emoji"}),
  paginas: [
  P("c6capa", capa(6, "O gato dos túmulos", ["Shasta fugiu pelos telhados de Tashbaan e correu para os túmulos dos reis antigos, à beira do deserto."]), {layout: "capa"}),
  P("c6chegada", ["Quando Shasta chegou aos túmulos, o sol já estava se pondo. Eram construções enormes e antigas, de pedra, redondas como colmeias gigantes, com portas escuras.", "E não havia ninguém. Nem Aravis, nem Bri, nem Huin."]),
  P("c6sozinho", ["Shasta se sentou e esperou. O céu foi ficando roxo, depois azul-escuro.", "Ele nunca tinha se sentido tão sozinho. E estava com fome, e com medo daqueles túmulos silenciosos."]),
  P("c6noite", ["Veio a noite. Lá longe, no deserto, os chacais começaram a uivar: <i>auuuuu...</i>", "Shasta encolheu os joelhos e tentou não pensar em fantasmas.", dica("toque no céu: as estrelas e os chacais respondem")]),
  P("c6gato", ["Foi então que apareceu um <b>gato</b>. Um gato grande, de pelo escuro e olhos sérios, que veio andando devagar e se sentou ao lado dele, sem medo nenhum.", "Era como se ele dissesse: <i>não tenha medo, eu fico aqui com você.</i>", dica("faça carinho no gato")], {extra: falaZona("gato", {x: 10, y: 20, w: 80, s: "height:60%"})}),
  P("c6dorme", ["Shasta encostou as costas no gato. Ele era quentinho e macio, e ronronava baixinho.", "E assim, encostado no gato, Shasta adormeceu."]),
  P("c6leao", ["No meio da noite, Shasta acordou com um susto: um rugido enorme, bem pertinho!", "Os chacais saíram correndo, assustados. E Shasta ficou tremendo... mas o rugido não chegou mais perto. Parecia até que estava tomando conta dele."]),
  P("c6manha", ["Quando acordou de novo, já era dia. O gato tinha ido embora.", "O sol estava forte, a areia brilhava, e Shasta continuava sozinho entre os túmulos."]),
  P("c6deserto", ["Lá na frente, para o norte, estava o grande deserto, que ele teria que atravessar para chegar à Arquelândia e a Nárnia.", "Areia, areia e mais areia, até onde a vista alcançava."]),
  P("c6espera", fim(["Shasta esperou o dia inteiro. O sol foi baixando de novo.", "— Será que eles esqueceram de mim? — pensou. — Será que aconteceu alguma coisa com a Aravis?", "Enquanto isso, lá na cidade, a Aravis estava vivendo uma aventura bem diferente..."], "cavalo7")),
]};
N.capitulo(C6, "cavalo");
})();
