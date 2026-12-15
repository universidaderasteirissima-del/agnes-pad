"use strict";
/* ============ O Cavalo e seu Menino · Capítulo 8 — No palácio do Tisroc ============
   Pinturas repintadas: Ludwig Deutsch (o jogo de xadrez, os sábios, o guarda), Benjamin-Constant (a sala do trono),
   Falero (Aravis), Aivazovsky (o rio à noite), os túmulos. Brincadeira: escutar atrás do sofá. */
(function(){
const N = window.Narnia, Z = window.NarniaPincel; if (!N || !Z || !Z.fundo) return;
const {tom, ACOES} = N;
const {CENAS, P, dica, aquarela, fundo, capa, fim, falaZona} = Z;

/* escutar: cada toque revela uma frase do plano secreto, cochichada */
const PLANO = ["— Pai, os narnianos fugiram no navio! A rainha Susana escapou!", "— Me dê duzentos cavaleiros. Eu atravesso o deserto...", "— ...tomo o castelo de Anvard, na Arquelândia...", "— ...e depois entro em Nárnia e trago a rainha!", "— Vá, meu filho. Mas se falhar, eu não sei de nada.", "— Ó Tisroc, que sua sabedoria viva para sempre!"];
ACOES.escuta = el => {
  const n = (+el.dataset.n || 0) % PLANO.length; el.dataset.n = n + 1;
  const b = el.querySelector(".fala-bri"); b.textContent = PLANO[n]; b.classList.remove("vem"); void b.offsetWidth; b.classList.add("vem");
  tom(140 + n*12, .5, "sine", .04); tom(210 + n*10, .4, "sine", .02, .1);          /* cochicho grave */
};

Object.assign(CENAS, {
  c8capa: {semente: 801, fundo: fundo("trono.jpg", [.1, 0, .9, .9])},
  c8tres: {semente: 802, fundo: fundo("xadrez.jpg", [0, 0, 1, 1])},
  c8rabadash: {semente: 803, fundo: fundo("trono.jpg", [0, .25, .7, 1])},
  c8tisroc: {semente: 804, fundo: fundo("sabios.jpg", [0, 0, 1, 1])},
  c8escuta: {semente: 805, fundo: fundo("xadrez.jpg", [.2, .1, 1, 1])},
  c8aravis: {semente: 806, fundo: fundo("aravis.jpg", [.1, 0, 1, .7], {limiarTraco: 36, tracos: 24000})},
  c8saida: {semente: 807, fundo: fundo("guarda.jpg", [0, .1, 1, 1]),
    passos: () => [() => aquarela("#14204a", 100, () => brush.rect(0, 0, 900, 900), .2, .3, .28)]},
  c8rio: {semente: 808, fundo: fundo("tashbaan-porto.jpg", [0, 0, .6, 1]),
    passos: () => [() => aquarela("#14204a", 120, () => brush.rect(0, 0, 900, 900), .2, .3, .3)]},
  c8corre: {semente: 809, fundo: fundo("tumulos.jpg", [0, 0, .7, .86], {opFundo: .88}),
    passos: () => [() => aquarela("#2a2a5a", 100, () => brush.rect(0, 0, 900, 900), .2, .3, .3)]},
  c8fim: {semente: 810, fundo: fundo("tumulos-perto.jpg", [.2, 0, .9, .9]),
    passos: () => [() => aquarela("#2a2a5a", 110, () => brush.rect(0, 0, 900, 900), .2, .3, .3)]},
});

const C8 = {id: "cavalo8", curto: "O plano de Rabadash", mini: N.peca(`<span class="bicho">🤫</span>`, {x: 0, y: 0, w: 100, e: "fade", c: "emoji"}),
  paginas: [
  P("c8capa", capa(8, "O plano de Rabadash", ["Aravis e Lasaraleen estavam escondidas atrás de um sofá, no palácio do Tisroc. Quem estava chegando?"]), {layout: "capa"}),
  P("c8tres", ["Entraram três homens: o <b>Tisroc</b>, rei da Calormânia, velho e gordo; o príncipe <b>Rabadash</b>, seu filho; e o grão-vizir <b>Ahoshta</b>, aquele com quem Aravis ia ser obrigada a casar!", "O grão-vizir entrou engatinhando, de tanto que se curvava diante do rei."]),
  P("c8rabadash", ["Rabadash estava furioso: — Pai, os narnianos fugiram! Foram embora no navio, de noite, e a rainha Susana foi junto!", "Ele batia o pé, gritava e andava de um lado para o outro."]),
  P("c8tisroc", ["O Tisroc ouvia tudo bem calmo, mexendo na barba. O grão-vizir concordava com tudo o que o rei dizia, sempre com uma frase bonita e cheia de elogios."]),
  P("c8escuta", ["E então Rabadash contou o seu plano secreto. Atrás do sofá, Aravis prendeu a respiração para escutar...", dica("toque para escutar a conversa")], {extra: falaZona("escuta", {x: 4, y: 8, w: 92, s: "height:70%"})}),
  P("c8aravis", ["Aravis ficou gelada. Rabadash ia atacar a <b>Arquelândia</b> de surpresa, e depois <b>Nárnia</b>!", "— Alguém precisa avisar o rei da Arquelândia — pensou ela. — E rápido!"]),
  P("c8saida", ["Quando os três finalmente saíram, as meninas escaparam do esconderijo. Lasaraleen tremia tanto que quase não conseguia andar.", "Mas levou Aravis pelos jardins escuros até o portãozinho do rio."]),
  P("c8rio", ["— Tchau, querida! Boa sorte! — disse Lasaraleen, abraçando a amiga.", "E Aravis saiu pelo portão, atravessou a água rasa do rio e ficou do lado de fora da cidade, debaixo das estrelas."]),
  P("c8corre", ["Ela correu na escuridão em direção aos túmulos dos reis antigos.", "Bri e Huin já tinham sido levados para lá por um criado de Lasaraleen. E o Shasta... será que ainda estava esperando?"]),
  P("c8fim", fim(["Lá na frente, entre os túmulos escuros, Aravis viu uma sombra se mexer...", "Será que era o Shasta? E será que eles iam conseguir avisar a Arquelândia a tempo?"], "cavalo9", "Continua no capítulo 9... (em breve)")),
]};
N.capitulo(C8, "cavalo");
})();
