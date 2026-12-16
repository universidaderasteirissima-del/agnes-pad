"use strict";
/* ============ Livro pop-up 3D — motor do livro 4 (Príncipe Caspian) ============
   Identidade "desenho antigo a nanquim" (skill desenho-animado-nanquim): tudo desenhado com código em SVG,
   contorno preto grosso que "ferve" (filtro de ruído trocado ~9x por segundo), cor chapada, paleta travada e
   papel granulado. Um livro aberto fica deitado na tela; a rolagem faz as peças se dobrarem para cima
   (como num livro pop-up de verdade), os textos saltam em cartõezinhos de papel e as páginas viram entre as cenas.
   As peças marcadas com "move" podem ser arrastadas com o dedo. */
(function(){
const N = window.Narnia; if (!N) return;

/* paleta travada: 8 cores + 2 destaques */
const P = {tinta: "#1b1612", papel: "#f3e6c8", pele: "#f2c7a0", marrom: "#7a4a2a", tijolo: "#c8553d", verde: "#3f6e4a", mar: "#2f5d7c", pedra: "#a8a393",
           amarelo: "#F4C543", magia: "#6ad1c9"};
const EM_PE = -58, INCL = 58;                 /* o livro deita 58°; uma peça "em pé" gira -58° e encara a gente */
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mola = t => { const c = 1.9; t = cl(t); return 1 + (c + 1)*Math.pow(t - 1, 3) + c*Math.pow(t - 1, 2) };   /* passa um pouquinho e volta */
const suave = t => t*t*(3 - 2*t);

/* ---------- estilo ---------- */
const css = `
#popup{position:fixed; inset:0; z-index:10000; display:none; background:var(--fundo,#1b1612); overflow:hidden; font-family:"Patrick Hand", "Comic Sans MS", cursive; color:${P.tinta};
  -webkit-user-select:none; user-select:none; -webkit-tap-highlight-color:transparent; transition:background-color .5s}
#popup.on{display:block}
#popup .pp-rolo{position:absolute; inset:0; overflow-y:auto; overflow-x:hidden; -webkit-overflow-scrolling:touch; scrollbar-width:none; z-index:1}
#popup .pp-rolo::-webkit-scrollbar{display:none}
#popup .pp-palco{position:absolute; inset:0; z-index:2; pointer-events:none; overflow:hidden}
#popup .pp-livro{position:absolute; left:50%; transform-style:preserve-3d}
#popup .pp-livro *{transform-style:preserve-3d}
#popup .pp-capa-livro{position:absolute; inset:-2.2% -1.6%; background:var(--capa,${P.verde}); border:calc(var(--u)*.5) solid ${P.tinta}; border-radius:calc(var(--u)*1.2); transform:translateZ(-4px);
  box-shadow:0 calc(var(--u)*1.2) 0 ${P.tinta}}
#popup .pp-pag{position:absolute; top:0; bottom:0; width:50%; background:${P.papel}; border:calc(var(--u)*.35) solid ${P.tinta}}
#popup .pp-pag.e{left:0; border-radius:calc(var(--u)*1) 0 0 calc(var(--u)*1); background:linear-gradient(90deg, ${P.papel} 86%, #e2d2b0)}
#popup .pp-pag.d{right:0; border-radius:0 calc(var(--u)*1) calc(var(--u)*1) 0; background:linear-gradient(270deg, ${P.papel} 86%, #e2d2b0)}
#popup .pp-pag::after{content:""; position:absolute; inset:0; background-image:var(--grao); opacity:.35; mix-blend-mode:multiply}
#popup .pp-vira{position:absolute; top:0; bottom:0; left:50%; width:50%; transform-origin:0 50%; display:none}
#popup .pp-vira i{position:absolute; inset:0; background:${P.papel}; border:calc(var(--u)*.35) solid ${P.tinta}; border-radius:0 calc(var(--u)) calc(var(--u)) 0; backface-visibility:hidden}
#popup .pp-vira i + i{transform:rotateY(180deg); background:#eadbbb}
#popup .pp-cena{position:absolute; inset:0; display:none}
#popup .pp-pe{position:absolute; width:0; height:0}
#popup .pp-peca{position:absolute; bottom:0; transform-origin:50% 100%; will-change:transform}
#popup .pp-peca svg{display:block; width:100%; height:auto; overflow:visible}
#popup .pp-peca.move{pointer-events:auto; touch-action:none; cursor:grab}
#popup .pp-peca.move.pega{cursor:grabbing}
#popup .pp-peca.toca{pointer-events:auto; touch-action:none; cursor:pointer}
#popup .pp-fala{position:absolute; z-index:6; pointer-events:none; max-width:min(70vw, 520px); background:${P.papel}; border:4px solid ${P.tinta}; border-radius:22px; padding:10px 18px;
  font-family:"Patrick Hand", cursive; font-size:clamp(20px, 2.6vw, 30px); line-height:1.15; color:${P.tinta}; box-shadow:5px 5px 0 ${P.tinta}; transform:translate(-50%,-100%);
  animation:ppFala 3.2s ease-out forwards}
#popup .pp-fala::after{content:""; position:absolute; left:50%; bottom:-16px; width:22px; height:22px; background:${P.papel}; border-right:4px solid ${P.tinta}; border-bottom:4px solid ${P.tinta}; transform:translateX(-50%) rotate(45deg)}
@keyframes ppFala{0%{transform:translate(-50%,-80%) scale(.3); opacity:0} 10%{transform:translate(-50%,-105%) scale(1.06); opacity:1} 16%{transform:translate(-50%,-100%) scale(1)} 85%{opacity:1} 100%{transform:translate(-50%,-112%); opacity:0}}
#popup .pp-sombra{position:absolute; left:0; top:0; transform-origin:50% 100%; background:${P.tinta}; border-radius:50% 50% 40% 40%; pointer-events:none}
#popup .pp-txt{background:${P.papel}; border:calc(var(--u)*.4) solid ${P.tinta}; border-radius:calc(var(--u)*1.6) calc(var(--u)*.4) calc(var(--u)*1.4) calc(var(--u)*.5);
  padding:calc(var(--u)*1.3) calc(var(--u)*1.8); font-size:calc(var(--u)*2.45); line-height:1.25; box-shadow:calc(var(--u)*.7) calc(var(--u)*.7) 0 ${P.tinta}; text-align:left}
#popup .pp-txt p{margin:0 0 .35em} #popup .pp-txt p:last-child{margin:0}
#popup .pp-txt b{font-weight:400; background:${P.amarelo}; padding:0 .15em; border-radius:.2em}
#popup .pp-txt .dica{display:block; margin-top:.4em; font-size:.8em; color:${P.mar}}
#popup .pp-txt button{pointer-events:auto; font:inherit; font-family:"Lilita One", sans-serif; font-size:1.05em; background:${P.amarelo}; color:${P.tinta}; border:calc(var(--u)*.35) solid ${P.tinta};
  border-radius:calc(var(--u)*1.4); padding:.25em .9em; margin:.35em .4em 0 0; box-shadow:calc(var(--u)*.4) calc(var(--u)*.4) 0 ${P.tinta}; cursor:pointer}
#popup .pp-titulo{font-family:"Lilita One", sans-serif; text-align:center; color:${P.amarelo}; -webkit-text-stroke:calc(var(--u)*.45) ${P.tinta}; paint-order:stroke fill;
  text-shadow:calc(var(--u)*.6) calc(var(--u)*.6) 0 ${P.tinta}; line-height:.95}
#popup .pp-som{font-family:"Bangers", "Lilita One", sans-serif; color:${P.amarelo}; -webkit-text-stroke:calc(var(--u)*.5) ${P.tinta}; paint-order:stroke fill; letter-spacing:.04em;
  text-shadow:calc(var(--u)*.5) calc(var(--u)*.5) 0 ${P.tinta}; text-align:center; white-space:nowrap}
#popup .pp-grao{position:absolute; inset:0; z-index:3; pointer-events:none; background-image:var(--grao); opacity:.22; mix-blend-mode:multiply}
#popup .pp-x{position:absolute; z-index:5; top:14px; right:14px; width:52px; height:52px; border-radius:50%; background:${P.papel}; border:4px solid ${P.tinta}; font:700 26px/1 sans-serif;
  color:${P.tinta}; box-shadow:4px 4px 0 ${P.tinta}; cursor:pointer}
#popup .pp-barra{position:absolute; z-index:5; left:50%; bottom:14px; transform:translateX(-50%); display:flex; gap:7px; pointer-events:none}
#popup .pp-barra i{width:11px; height:11px; border-radius:50%; background:${P.papel}; border:2.5px solid ${P.tinta}; opacity:.6; transition:all .3s}
#popup .pp-barra i.on{background:${P.amarelo}; opacity:1; transform:scale(1.35)}
#popup .pp-onoma{position:absolute; z-index:6; pointer-events:none; font-family:"Bangers", "Lilita One", sans-serif; font-size:56px; color:${P.amarelo}; -webkit-text-stroke:6px ${P.tinta};
  paint-order:stroke fill; text-shadow:4px 4px 0 ${P.tinta}; transform:translate(-50%,-50%); animation:ppOno 1s ease-out forwards}
@keyframes ppOno{0%{transform:translate(-50%,-50%) scale(.2) rotate(-12deg); opacity:0} 25%{transform:translate(-50%,-70%) scale(1.25) rotate(6deg); opacity:1} 70%{opacity:1} 100%{transform:translate(-50%,-140%) scale(1) rotate(-3deg); opacity:0}}
#popup .f0 .ink{filter:url(#ppb0)} #popup .f1 .ink{filter:url(#ppb1)} #popup .f2 .ink{filter:url(#ppb2)}
#popup.leve .ink{filter:none!important}
`;
const grao = `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .1  0 0 0 0 .08  0 0 0 0 .06  0 0 0 1.1 -.35"/></filter><rect width="100%" height="100%" filter="url(#g)"/></svg>')}")`;
const filtros = `<svg width="0" height="0" style="position:absolute"><defs>${[3, 11, 23].map((s, i) =>
  `<filter id="ppb${i}" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="${s}"/><feDisplacementMap in="SourceGraphic" scale="3.2" xChannelSelector="R" yChannelSelector="G"/></filter>`).join("")}</defs></svg>`;

/* ---------- som feito com código ---------- */
let ruido = null;
function audio(){ try { if (typeof AC === "undefined") return null; AC.resume().catch(() => {}); return AC } catch(e){ return null } }
function sopro(dur = .25, freq = 1800, vol = .05, q = .8){            /* papel dobrando / página virando */
  const ac = audio(); if (!ac) return;
  try {
    if (!ruido){ ruido = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = ruido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random()*2 - 1 }
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime;
    s.buffer = ruido; f.type = "bandpass"; f.frequency.setValueAtTime(freq, t); f.frequency.exponentialRampToValueAtTime(freq*.45, t + dur); f.Q.value = q;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .03); g.gain.exponentialRampToValueAtTime(.0005, t + dur);
    s.connect(f); f.connect(g); g.connect(typeof master !== "undefined" ? master : ac.destination); s.start(t, Math.random()*.5); s.stop(t + dur + .05);
  } catch(e){}
}
const tom = N.tom;
const tambor = () => { tom(70, .25, "sine", .09); sopro(.08, 300, .03, 1.5) };

/* ---------- estado ---------- */
let R, rolo, alto, palco, livro, vira, barra, cap, cenas = [], limites = [], alvo = 0, atual = 0, rodando = false, U = 10, BW = 0, BD = 0, ultimaCena = -1, viraTocou = -1, arrasto = null, t0 = 0;
const fontes = () => { if (document.getElementById("pp-fontes")) return; const l = document.createElement("link"); l.id = "pp-fontes"; l.rel = "stylesheet";
  l.href = "https://fonts.googleapis.com/css2?family=Bangers&family=Lilita+One&family=Patrick+Hand&display=swap"; document.head.appendChild(l) };

function cria(){
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  R = document.createElement("div"); R.id = "popup"; R.style.setProperty("--grao", grao);
  R.innerHTML = `${filtros}<div class="pp-rolo"><div class="pp-alto"></div></div>
    <div class="pp-palco f0"><div class="pp-livro"><div class="pp-capa-livro"></div><div class="pp-pag e"></div><div class="pp-pag d"></div>
      <div class="pp-vira"><i></i><i></i></div></div></div>
    <div class="pp-grao"></div><button class="pp-x" aria-label="fechar">✕</button><div class="pp-barra"></div>`;
  document.body.appendChild(R);
  rolo = R.querySelector(".pp-rolo"); alto = R.querySelector(".pp-alto"); palco = R.querySelector(".pp-palco"); livro = R.querySelector(".pp-livro");
  vira = R.querySelector(".pp-vira"); barra = R.querySelector(".pp-barra");
  rolo.addEventListener("scroll", () => { alvo = rolo.scrollTop/innerHeight; acorda() }, {passive: true});
  /* a roda do mouse em cima de uma peça arrastável também rola o livro */
  R.addEventListener("wheel", e => { if (!rolo.contains(e.target)){ rolo.scrollTop += e.deltaY; e.preventDefault() } }, {passive: false});
  R.querySelector(".pp-x").onclick = fecha;
  /* botões do fim do capítulo */
  R.addEventListener("click", e => {
    const f = e.target.closest("[data-fim]"), px = e.target.closest("[data-prox]");
    if (!f && !px) return;
    try { localStorage.setItem("agnespad:lido:" + cap.id, "1"); localStorage.setItem("agnespad:historia:" + cap.id, "0") } catch(_){}
    if (px && window.abreHistoria) window.abreHistoria(px.dataset.prox); else fecha();
  });
  addEventListener("resize", () => { if (R.classList.contains("on")) medida() });
  R.addEventListener("pointermove", movendo); R.addEventListener("pointerup", soltou); R.addEventListener("pointercancel", soltou);
}

function medida(){
  const W = innerWidth, H = innerHeight, retrato = H > W;
  BW = Math.min(W*(retrato ? .98 : .9), H*1.08); BD = BW*.6; U = BW/100;
  R.style.setProperty("--u", U + "px");
  palco.style.perspective = (BW*1.55) + "px"; palco.style.perspectiveOrigin = `50% ${retrato ? 42 : 30}%`;
  Object.assign(livro.style, {width: BW + "px", height: BD + "px", marginLeft: (-BW/2) + "px", top: (H*(retrato ? .62 : .66) - BD/2) + "px"});
  limites = []; let acc = 0; cenas.forEach(c => { limites.push(acc); acc += c.dur });
  alto.style.height = ((acc + .2)*H + H) + "px";
  for (const c of cenas) for (const p of c.pecas) dimensiona(p);
}

/* ---------- montagem ---------- */
let semente = 1;
function montaPeca(c, d){
  const p = d, PAD = {x: 0, z: 50, w: 20, in: .1, out: .9, d: .14, ang: 1, lift: 0, ox: 0, oz: 0, s: semente++};   /* a própria definição vira a peça (listas da cena continuam valendo) */
  for (const k in PAD) if (p[k] === undefined) p[k] = PAD[k];
  const pe = document.createElement("div"); pe.className = "pp-pe";
  const el = document.createElement("div"); el.className = "pp-peca" + (p.move ? " move" : p.toque ? " toca" : "") + (p.classe ? " " + p.classe : "");
  if (p.svg) el.innerHTML = p.svg;
  else if (p.txt) el.innerHTML = `<div class="pp-txt">${p.txt}</div>`;
  else if (p.titulo) el.innerHTML = `<div class="pp-titulo">${p.titulo}</div>`;
  else if (p.som) el.innerHTML = `<div class="pp-som">${p.som}</div>`;
  if (p.txt && p.txt.includes("<button")) el.style.pointerEvents = "auto";
  if (p.sombra === undefined) p.sombra = !!p.svg && !p.deitado;
  if (p.sombra){ p.sb = document.createElement("div"); p.sb.className = "pp-sombra"; pe.appendChild(p.sb) }
  pe.appendChild(el); c.el.appendChild(pe);
  p.pe = pe; p.el = el; p.cena = c;
  if (p.move || p.toque) el.addEventListener("pointerdown", e => pegou(e, p));
  return p;
}
function dimensiona(p){
  p.el.style.width = (p.w*U) + "px"; p.el.style.left = (-p.w*U/2) + "px";
  p.pe.style.left = (50 + p.x) + "%"; p.pe.style.top = p.z + "%";
  if (p.som || p.titulo) p.el.firstChild.style.fontSize = ((p.fs || 6)*U) + "px";
  p.alt = p.el.offsetHeight || p.w*U;
  if (p.sb){ Object.assign(p.sb.style, {width: (p.w*U*.8) + "px", marginLeft: (-p.w*U*.4) + "px", height: (p.w*U*.3) + "px", marginTop: (-p.w*U*.3) + "px"}) }
}

/* ---------- quadro a quadro ---------- */
function acorda(){ if (!rodando){ rodando = true; requestAnimationFrame(quadro) } }
let ultimoBoil = 0, boilN = 0, lentos = 0, ultimoT = 0;
function quadro(now){
  if (!R.classList.contains("on")){ rodando = false; return }
  const dt = ultimoT ? now - ultimoT : 16; ultimoT = now;
  if (dt > 45 && !arrasto) lentos++; else lentos = Math.max(0, lentos - 1);
  if (lentos > 40) R.classList.add("leve");                 /* aparelho sofrendo: desliga a fervura do nanquim */
  atual += (alvo - atual)*.14; if (Math.abs(alvo - atual) < .0005) atual = alvo;
  desenha(atual, now/1000);
  if (now - ultimoBoil > 110){ ultimoBoil = now; boilN = (boilN + 1) % 3; palco.className = "pp-palco f" + boilN }
  requestAnimationFrame(quadro);
}
function cenaDe(g){ let k = 0; for (let i = 0; i < limites.length; i++) if (g >= limites[i]) k = i; return k }
const mistura = (a, b, t) => { const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)); const A = h(a), B = h(b);
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v)*t).toString(16).padStart(2, "0")).join("") };

