"use strict";
/* ============ Pintor: repinta uma pintura clássica com pinceladas do p5.brush ============
   Analisa a imagem (cores principais e direção das formas) e devolve uma lista de passos de pintura:
   1) aguadas grandes de aquarela, 2) pinceladas de marcador seguindo as formas, do claro para o escuro,
   3) traços finos de lápis nos detalhes, 4) contornos de carvão nas bordas mais fortes.
   Cada passo é uma função que desenha um grupo de pinceladas da mesma cor (é assim que o p5.brush fica rápido). */
(function(){
const A = 360;                      /* resolução da análise (a tela tem 900) */
function analisa(img, W, H, caixa, recorte){
  const [bx, by, bw, bh] = caixa || [0, 0, W, H];
  const c = document.createElement("canvas"); c.width = A; c.height = A;
  const g = c.getContext("2d", {willReadFrequently: true});
  /* recorte: pedaço do quadro a usar [x0, y0, x1, y1] em frações; depois enquadra tipo "cover" */
  const [r0, r1, r2, r3] = recorte || [0, 0, 1, 1];
  const ox = img.naturalWidth*r0, oy = img.naturalHeight*r1, ow = img.naturalWidth*(r2 - r0), oh = img.naturalHeight*(r3 - r1);
  const ir = ow/oh, cr = bw/bh;
  let sw = ow, sh = oh, sx = ox, sy = oy;
  if (ir > cr){ sw = sh*cr; sx = ox + (ow - sw)/2 } else { sh = sw/cr; sy = oy + (oh - sh)/2 }
  g.fillStyle = "#f6efe0"; g.fillRect(0, 0, A, A);                   /* imagens com transparência ficam sobre o papel */
  g.drawImage(img, sx, sy, sw, sh, 0, 0, A, A);
  const px = g.getImageData(0, 0, A, A).data;
  const lum = new Float32Array(A*A);
  for (let i = 0; i < A*A; i++) lum[i] = .299*px[i*4] + .587*px[i*4 + 1] + .114*px[i*4 + 2];
  const gx = new Float32Array(A*A), gy = new Float32Array(A*A), mag = new Float32Array(A*A);
  for (let y = 1; y < A - 1; y++) for (let x = 1; x < A - 1; x++){
    const L = (dx, dy) => lum[(y + dy)*A + x + dx];
    const sx_ = L(1, -1) + 2*L(1, 0) + L(1, 1) - L(-1, -1) - 2*L(-1, 0) - L(-1, 1);
    const sy_ = L(-1, 1) + 2*L(0, 1) + L(1, 1) - L(-1, -1) - 2*L(0, -1) - L(1, -1);
    const i = y*A + x; gx[i] = sx_; gy[i] = sy_; mag[i] = Math.hypot(sx_, sy_);
  }
  /* direção suavizada (média dos gradientes ao redor) para as pinceladas seguirem as formas */
  const dir = new Float32Array(A*A);
  for (let y = 0; y < A; y++) for (let x = 0; x < A; x++){
    let sxx = 0, syy = 0, sxy = 0;
    for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++){
      const xx = Math.min(A - 1, Math.max(0, x + dx)), yy = Math.min(A - 1, Math.max(0, y + dy)), i = yy*A + xx;
      sxx += gx[i]*gx[i]; syy += gy[i]*gy[i]; sxy += gx[i]*gy[i];
    }
    dir[y*A + x] = .5*Math.atan2(2*sxy, sxx - syy) + Math.PI/2;      /* perpendicular ao gradiente = ao longo da borda */
  }
  const k = bw/A;
  return {
    cor(x, y){ const i = (Math.min(A - 1, Math.max(0, Math.floor((y - by)/k)))*A + Math.min(A - 1, Math.max(0, Math.floor((x - bx)/k))))*4; return [px[i], px[i + 1], px[i + 2]] },
    dir(x, y){ return dir[Math.min(A - 1, Math.max(0, Math.floor((y - by)/k)))*A + Math.min(A - 1, Math.max(0, Math.floor((x - bx)/k)))] },
    mag(x, y){ return mag[Math.min(A - 1, Math.max(0, Math.floor((y - by)/k)))*A + Math.min(A - 1, Math.max(0, Math.floor((x - bx)/k)))] },
    px, caixa: [bx, by, bw, bh], canvas: c
  };
}
/* paleta: k-médias simples sobre amostras */
function paleta(an, n, rnd){
  const am = []; for (let i = 0; i < 1600; i++){ const j = Math.floor(rnd()*A*A)*4; am.push([an.px[j], an.px[j + 1], an.px[j + 2]]) }
  let cs = Array.from({length: n}, (_, i) => am[Math.floor(i*am.length/n)].slice());
  for (let it = 0; it < 7; it++){
    const soma = cs.map(() => [0, 0, 0, 0]);
    for (const p of am){ const k = maisPerto(cs, p); soma[k][0] += p[0]; soma[k][1] += p[1]; soma[k][2] += p[2]; soma[k][3]++ }
    cs = cs.map((c, i) => soma[i][3] ? [soma[i][0]/soma[i][3], soma[i][1]/soma[i][3], soma[i][2]/soma[i][3]] : c);
  }
  return cs;
}
function maisPerto(cs, p){ let m = 1e9, k = 0; cs.forEach((c, i) => { const d = (c[0] - p[0])**2 + (c[1] - p[1])**2 + (c[2] - p[2])**2; if (d < m){ m = d; k = i } }); return k }
const hex = c => "#" + c.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
const luz = c => .299*c[0] + .587*c[1] + .114*c[2];
const ajusta = (c, f) => c.map(v => f > 1 ? v + (255 - v)*(f - 1) : v*f);
const PAPEL_RGB = [246, 239, 224];
const papel = (c, f) => c.map((v, i) => PAPEL_RGB[i] + (v - PAPEL_RGB[i])*f);     /* mistura com o papel, como aquarela diluída */

/* devolve os passos de pintura. o: {semente, caixa, cores, manchas, medias, finas, bordas, ...} */
window.Pintor = {analisa, passos(img, W, H, o = {}){
  let s = o.semente || 7; const rnd = () => (s = (s*16807) % 2147483647)/2147483647;
  const an = analisa(img, W, H, o.caixa, o.recorte), [bx, by, bw, bh] = an.caixa;
  const pal = paleta(an, o.cores || 24, rnd).sort((a, b) => luz(b) - luz(a));      /* do claro para o escuro */
  const corDe = (x, y) => maisPerto(pal, an.cor(x, y));
  const grupos = (n, fn) => { const gs = pal.map(() => []); for (let i = 0; i < n; i++){ const r = fn(); if (r) gs[r.k].push(r) } return gs };
  const passos = [];
  /* 1) base: a própria pintura bem borrada, como uma aguada de fundo; depois uma aguada de aquarela por cima */
  const borrao = document.createElement("canvas"), pb = o.borrao || 110; borrao.width = pb; borrao.height = pb;
  borrao.getContext("2d").drawImage(an.canvas, 0, 0, pb, pb);
  const fundo = document.createElement("canvas"); fundo.width = bw; fundo.height = bh;
  const fg = fundo.getContext("2d"); fg.imageSmoothingQuality = "high"; fg.fillStyle = "#f6efe0"; fg.fillRect(0, 0, bw, bh);
  fg.globalAlpha = o.opFundo || .82; fg.drawImage(borrao, 0, 0, bw, bh);
  const cor = [], tinta = [];
  passos.push(() => brush.image(fundo, bx, by, bw, bh)); cor.push(passos[passos.length - 1]);
  const mc = o.mancha || bw/6, manchas = [];
  for (let y = by; y < by + bh; y += mc) for (let x = bx; x < bx + bw; x += mc){ const cx = x + mc/2 + (rnd() - .5)*mc*.3, cy = y + mc/2 + (rnd() - .5)*mc*.3; manchas.push({k: corDe(cx, cy), x: cx, y: cy, r: mc*.55}) }
  if (o.manchas !== false) cor.push(() => { pal.forEach((c, k) => { const ms = manchas.filter(m => m.k === k); if (!ms.length) return; brush.noStroke(); brush.fill(hex(papel(c, .7)), 45); brush.fillBleed(.35, "out"); brush.fillTexture(.3, .1); ms.forEach(m => brush.circle(m.x, m.y, m.r, .5)); }); brush.noFill() });
  /* 2) pinceladas médias seguindo as formas */
  const med = grupos(o.medias || 0, () => { const x = bx + rnd()*bw, y = by + rnd()*bh, a = an.dir(x, y), L = (o.compMedia || 44)*(.6 + rnd()*.8);
    return {k: corDe(x, y), x1: x - Math.cos(a)*L/2, y1: y - Math.sin(a)*L/2, x2: x + Math.cos(a)*L/2, y2: y + Math.sin(a)*L/2} });
  pal.forEach((c, k) => { const g = med[k]; if (g.length) passos.push(() => { brush.noFill(); brush.set(o.pincelMedio || "marker", hex(papel(c, o.forcaCor || .72)), o.pesoMedio || 2.6); g.forEach(t => brush.line(t.x1, t.y1, t.x2, t.y2)) }) });
  /* 3) traço de nanquim: contorna as formas da pintura (onde a imagem muda mais) */
  const tintaCor = o.tinta || "#2a1a10", tr = [];
  for (let i = 0; i < (o.tracos || 26000); i++){
    const x = bx + rnd()*bw, y = by + rnd()*bh, m = an.mag(x, y);
    if (m < (o.limiarTraco || 55)) continue;
    const a = an.dir(x, y), L = (o.compTraco || 20)*(.6 + rnd()*.7);
    tr.push([x - Math.cos(a)*L/2, y - Math.sin(a)*L/2, x + Math.cos(a)*L/2, y + Math.sin(a)*L/2, m]);
  }
  const fortes = tr.filter(t => t[4] > (o.limiarForte || 180)), leves = tr.filter(t => t[4] <= (o.limiarForte || 180));
  tinta.push(() => { brush.noFill(); brush.set("HB", tintaCor, o.pesoTraco || 1); leves.forEach(t => brush.line(t[0], t[1], t[2], t[3])) });
  tinta.push(() => { brush.noFill(); brush.set("pen", tintaCor, (o.pesoTraco || 1)*.9); fortes.forEach(t => brush.line(t[0], t[1], t[2], t[3])) });
  /* 4) hachuras cruzadas nas sombras */
  const sombra = (x, y) => { const c = an.cor(x, y); return luz(c) };
  const hach = [[], []];
  for (let y = by; y < by + bh; y += o.passoHachura || 7) for (let x = bx; x < bx + bw; x += 22){
    const l = sombra(x, y); if (l > (o.limiarSombra || 90)) continue;
    const L = 18 + rnd()*10, j1 = (rnd() - .5)*6;
    hach[0].push([x + j1, y, x + j1 + L*.7, y - L*.7]);
    if (l < (o.limiarSombra || 90)*.6) hach[1].push([x + j1, y - L*.7, x + j1 + L*.7, y]);
  }
  hach.forEach(h => { if (h.length) tinta.push(() => { brush.noFill(); brush.set("HB", tintaCor, .7); h.forEach(t => brush.line(...t)) }) });
  if (o.partes) return {cor, tinta};
  return cor.concat(tinta);
  return passos;
}};
})();
