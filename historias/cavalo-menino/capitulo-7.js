"use strict";
/* ============ O Cavalo e seu Menino · Capítulo 7 — Aravis em Tashbaan ============
   Pinturas repintadas: Gérôme (o mercado), Fausto Zonaro (a liteira), Falero (Aravis), J. F. Lewis (a casa
   e o banquete de Lasaraleen), Aivazovsky (o rio), Ludwig Deutsch (o guarda e os sábios), Benjamin-Constant.
   Brincadeira: ouvir as fofocas da Lasaraleen. */
(function(){
const N = window.Narnia, Z = window.NarniaPincel; if (!N || !Z || !Z.fundo) return;
const {tom, ACOES} = N;
const {CENAS, P, dica, aquarela, fundo, capa, fim, falaZona} = Z;

const FOFOCAS = ["— Aravis! Querida! O que você está fazendo vestida desse jeito?!", "— Sabia que o príncipe Rabadash está furioso? Hihihi!", "— E o meu vestido novo, você viu? É de seda de Tashbaan!", "— Fugir? De um grão-vizir rico? Você ficou maluca?", "— Ai, eu adoro uma festa! Você não adora uma festa?", "— Tá bom, tá bom, eu ajudo. Mas não conta pra ninguém!"];
ACOES.lasaraleen = el => {
  const n = (+el.dataset.n || 0) % FOFOCAS.length; el.dataset.n = n + 1;
  const b = el.querySelector(".fala-bri"); b.textContent = FOFOCAS[n]; b.classList.remove("vem"); void b.offsetWidth; b.classList.add("vem");
  [660, 784, 880, 784].forEach((f, k) => tom(f + Math.random()*40, .08, "triangle", .035, k*.07));      /* risadinha */
};

Object.assign(CENAS, {
  c7capa: {semente: 701, fundo: fundo("liteira.jpg", [0, 0, 1, 1])},
  c7multidao: {semente: 702, fundo: fundo("mercado.jpg", [0, .2, 1, 1], {tracos: 24000})},
  c7liteira: {semente: 703, fundo: fundo("liteira.jpg", [.3, .1, .9, 1])},
  c7aravis: {semente: 704, fundo: fundo("aravis.jpg", [0, .05, 1, .85], {limiarTraco: 36, tracos: 24000})},
  c7casa: {semente: 705, fundo: fundo("recepcao.jpg", [0, 0, .7, 1])},
  c7banquete: {semente: 706, fundo: fundo("banquete.jpg", [0, 0, .75, .9])},
  c7rio: {semente: 707, fundo: fundo("tashbaan-porto.jpg", [.3, 0, 1, 1]),
    passos: () => [() => aquarela("#14204a", 110, () => brush.rect(0, 0, 900, 900), .2, .3, .3)]},
  c7corredor: {semente: 708, fundo: fundo("guarda.jpg", [0, 0, 1, .9]),
    passos: () => [() => aquarela("#14204a", 90, () => brush.rect(0, 0, 900, 900), .2, .3, .25)]},
  c7sala: {semente: 709, fundo: fundo("trono.jpg", [0, .1, .8, 1])},
  c7passos: {semente: 710, fundo: fundo("sabios.jpg", [0, .1, 1, 1])},
});

const C7 = {id: "cavalo7", curto: "Aravis em Tashbaan", mini: N.peca(`<span class="bicho">💬</span>`, {x: 0, y: 0, w: 100, e: "fade", c: "emoji"}),
  paginas: [
  P("c7capa", capa(7, "Aravis em Tashbaan", ["Enquanto Shasta esperava nos túmulos, o que será que tinha acontecido com Aravis?"]), {layout: "capa"}),
  P("c7multidao", ["Quando os narnianos levaram o Shasta, Aravis ficou presa no meio da multidão, com Bri e Huin.", "Ela tentava sair dali sem chamar atenção, com a cabeça baixa, disfarçada de menina pobre..."]),
  P("c7liteira", ["De repente, passou uma <b>liteira</b> enorme, toda enfeitada, carregada por escravos. E lá de dentro uma voz gritou:", "— Aravis! Aravis, é você?! Era <b>Lasaraleen</b>, uma velha amiga dela, que falava sem parar e ria de tudo.", dica("toque na Lasaraleen")], {extra: falaZona("lasaraleen", {x: 4, y: 4, w: 90, s: "height:60%"})}),
  P("c7aravis", ["Aravis não teve jeito: subiu na liteira e contou tudo para a amiga, bem baixinho.", "Lasaraleen não conseguia entender: — Fugir de um casamento com o grão-vizir? Mas ele é tão rico!"]),
  P("c7casa", ["Lasaraleen levou Aravis para a sua casa, um palácio cheio de almofadas, fontes e criadas.", "Deu banho, deu roupas limpas e mandou que os criados levassem Bri e Huin para o estábulo."]),
  P("c7banquete", ["E encheu a amiga de comida gostosa e de fofocas: quem casou com quem, qual vestido estava na moda, qual festa tinha sido a mais bonita...", "Aravis só pensava em uma coisa: como sair da cidade e encontrar o Shasta nos túmulos."]),
  P("c7rio", ["Finalmente, Lasaraleen teve uma ideia: — Nos jardins do palácio do Tisroc tem um portãozinho que dá para o rio. De lá você consegue sair da cidade sem passar pelos guardas!", "Mas para chegar lá, elas teriam que atravessar o palácio... à noite."]),
  P("c7corredor", ["Quando a noite chegou, as duas meninas entraram escondidinhas no palácio do Tisroc, o rei da Calormânia.", "Corredores compridos, colunas de mármore, guardas por todo lado... Lasaraleen tremia e dava risadinhas de nervoso."]),
  P("c7sala", ["Elas entraram numa sala enorme e vazia, toda decorada de ouro. Era só atravessar e chegar ao jardim..."]),
  P("c7passos", fim(["Mas, bem nessa hora, ouviram <b>passos</b> e vozes vindo na direção delas!", "— Rápido, atrás do sofá! — cochichou Lasaraleen. E as duas se esconderam, sem respirar..."], "cavalo8")),
]};
N.capitulo(C7, "cavalo");
})();