function desenha(g, t){
  const k = cenaDe(g), c = cenas[k], s = (g - limites[k])/c.dur;
  /* fundo chapado, com a cor da próxima cena chegando na virada */
  const prox = cenas[k + 1], fim = cl((s - .9)/.1);
  R.style.setProperty("--fundo", prox && fim > 0 ? mistura(c.fundo, prox.fundo, suave(fim)) : c.fundo);
  /* câmera: o livro respira devagar */
  const cam = c.cam || {}, z = cam.zoom || 1;
  livro.style.transform = `translateY(${(cam.y || 0)*U}px) rotateX(${INCL + (cam.incl || 0) + Math.sin(t*.4)*.6}deg) rotateZ(${Math.sin(t*.3)*.5 + (cam.giro || 0)}deg) scale(${z})`;
  /* página virando entre as cenas */
  const vt = s > .9 && prox ? (s - .9)/.2 : (s < .1 && k > 0 ? .5 + s/.2 : -1);
  if (vt >= 0){ vira.style.display = "block"; vira.style.transform = `rotateY(${-180*suave(cl(vt))}deg) translateZ(1px)`;
    const fronteira = s > .9 ? k + 1 : k; if (viraTocou !== fronteira && vt > .2 && vt < .8){ viraTocou = fronteira; sopro(.45, 2400, .06, .6) } }
  else vira.style.display = "none";
  /* cenas vizinhas ligadas, o resto desligado */
  cenas.forEach((cc, i) => { const liga = Math.abs(i - k) <= 1; if (cc.ligada !== liga){ cc.ligada = liga; cc.el.style.display = liga ? "block" : "none" } });
  for (let i = Math.max(0, k - 1); i <= Math.min(cenas.length - 1, k + 1); i++){
    const cc = cenas[i]; let sl = (g - limites[i])/cc.dur; if (i === cenas.length - 1) sl = Math.min(sl, .86);
    for (const p of cc.pecas) pose(p, sl, t);
  }
  if (k !== ultimaCena){ ultimaCena = k; [...barra.children].forEach((b, i) => b.classList.toggle("on", i === k)); guarda(k); if (c.entra) c.entra() }
}
function pose(p, s, t){
  const ent = cl((s - p.in)/p.d), sai = cl((p.out - s)/p.d);
  let up = Math.min(ent, sai);
  if (p.some) up = 0;
  if (up <= .001){ if (p.vis !== false){ p.vis = false; p.pe.style.visibility = "hidden" } p.estava = 0; return }
  if (p.vis !== true){ p.vis = true; p.pe.style.visibility = "visible" }
  if (!p.deitado && p.estava < .5 && up >= .5 && !arrasto) sopro(.16, 2600 + Math.random()*900, .03, 1.2);
  p.estava = up;
  /* saída voando (a estação sumindo, por exemplo) */
  let voo = "";
  if (p.sai === "voa" && sai < 1 && ent >= 1){ const v = 1 - sai; up = 1; voo = `translate(${(p.vx || 0)*v*U}px, ${-v*70*U}px) rotate(${v*(p.vr || 140)}deg) scale(${1 - v*.6})`; }
  let ang = p.deitado ? 0 : EM_PE*p.ang*mola(up);
  const pega = arrasto && arrasto.p === p;
  /* movimento parado, cada peça com o seu jeito */
  let idle = "";
  const f = t + p.s*1.7;
  if (p.idle === "balanca") idle = `rotate(${Math.sin(f*1.4)*3}deg)`;
  else if (p.idle === "flutua") idle = `translateY(${Math.sin(f*1.5)*1.2*U}px)`;
  else if (p.idle === "onda") idle = `translateX(${Math.sin(f*1.1)*2*U}px)`;
  else if (p.idle === "treme") idle = `translate(${Math.sin(f*31)*.5*U}px, ${Math.cos(f*27)*.4*U}px) rotate(${Math.sin(f*23)*2}deg)`;
  else if (p.idle === "voa") idle = `translate(${Math.sin(f*.5)*8*U}px, ${Math.sin(f*1.3)*2*U}px) rotate(${Math.sin(f*1.3)*6}deg)`;
  else if (p.idle === "pulsa") idle = `scale(${1 + Math.sin(f*2.2)*.06})`;
  else if (p.idle === "gira") idle = `rotate(${f*40 % 360}deg)`;
  if (p.idle === "pisca") p.el.style.opacity = .55 + .45*Math.abs(Math.sin(f*1.7));
  const ergue = pega ? `translateY(${-2*U}px) rotate(${Math.sin(t*14)*3}deg) scale(1.06)` : "";
  const esc = p.deitado ? `scale(${mola(up)})` : (p.som || p.titulo ? `scale(${.4 + .6*mola(up)})` : "");
  p.pe.style.transform = `translate3d(${p.ox*BW/100}px, ${p.oz*BD/100}px, ${p.deitado ? 1 : 0}px)`;
  p.el.style.transform = `rotateX(${ang}deg) translateY(${-p.lift*U}px) ${voo} ${idle} ${ergue} ${esc}`;
  if (p.deitado) p.el.style.opacity = up;
  if (p.sb){ const a = Math.abs(ang)/58; p.sb.style.opacity = (.18*a).toFixed(3); p.sb.style.transform = `skewX(${-38}deg) scaleY(${.6 + a*1.6})` }
}

