"use strict";
/* ============ O Cavalo e seu Menino · Capítulo 5 — O príncipe Corin ============
   Pinturas repintadas: Benjamin-Constant (a sala do trono de Rabadash), J. F. Lewis (a casa dos narnianos),
   Aivazovsky (o porto), Ludwig Deutsch (o guarda e a janela), Gérôme (os telhados de Tashbaan).
   Brincadeiras: Corin fala; pular de telhado em telhado tocando o caminho. */
(function(){
const N = window.Narnia, Z = window.NarniaPincel; if (!N || !Z || !Z.fundo) return;
const {tom, ACOES} = N;
const {CENAS, P, dica, solido, aquarela, fundo, capa, fim, falaZona} = Z;

/* pegadas: cada toque deixa um par de pegadas e um pulinho */
const pegada = (x, y) => () => {
  solido("#3a2414", 230, () => { brush.polygon(elipsePe(x - 9, y, -12)); brush.polygon(elipsePe(x + 9, y - 10, 12)) });
  aquarela("#f2c94a", 60, () => brush.circle(x, y - 5, 30, .3), .5, .3, 0);
};
function elipsePe(cx, cy, giro){ const a = giro*Math.PI/180; return Array.from({length: 14}, (_, i) => { const t = i/14*Math.PI*2, px = Math.cos(t)*6, py = Math.sin(t)*11; return [cx + px*Math.cos(a) - py*Math.sin(a), cy + px*Math.sin(a) + py*Math.cos(a)] }) }
let pulos = 0;
const pulo = () => { pulos++; tom(330 + (pulos % 6)*60, .18, "triangle", .06); tom(500 + (pulos % 6)*60, .12, "sine", .04, .08) };

const FALAS_CORIN = ["— Ei! Você é igualzinho a mim!", "— Eu sou o Corin, príncipe da Arquelândia.", "— Eu saí para brigar com um menino que falou mal da rainha Susana!", "— Rápido, foge pelo telhado!", "— Boa sorte! A gente se vê em Arquelândia!"];
ACOES.corin = el => {
  const n = (+el.dataset.n || 0) % FALAS_CORIN.length; el.dataset.n = n + 1;
  const b = el.querySelector(".fala-bri"); b.textContent = FALAS_CORIN[n]; b.classList.remove("vem"); void b.offsetWidth; b.classList.add("vem");
  tom(520, .15, "square", .03); tom(660, .15, "square", .03, .1);
};

Object.assign(CENAS, {
  c5capa: {semente: 501, fundo: fundo("trono.jpg", [0, 0, 1, 1])},
  c5conselho: {semente: 502, fundo: fundo("recepcao.jpg", [.3, 0, 1, .9])},
  c5rabadash: {semente: 503, fundo: fundo("trono.jpg", [.15, .2, .85, 1])},
  c5plano: {semente: 504, fundo: fundo("tashbaan-porto.jpg", [.2, 0, .9, 1])},
  c5festa: {semente: 505, fundo: fundo("banquete.jpg", [.3, 0, 1, .8])},
  c5caminho: {semente: 506, fundo: fundo("deserto.jpg", [0, 0, .55, .6])},
  c5janela: {semente: 507, fundo: fundo("guarda.jpg", [0, 0, 1, 1])},
  c5corin: {semente: 508, fundo: fundo("shasta.jpg", [.05, 0, .95, .8], {limiarTraco: 40})},
  c5telhados: {semente: 509, fundo: fundo("telhados.jpg", [0, 0, .7, 1]),
    toque(x, y){ pulo(); return {fn: pegada(x, y)} }},
  c5fuga: {semente: 510, fundo: fundo("telhados.jpg", [.4, 0, 1, 1])},
});

const C5 = {id: "cavalo5", curto: "O príncipe Corin", mini: N.peca(`<span class="bicho">👑</span>`, {x: 0, y: 0, w: 100, e: "fade", c: "emoji"}),
  paginas: [
  P("c5capa", capa(5, "O príncipe Corin", ["Os narnianos acharam que o Shasta era o príncipe Corin. E agora ele estava deitado num sofá, ouvindo um segredo..."]), {layout: "capa"}),
  P("c5conselho", ["Os narnianos se reuniram: o rei <b>Edmundo</b>, a rainha <b>Susana</b>, o fauno <b>Tumnus</b>, um anão e alguns nobres.", "Estavam todos muito sérios. Tinham vindo a Tashbaan porque o príncipe da Calormânia queria se casar com a rainha Susana."]),
  P("c5rabadash", ["O príncipe se chamava <b>Rabadash</b>. Quando visitou Nárnia, parecia gentil. Mas em Tashbaan mostrou quem era de verdade: orgulhoso, mandão e cruel.", "— Eu não quero me casar com ele — disse a rainha Susana. — Nunca!"]),
  P("c5plano", ["O problema é que Rabadash não ia deixar os narnianos irem embora. Eles eram praticamente prisioneiros!", "Então o Sr. Tumnus teve uma ideia: — O nosso navio está no porto. Vamos fugir por ele!"]),
  P("c5festa", ["O plano era assim: eles iam convidar todo mundo para uma grande festa no navio. E, no meio da noite, quando ninguém desconfiasse, levantariam as velas e partiriam para Nárnia.", "Shasta prestava atenção em tudo, sem se mexer."]),
  P("c5caminho", ["E Shasta ouviu também como chegar à Arquelândia, o país do príncipe Corin, vizinho de Nárnia: era preciso atravessar o <b>grande deserto</b>, seguindo para o norte, até um rio.", "Ele guardou tudo bem guardadinho na cabeça."]),
  P("c5janela", ["Quando todos saíram e ele ficou sozinho, aconteceu uma coisa: alguém pulou pela janela para dentro da sala!", "Era um menino, todo despenteado, com um olho roxo e a roupa rasgada."]),
  P("c5corin", ["Os dois meninos se olharam, de boca aberta: eles eram <b>iguaizinhos</b>! O mesmo rosto, o mesmo cabelo, a mesma altura.", "Era o <b>príncipe Corin</b>, o verdadeiro!", dica("toque no Corin")], {extra: falaZona("corin", {x: 6, y: 4, w: 86})}),
  P("c5telhados", ["— Você precisa sair antes que eles voltem — disse Corin. — Pelo telhado!", "E Shasta pulou a janela e saiu correndo de telhado em telhado, por cima da cidade de Tashbaan.", dica("toque nos telhados para pular")]),
  P("c5fuga", fim(["Ele correu, pulou, escorregou, desceu por um muro... até sair da cidade, pelo portão do lado do deserto.", "Agora era hora de ir para os <b>túmulos dos reis antigos</b>, onde tinha combinado de encontrar Aravis, Bri e Huin."], "cavalo6")),
]};
N.capitulo(C5, "cavalo");
})();
