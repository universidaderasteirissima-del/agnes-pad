"use strict";
/* ============ O Cavalo e seu Menino · Capítulo 12 — Shasta em Nárnia ============
   Pinturas repintadas: Thomas Cole (o desfiladeiro), Bierstadt (a cachoeira), Hans Hoffmann (o ouriço),
   John Bauer (o alce sob as estrelas), Leighton (a rainha com espada), a paisagem de Nárnia, Lasinsky (Anvard).
   Brincadeiras: a pegada do Leão que vira fonte, o ouriço falante e as trombetas de Nárnia. */
(function(){
const N = window.Narnia, Z = window.NarniaPincel; if (!N || !Z || !Z.falaSeq) return;
const {tom, ACOES} = N;
const {CENAS, P, dica, aquarela, fundo, capa, fim, falaZona, falaSeq, ondas, plop, brilho, estrela, NOTAS} = Z;

const fanfarra = () => [392, 523, 659, 784].forEach((f, k) => { tom(f, .35, "sawtooth", .03, k*.12); tom(f*2, .3, "triangle", .02, k*.12) });

/* pegada de leão cheia de água */
const pata = (x, y) => {
  aquarela("#4f8fb4", 170, () => brush.circle(x, y + 18, 34, .25), .3, .3, .5);
  [[-40, -22], [-15, -44], [15, -44], [40, -22]].forEach(([dx, dy]) => aquarela("#4f8fb4", 170, () => brush.circle(x + dx, y + dy, 13, .2), .3, .3, .5));
};
ACOES.ourico = falaSeq(["— Bom dia! Quem é você?", "— Um menino humano! Aqui em Nárnia!", "— Exércitos? Calormanos? Que horror!", "— Vou avisar todo mundo agora mesmo!", "— Ah, e muito prazer: eu sou um ouriço."],
  n => { tom(988 + n*40, .08, "square", .02); tom(1175 + n*40, .08, "square", .02, .09) });

Object.assign(CENAS, {
  c12capa: {semente: 1201, fundo: fundo("cachoeira.jpg", [0, 0, 1, .75])},
  c12pegada: {semente: 1202, fundo: fundo("passo.jpg", [.2, .3, .8, 1]),
    toque(x, y){ if (y < 300) return null; plop(); return {fn: () => { pata(x, y); ondas(x, y + 10, "#2f5f80")() }} }},
  c12desce: {semente: 1203, fundo: fundo("cachoeira.jpg", [0, .3, 1, 1])},
  c12ourico: {semente: 1204, fundo: fundo("ourico.jpg", [0, .1, .62, .95], {limiarTraco: 34, tracos: 28000})},
  c12bichos: {semente: 1205, fundo: fundo("alce.jpg", [0, 0, 1, .74], {limiarTraco: 40}),
    toque(x, y){ if (y > 520) return null; tom(NOTAS[Math.floor(Math.random()*NOTAS.length)]*1.5, 1, "sine", .05); return {fn: () => estrela(x, y)} }},
  c12anoes: {semente: 1206, fundo: fundo("narnia.jpg", [0, 0, 1, 1])},
  c12exercito: {semente: 1207, fundo: fundo("rainha-espada.jpg", [0, 0, 1, .8]),
    toque(x, y){ fanfarra(); return {fn: brilho(x, y, "#d9a92a")} }},
  c12corin: {semente: 1208, fundo: fundo("galope.jpg", [0, 0, 1, 1])},
  c12marcha: {semente: 1209, fundo: fundo("passo.jpg", [0, 0, .7, .85]),
    passos: () => [() => aquarela("#22254e", 150, () => brush.rect(0, 0, 900, 900), .2, .3, .4)]},
  c12fim: {semente: 1210, fundo: fundo("castelo.jpg", [.1, .08, .9, .9])},
});

const C12 = {id: "cavalo12", curto: "Shasta em Nárnia", mini: N.peca(`<span class="bicho">🦔</span>`, {x: 0, y: 0, w: 100, e: "fade", c: "emoji"}),
  paginas: [
  P("c12capa", capa(12, "Shasta em Nárnia", ["Depois de andar a noite inteira com o Leão na névoa, Shasta acordou num lugar novo, cheio de luz."]), {layout: "capa"}),
  P("c12pegada", ["No chão, bem ao lado dele, havia uma <b>pegada</b> enorme de leão. Enquanto Shasta olhava, a pegada começou a se encher de água fresquinha: era uma nova fonte!", "Shasta bebeu, lavou o rosto e se sentiu forte de novo.", dica("toque na pegada para encher de água")]),
  P("c12desce", ["Ele desceu a montanha por um vale cheio de árvores, flores e riachos que brilhavam ao sol.", "O ar era tão gostoso que dava vontade de cantar. Shasta nunca tinha visto um lugar tão bonito."]),
  P("c12ourico", ["De repente, uma vozinha falou bem perto dos pés dele: — Bom dia!", "Era um <b>ouriço</b>! Um ouriço que falava, como Bri e Huin.", dica("toque no ouriço")], {extra: falaZona("ourico", {x: 6, y: 6, w: 86, s: "height:60%"})}),
  P("c12bichos", ["Logo vieram outros bichos ver o menino: coelhos, um veado enorme de chifres grandes, esquilos, passarinhos...", "Todos falavam, todos queriam saber das novidades.", dica("toque no céu para acender estrelas")]),
  P("c12anoes", ["Três <b>anões</b> de barba ruiva levaram o Shasta para a casinha deles e prepararam o melhor café da manhã da vida dele: ovos, toucinho, cogumelos, torradas com manteiga e leite quentinho.", "Depois Shasta dormiu na grama, de barriga cheia, até a tarde."]),
  P("c12exercito", ["Quando acordou, ouviu trombetas: <i>tantarããã!</i> Era o <b>exército de Nárnia</b>, indo ajudar a Arquelândia!", "Na frente vinham o <b>rei Edmundo</b> e a <b>rainha Lúcia</b>, com faunos, centauros, gigantes e até um leopardo.", dica("toque para soar as trombetas")]),
  P("c12corin", ["E quem estava no meio deles? O <b>príncipe Corin</b>, o menino igualzinho ao Shasta!", "— Você! — gritou Corin, contente. — Vem com a gente! Vamos lutar juntos!"]),
  P("c12marcha", ["Deram um cavalo ao Shasta, e o exército marchou a noite inteira pelas montanhas.", "Shasta nunca tinha lutado. Ele estava com medo... mas não quis ficar para trás."]),
  P("c12fim", fim(["Quando o dia clareou, lá embaixo, eles viram o castelo de <b>Anvard</b>.", "E em volta do castelo estavam os cavaleiros de Rabadash, com um tronco enorme, tentando derrubar o portão!"], "cavalo13")),
]};
N.capitulo(C12, "cavalo");
})();