/* ---------- arrastar ---------- */
function pegou(e, p){
  if (p.estava < .9) return;
  e.preventDefault(); e.stopPropagation();
  try { p.el.setPointerCapture(e.pointerId) } catch(_){}
  /* mede como o chão do livro aparece na tela (com perspectiva) perto da peça: 10 unidades em x e em z */
  const pos = (ox, oz) => { p.pe.style.transform = `translate3d(${ox*BW/100}px, ${oz*BD/100}px, 0)`; const r = p.pe.getBoundingClientRect(); return [r.left, r.top] };
  const a0 = pos(p.ox, p.oz), ax = pos(p.ox + 10, p.oz), az = pos(p.ox, p.oz + 10); pos(p.ox, p.oz);
  const m = [(ax[0] - a0[0])/10, (az[0] - a0[0])/10, (ax[1] - a0[1])/10, (az[1] - a0[1])/10], det = m[0]*m[3] - m[1]*m[2];
  arrasto = {p, id: e.pointerId, x: e.clientX, y: e.clientY, ox: p.ox, oz: p.oz, m, det: Math.abs(det) > 1e-6 ? det : 1};
  if (!p.move) return;
  p.el.classList.add("pega"); tom(520, .08, "triangle", .05); sopro(.1, 3000, .025);
  if (p.pega) p.pega(p);
}
function movendo(e){
  if (!arrasto || e.pointerId !== arrasto.id || !arrasto.p.move) return;
  const p = arrasto.p, {m, det} = arrasto, dx = e.clientX - arrasto.x, dy = e.clientY - arrasto.y;
  p.ox = arrasto.ox + (m[3]*dx - m[1]*dy)/det;
  p.oz = arrasto.oz + (-m[2]*dx + m[0]*dy)/det;
  const lim = p.limite || [-48, 48, -40, 40];
  p.ox = cl(p.ox, lim[0] - p.x, lim[1] - p.x); p.oz = cl(p.oz, lim[2] - p.z + 50, lim[3] - p.z + 50);
}
function soltou(e){
  if (!arrasto || e.pointerId !== arrasto.id) return;
  const p = arrasto.p, andou = Math.hypot(e.clientX - arrasto.x, e.clientY - arrasto.y); arrasto = null; p.el.classList.remove("pega");
  if (andou < 10 && p.toque){ p.toque(p, e); return }          /* foi só um toque */
  if (!p.move) return;
  tom(330, .12, "triangle", .05); tambor();
  if (p.solta) p.solta(p, e);
}
/* posição de uma peça no chão do livro (para encaixes) */
const onde = p => ({x: p.x + p.ox, z: p.z + p.oz});
function perto(p, lista, raio = 9){ let m = null, md = raio; for (const q of lista){ const a = onde(p), b = onde(q), d = Math.hypot(a.x - b.x, (a.z - b.z)*.6); if (d < md){ md = d; m = q } } return m }
/* a peça foi solta em cima de quem? (na tela, com uma folguinha) */
function sobre(e, lista, folga = 30){ for (const q of lista){ const r = q.el.getBoundingClientRect();
  if (e.clientX > r.left - folga && e.clientX < r.right + folga && e.clientY > r.top - folga*2 && e.clientY < r.bottom + folga) return q } return null }
