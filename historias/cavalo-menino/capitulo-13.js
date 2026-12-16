"use strict";
/* ============ O Cavalo e seu Menino · Capítulo 13 — A batalha de Anvard ============
   Pinturas repintadas: Lasinsky (o castelo de Burg Eltz, nosso Anvard), Paolo Uccello (a batalha de San Romano),
   a paisagem com São Jerônimo (o jardim do eremita), Leighton (a corte).
   Brincadeiras: o tronco batendo no portão, as espadas que soltam faíscas e a lagoa mágica do eremita. */
(function(){
const N = window.Narnia, Z = window.NarniaPincel; if (!N || !Z || !Z.falaSeq) return;
const {tom, ACOES} = N;
const {CENAS, P, dica, aquarela, solido, traco, fundo, capa, fim, falaZona, falaSeq, ondas, brilho} = Z;

const bum = () => { tom(48, .6, "sawtooth", .08); tom(70, .4, "triangle", .07, .02) };
const poeira = (x, y) => () => { aquarela("#8a6a44", 170, () => brush.circle(x, y, 60, .5), .5, .5, .1); aquarela("#b89a70", 160, () => brush.circle(x - 40, y - 25, 40, .5), .5, .5, .1) };
const tlim = () => { tom(1568, .25, "square", .02); tom(2093, .3, "triangle", .03, .02); tom(1318, .2, "triangle", .02, .05) };
const faisca = (x, y) => () => { aquarela("#ffe08a", 140, () => brush.circle(x, y, 26, .3), .4, .3, .2); traco("pen", "#fff1a8", 2.6, () => { for (let i = 0; i < 11; i++){ const a = Math.random()*Math.PI*2, r = 34 + Math.random()*46; brush.line(x, y, x + Math.cos(a)*r, y + Math.sin(a)*r) } }) };
const boing = () => { tom(220, .25, "sine", .06); tom(330, .25, "sine", .05, .12); tom(165, .4, "sine", .05, .24) };

ACOES.lagoa = falaSeq(["— Estou vendo o exército de Nárnia descendo a montanha!", "— O rei Edmundo luta com muita coragem.", "— A rainha Lúcia atira flechas com o seu arco!", "— Os gigantes pisam firme, e os gatos de Nárnia assustam os cavalos!", "— O rei Luna saiu do castelo com os seus homens!", "— E Rabadash... pulou de uma escada e ficou pendurado num gancho da parede! Ha, ha!"],
  n => { tom(660 + n*30, .5, "sine", .03); tom(990 + n*30, .4, "sine", .02, .1) });

Object.assign(CENAS, {
  c13capa: {semente: 1301, fundo: fundo("castelo.jpg", [.15, .06, .9, .8])},
  c13meninos: {semente: 1302, fundo: fundo("galope.jpg", [0, 0, 1, 1])},
  c13portao: {semente: 1303, fundo: fundo("castelo.jpg", [.3, .2, .85, .7]),
    toque(x, y){ bum(); return {fn: poeira(x, y)} }},
  c13carga: {semente: 1304, fundo: fundo("batalha.jpg", [.2, 0, .75, 1], {tracos: 26000}),
    toque(x, y){ tlim(); return {fn: faisca(x, y)} }},
  c13lagoa: {semente: 1305, fundo: fundo("eremita-paisagem.jpg", [0, .2, .65, 1]),
    passos: () => [() => aquarela("#5f9fc0", 110, () => brush.circle(450, 620, 230, .3), .4, .3, .45)]},
  c13shasta: {semente: 1306, fundo: fundo("batalha.jpg", [0, 0, .5, 1], {tracos: 26000})},
  c13gigantes: {semente: 1307, fundo: fundo("batalha.jpg", [.5, 0, 1, 1], {tracos: 26000})},
  c13gancho: {semente: 1308, fundo: fundo("castelo.jpg", [.35, .1, .75, .55]),
    toque(x, y){ boing(); return {fn: brilho(x, y, "#f2c44a")} }},
  c13vitoria: {semente: 1309, fundo: fundo("corte.jpg", [0, 0, 1, 1])},
  c13fim: {semente: 1310, fundo: fundo("castelo.jpg", [0, .3, 1, 1])},
});

const C13 = {id: "cavalo13", curto: "A batalha de Anvard", mini: N.peca(`<span class="bicho">🏰</span>`, {x: 0, y: 0, w: 100, e: "fade", c: "emoji"}),
  paginas: [
  P("c13capa", capa(13, "A batalha de Anvard", ["O exército de Nárnia chegou ao castelo de Anvard. Lá embaixo, os cavaleiros de Rabadash atacavam o portão."]), {layout: "capa"}),
  P("c13meninos", ["— Vocês dois são pequenos demais para lutar — disse o rei Edmundo a Corin e Shasta. — Fiquem lá atrás!", "Mas o Corin não queria ficar de fora de jeito nenhum. E o Shasta foi junto, sem saber nem segurar a espada direito."]),
  P("c13portao", ["Os calormanos tinham cortado uma árvore enorme e batiam com o tronco no portão do castelo: <i>BUM! BUM! BUM!</i>", "Lá dentro, o rei Luna e os seus homens seguravam o portão com toda a força.", dica("toque no portão")]),
  P("c13carga", ["Então as trombetas de Nárnia tocaram, e o exército desceu a montanha correndo!", "Cavalos, centauros, faunos, ursos... As espadas batiam umas nas outras: <i>tlim! tlem! tlim!</i>", dica("toque para as espadas soltarem faíscas")]),
  P("c13lagoa", ["Enquanto isso, lá longe, no jardim do eremita, Aravis e os cavalos estavam aflitos.", "O eremita olhou dentro da sua <b>lagoa mágica</b>, onde ele conseguia ver coisas que aconteciam longe, e foi contando tudo o que via...", dica("toque na lagoa")], {extra: falaZona("lagoa", {x: 6, y: 6, w: 86, s: "height:60%"})}),
  P("c13shasta", ["E o Shasta? No meio da confusão, o cavalo dele saiu correndo, e ele caiu no chão!", "Ficou ali, encolhidinho, enquanto a batalha passava por cima e em volta dele. Mas nada de mal aconteceu."]),
  P("c13gigantes", ["Os <b>gigantes</b> de Nárnia pisavam firme, e os grandes <b>gatos</b> da montanha assustavam os cavalos calormanos, que fugiam para todos os lados.", "Os soldados de Rabadash começaram a se render, um atrás do outro."]),
  P("c13gancho", ["E o príncipe Rabadash? Ele pulou de uma escada gritando: <b>— O raio de Tash cai do alto!</b>", "Mas a cota de malha dele enganchou num gancho da parede... e ele ficou pendurado, balançando, com as perninhas no ar, enquanto todo mundo ria!", dica("toque no muro")]),
  P("c13vitoria", ["A batalha acabou. Anvard estava salva!", "O rei Luna saiu do castelo e abraçou o rei Edmundo. E os narnianos e os arquelandeses comemoraram juntos."]),
  P("c13fim", fim(["Então o rei Luna viu o Shasta, sujo de terra, ao lado do Corin. Os dois, lado a lado, eram iguaizinhos.", "O rei arregalou os olhos, começou a chorar de alegria e gritou:", "<b>— Cor! Meu filho Cor, que se perdeu quando era bebê!</b>"], "cavalo14")),
]};
N.capitulo(C13, "cavalo");
})();
