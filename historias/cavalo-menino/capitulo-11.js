"use strict";
/* ============ O Cavalo e seu Menino · Capítulo 11 — O companheiro de viagem indesejado ============
   Pinturas repintadas: Paolo Uccello (a caçada na floresta), Leighton (a corte), Caspar David Friedrich (a névoa
   nas montanhas), Rosa Bonheur (o retrato do leão), Landseer (o leão andando).
   Brincadeiras: a trompa de caça, o bafo quente na névoa, a Voz que conta a verdade e o "Eu mesmo". */
(function(){
const N = window.Narnia, Z = window.NarniaPincel; if (!N || !Z || !Z.falaSeq) return;
const {tom, ACOES} = N;
const {CENAS, P, dica, aquarela, fundo, capa, fim, falaZona, falaSeq, brilho} = Z;

const trompa = () => { tom(294, .5, "sawtooth", .035); tom(392, .7, "sawtooth", .035, .45); tom(294, .9, "triangle", .03, .45) };
const folhinha = (x, y) => () => aquarela(["#c0391b", "#e08a2a", "#d9a92a"][Math.floor(Math.random()*3)], 140, () => brush.circle(x, y, 14, .5), .4, .3, .4);
const respira = () => { tom(70, 1.4, "sine", .05); tom(105, 1.2, "sine", .025, .2) };
const bafo = (x, y) => () => { aquarela("#ffd9a0", 70, () => brush.circle(x, y, 90, .6), .6, .5, 0); aquarela("#fff0d0", 60, () => brush.circle(x, y, 45, .6), .6, .5, 0) };

ACOES.voz = falaSeq(["— Eu esperei muito tempo por você.", "— Fui eu o leão que juntou você e a Aravis.", "— Fui eu o gato que ficou com você nos túmulos.", "— Fui eu o leão que espantou os chacais enquanto você dormia.", "— E fui eu quem empurrou o barquinho, quando você era bebê, até a praia."],
  n => { tom(98, 1, "sine", .05); tom(147, .9, "sine", .025, .1) });
ACOES.euMesmo = falaSeq(["— Quem é você?", "— EU MESMO.  (grave e forte, a terra tremeu)", "— Eu mesmo.  (claro e alegre)", "— eu mesmo...  (um sussurro, como as folhas)"],
  n => { if (n === 1){ tom(55, 1.6, "sawtooth", .07); tom(82, 1.4, "sine", .06) } else if (n === 2){ tom(392, .8, "sine", .05); tom(523, .9, "sine", .04, .1) } else if (n === 3){ tom(1568, .7, "sine", .012); tom(1760, .7, "sine", .01, .15) } else tom(330, .25, "triangle", .04) });

Object.assign(CENAS, {
  c11capa: {semente: 1101, fundo: fundo("nevoa.jpg", [0, 0, .8, 1])},
  c11caca: {semente: 1102, fundo: fundo("caca.jpg", [.25, 0, .65, 1], {tracos: 26000}),
    toque(x, y){ trompa(); return {fn: folhinha(x, y)} }},
  c11rei: {semente: 1103, fundo: fundo("corte.jpg", [0, 0, 1, 1])},
  c11nevoa: {semente: 1104, fundo: fundo("nevoa.jpg", [.3, 0, 1, .8], {opFundo: .9})},
  c11soldados: {semente: 1105, fundo: fundo("nevoa.jpg", [.1, .2, .7, 1], {opFundo: .9}),
    passos: () => [() => aquarela("#3a4058", 130, () => brush.rect(0, 0, 900, 900), .2, .3, .4)]},
  c11alguem: {semente: 1106, fundo: fundo("nevoa.jpg", [.5, .1, 1, .9], {opFundo: .9}),
    passos: () => [() => aquarela("#2a3048", 160, () => brush.rect(0, 0, 900, 900), .2, .3, .45)],
    toque(x, y){ respira(); return {fn: bafo(x, y)} }},
  c11voz: {semente: 1107, fundo: fundo("nevoa.jpg", [0, .3, .5, 1], {opFundo: .9}),
    passos: () => [() => aquarela("#2a3048", 150, () => brush.rect(0, 0, 900, 900), .2, .3, .4)]},
  c11eu: {semente: 1108, fundo: fundo("nevoa.jpg", [.2, 0, .9, .7], {opFundo: .9}),
    passos: () => [() => aquarela("#f6d58a", 110, () => brush.rect(0, 0, 900, 900), .2, .3, .3)]},
  c11aslam: {semente: 1109, fundo: fundo("aslam.jpg", [0, .05, 1, .85], {limiarTraco: 36, tracos: 28000}),
    passos: () => [() => aquarela("#f2c44a", 60, () => brush.rect(0, 0, 900, 900), .3, .3, .1)],
    toque(x, y){ tom(523, .8, "sine", .04); tom(784, 1, "sine", .03, .15); return {fn: brilho(x, y)} }},
  c11fim: {semente: 1110, fundo: fundo("leao-anda.jpg", [0, 0, .68, 1], {limiarTraco: 40})},
});

const C11 = {id: "cavalo11", curto: "O companheiro na névoa", mini: N.peca(`<span class="bicho">🌫️</span>`, {x: 0, y: 0, w: 100, e: "fade", c: "emoji"}),
  paginas: [
  P("c11capa", capa(11, "O companheiro de viagem indesejado", ["Shasta corria sozinho pelos campos da Arquelândia, para avisar o rei. Estava cansado, com fome... e com muito medo."]), {layout: "capa"}),
  P("c11caca", ["Logo ouviu uma trompa de caça: <i>tu-tuuuu!</i> E apareceu uma porção de cavaleiros, com roupas coloridas e cachorros correndo.", "Era o rei da Arquelândia, caçando na floresta!", dica("toque para soprar a trompa")]),
  P("c11rei", ["O <b>rei Luna</b> era gordo, alegre, de bochechas vermelhas. Quando viu o Shasta, arregalou os olhos: — Corin? Meu filho, o que você está fazendo aqui?", "— Eu não sou o Corin! — disse Shasta, ofegante. — Majestade, o príncipe Rabadash está vindo atacar o seu castelo!"]),
  P("c11nevoa", ["O rei acreditou na hora. Deram um cavalo ao Shasta e todos partiram a galope para o castelo de <b>Anvard</b>.", "Mas Shasta nunca tinha montado um cavalo comum, que não fala. E uma névoa branca começou a descer das montanhas..."]),
  P("c11soldados", ["Na névoa, Shasta ficou para trás e se perdeu do grupo.", "Escondido, ouviu cavaleiros passando bem pertinho, conversando baixo em calormano: eram os soldados de Rabadash!"]),
  P("c11alguem", ["Agora era noite, e a névoa estava tão grossa que Shasta não via nem a própria mão.", "Então ele percebeu: tinha <b>alguém</b> andando ao lado dele, no escuro. Alguém muito grande, que respirava fundo e devagar. Ele sentia o bafo quente na mão.", dica("toque na névoa")]),
  P("c11voz", ["— Quem... quem está aí? — perguntou Shasta, tremendo.", "— Alguém que esperou muito tempo para você falar — disse uma voz grave e bonita. — Conte para mim as suas tristezas.", "E Shasta contou tudo. Aí a Voz respondeu...", dica("toque para ouvir a Voz")], {extra: falaZona("voz", {x: 6, y: 6, w: 86, s: "height:60%"})}),
  P("c11eu", ["— Mas quem é <i>você</i>? — perguntou Shasta.", dica("toque para ouvir a resposta")], {extra: falaZona("euMesmo", {x: 6, y: 6, w: 86, s: "height:60%"})}),
  P("c11aslam", ["A névoa foi ficando dourada, cada vez mais clara... e Shasta viu: andando ao lado dele estava um <b>Leão</b>, enorme, brilhante, maravilhoso.", "Shasta desceu do cavalo e se ajoelhou, sem conseguir dizer nada. Era <b>Aslam</b>.", dica("toque no Aslam")]),
  P("c11fim", fim(["O Leão encostou o focinho na testa do Shasta... e sumiu, num brilho de luz.", "A névoa foi embora. O sol estava nascendo. E Shasta viu que, sem perceber, tinha atravessado as montanhas no escuro.", "Ele estava em <b>Nárnia</b>!"], "cavalo12")),
]};
N.capitulo(C11, "cavalo");
})();