let falaAtual = null;
function fala(txt, e, som){ if (falaAtual) falaAtual.remove(); const o = document.createElement("div"); o.className = "pp-fala"; o.innerHTML = txt;
  const x = e ? e.clientX : innerWidth/2, y = (e ? e.clientY : innerHeight/2) - 24;
  o.style.left = Math.max(170, Math.min(innerWidth - 170, x)) + "px"; o.style.top = Math.max(120, y) + "px"; R.appendChild(o); falaAtual = o; setTimeout(() => o.remove(), 3300);
  if (som !== false){ tom(440 + Math.random()*80, .1, "triangle", .04); tom(560 + Math.random()*80, .12, "triangle", .03, .08) } }
/* uma lista de falas que vai passando a cada toque */
const falas = (lista, som) => (p, e) => { const n = (p.nfala || 0) % lista.length; p.nfala = n + 1; fala(lista[n], e, typeof som === "function" ? false : som); if (typeof som === "function") som(n) };
function onomatopeia(txt, e){ const o = document.createElement("div"); o.className = "pp-onoma"; o.textContent = txt;
  o.style.left = (e ? e.clientX : innerWidth/2) + "px"; o.style.top = (e ? e.clientY : innerHeight/2) + "px"; R.appendChild(o); setTimeout(() => o.remove(), 1100) }

/* ---------- abrir / fechar ---------- */
function guarda(k){ try { localStorage.setItem("agnespad:historia:" + cap.id, k); if (k === cenas.length - 1) localStorage.setItem("agnespad:lido:" + cap.id, "1") } catch(e){} }
let livroAtual = "caspian";
function abre(h, idLivro, cor){
  fontes(); if (!R) cria();
  livroAtual = idLivro || livroAtual; R.style.setProperty("--capa", cor || P.verde);
  if (cap !== h){
    cap = h; cenas.forEach(c => c.el.remove()); cenas = []; barra.innerHTML = ""; semente = 1;
    for (const def of h.cenas(API)){
      const c = Object.assign({dur: 1.6, fundo: P.tinta}, def);
      c.el = document.createElement("div"); c.el.className = "pp-cena"; livro.appendChild(c.el); c.ligada = false;
      c.pecas = (def.pecas || []).map(d => montaPeca(c, d));
      cenas.push(c); barra.appendChild(document.createElement("i"));
    }
  }
  R.querySelectorAll("[data-prox]").forEach(b => { if (window.NarniaExiste && !window.NarniaExiste(b.dataset.prox)) b.style.display = "none"; else b.style.display = "" });
  R.classList.add("on"); R.classList.remove("leve"); lentos = 0;
  medida();
  let k = 0; try { k = +localStorage.getItem("agnespad:historia:" + h.id) || 0 } catch(e){}
  if (k >= cenas.length - 1) k = 0;
  const ini = limites[k] + .32*cenas[k].dur;                       /* abre com as peças se dobrando para cima */
  rolo.scrollTop = ini*innerHeight; alvo = ini; atual = limites[k] + (k ? .05 : 0); ultimaCena = -1;
  if (typeof show === "function") show("menu");
  if (typeof stopAudio === "function") stopAudio();
  acorda();
}
function fecha(){
  if (!R) return; R.classList.remove("on");
  if (window.NarniaLista) window.NarniaLista(livroAtual);
}
const API = {P, onde, perto, sobre, fala, falas, onomatopeia, tom, sopro, tambor, fecha, proxima: () => { rolo.scrollTo({top: (limites[Math.min(ultimaCena + 1, cenas.length - 1)])*innerHeight, behavior: "smooth"}) }};
window.NarniaPopup = {abre, fecha, P, API, ir: (k, f = .5) => { rolo.scrollTop = (limites[k] + f*cenas[k].dur)*innerHeight }};
})();
