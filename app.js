
(() => {
"use strict";
const $ = s => document.querySelector(s);
const SAVE = "cqquest.v1";
const state = Object.assign({char:0, cleared:{}, coins:0, mute:false}, JSON.parse(localStorage.getItem(SAVE)||"{}"));
const save = () => localStorage.setItem(SAVE, JSON.stringify(state));

/* ===== Pixel sprites (original art). Edit PALETTE to change looks. ===== */
const BASE = [
"................",
".....HHHHHH.....",
"....HHHHHHHH....",
"...HHHHHHHHHH...",
"...HSSSSSSSSH...",
"...SSESSSSESS...",
"...SSSSSSSSSS...",
"....SSSMMSSS....",
".....SSSSSS.....",
"...TTTTTTTTTT...",
"..TTTTTTTTTTTT..",
"..SSTTTTTTTTSS..",
"..SSTTTTTTTTSS..",
"...TTTTTTTTTT...",
"....PPPPPPPP....",
"....PPPPPPPP....",
"....PPP..PPP....",
"....PPP..PPP....",
"...BBBB..BBBB...",
"...BBBB..BBBB..."];
// NOTE: These are generic stand-in characters named after the callsigns/handles
// from the HOPE talk. Change colors/overlays below to match anyone you like.
const CHARS = [
 {name:"SHOOT3R", call:"NV0O", desc:"Hacker-turned-ham. Packs an HF rig and a roll of speaker wire.",
  pal:{H:"#2b2b2b",S:"#f0b890",E:"#000",M:"#a0522d",T:"#1e1e1e",P:"#3050c8",B:"#000",A:"#d82800",G:"#000"},
  over:[[2,4,"A"],[2,5,"A"],[13,4,"A"],[13,5,"A"],[3,3,"A"],[12,3,"A"]], prop:"g90"},
 {name:"LIVITUP", call:"N3OCQ", desc:"Lifelong ham and IT pro. Carries the trusty handheld.",
  pal:{H:"#a8a8a8",S:"#f0b890",E:"#000",M:"#a0522d",T:"#00a800",P:"#785c3c",B:"#4a2a10",A:"#d82800",G:"#000"},
  over:[[4,5,"G"],[6,5,"G"],[7,5,"G"],[8,5,"G"],[9,5,"G"],[11,5,"G"]], prop:"hh"}
];
function drawSprite(cv, idx, frame=0){
  const c = CHARS[idx], g = cv.getContext("2d");
  const base = BASE.slice();
  if(frame===1){ base[16]="....PPPPPPPP...."; base[17]="....PPPPPPPP...."; base[18]="....BBBBBBBB...."; base[19]="....BBBBBBBB...."; }
  const rows = base.map(r => r.padEnd(16,".").split(""));
  c.over.forEach(([x,y,ch]) => { if(rows[y]) rows[y][x] = ch; });
  const sx = cv.width/16, sy = cv.height/20;
  g.clearRect(0,0,cv.width,cv.height);
  const bob = frame%2 ? 0 : 0;
  rows.forEach((row,y) => row.forEach((ch,x) => {
    if(ch === ".") return;
    g.fillStyle = c.pal[ch] || "#f0f";
    g.fillRect(x*sx, (y+bob)*sy, Math.ceil(sx), Math.ceil(sy));
  }));
  // props
  g.fillStyle = "#222";
  if(c.prop==="g90"){ g.fillRect(12*sx,10*sy,5*sx,4*sy); g.fillStyle="#fcd800"; g.fillRect(13*sx,11*sy,2*sx,sy); g.fillStyle="#888"; g.fillRect(16*sx-sx,6*sy,sx,5*sy); }
  else { g.fillRect(13*sx,8*sy,3*sx,5*sy); g.fillStyle="#d82800"; g.fillRect(13*sx,9*sy,3*sx,sy); g.fillStyle="#888"; g.fillRect(14*sx,5*sy,sx,3*sy); }
}

/* ===== Audio ===== */
let ac;
function beep(freq=880, dur=.08, type="square"){
  if(state.mute) return;
  try{ ac = ac || new (window.AudioContext||window.webkitAudioContext)();
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.value = freq; g.gain.value = .05;
    o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime+dur);
  }catch(e){}
}
const coinSnd = () => { beep(988,.07); setTimeout(()=>beep(1319,.2),70); };
const badSnd = () => beep(160,.25,"sawtooth");
const bumpSnd = () => beep(220,.08);

/* ===== Helpers ===== */
const allLevels = WORLDS.flatMap(w => w.levels.map(l => ({...l, world:w})));
const isCleared = id => !!state.cleared[id];
function isUnlocked(id){
  const i = allLevels.findIndex(l => l.id===id);
  return i===0 || isCleared(allLevels[i-1].id);
}
function currentLevel(){ return allLevels.find(l => !isCleared(l.id)) || allLevels[allLevels.length-1]; }
function show(name){
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  $("#screen-"+name).classList.add("active");
  $("#hud").hidden = (name==="title");
  window.scrollTo(0,0);
}
function updateHud(w){
  $("#hud-world").textContent = w ? "WORLD "+w.id : "WORLD MAP";
  $("#hud-name").textContent = CHARS[state.char].name;
  $("#hud-coins").textContent = state.coins;
  const ts = $("#top-score"); if(ts) ts.textContent = String(state.coins).padStart(6,"0");
  const nc = Object.keys(state.cleared).length;
  $("#hud-cleared").textContent = nc;
  $("#pmeter").innerHTML = "&#9654;".repeat(Math.round(nc/allLevels.length*6)).padEnd(0) + (nc===allLevels.length?"<b>P</b>":"<b>p</b>");
  $("#hud-total").textContent = allLevels.length;
  $("#btn-mute").textContent = state.mute ? "SND OFF" : "SND ON";
  drawSprite($("#hud-avatar"), state.char);
}

/* ===== Title ===== */
function buildSelect(){
  const wrap = $("#char-select"); wrap.innerHTML = "";
  CHARS.forEach((c,i) => {
    const b = document.createElement("button");
    b.className = "char"+(i===state.char?" sel":"");
    b.innerHTML = '<canvas width="64" height="80"></canvas><b>'+c.name+'</b><span>'+c.call+'<br>'+c.desc+'</span>';
    b.onclick = () => { state.char = i; save(); buildSelect(); };
    wrap.appendChild(b);
    drawSprite(b.querySelector("canvas"), i);
  });
}
$("#btn-start").onclick = () => { beep(660,.1); openMap(); };

/* ===== Map ===== */
function openMap(){
  const map = $("#map"); map.innerHTML = "";
  const cur = currentLevel();
  WORLDS.forEach(w => {
    const box = document.createElement("div");
    box.className = "world"; box.style.setProperty("--wc", w.color);
    box.innerHTML = "<h3>WORLD "+w.id+": "+w.name.toUpperCase()+"</h3><p>"+w.blurb+"</p>";
    const path = document.createElement("div"); path.className = "path";
    w.levels.forEach((l,i) => {
      if(i) { const k = document.createElement("div"); k.className="link"; path.appendChild(k); }
      const n = document.createElement("button");
      const unlocked = isUnlocked(l.id), cleared = isCleared(l.id);
      n.className = "node"+(l.boss?" boss":"")+(cleared?" cleared":"")+(!unlocked?" locked":"")+(l.id===cur.id?" current":"");
      n.disabled = !unlocked;
      n.setAttribute("aria-label","Level "+l.id+" "+l.name+(cleared?" cleared":!unlocked?" locked":""));
      n.innerHTML = (l.boss?"&#9760;":(cleared?"&#9733;":(unlocked?l.id:"&#9632;")))+"<small>"+l.name+"</small>";
      if(l.id===cur.id){ const p = document.createElement("canvas"); p.width=26; p.height=32; p.className="pawn"; n.appendChild(p); drawSprite(p,state.char); }
      n.onclick = () => startLevel(l.id);
      path.appendChild(n);
    });
    box.appendChild(path); map.appendChild(box);
  });
  updateHud(cur.world);
  show("map");
}
$("#btn-home").onclick = openMap;
$("#btn-back").onclick = openMap;
$("#btn-end-map").onclick = openMap;
$("#btn-mute").onclick = () => { state.mute = !state.mute; save(); updateHud(); };
$("#btn-reset").onclick = () => { if(confirm("Reset all progress?")){ localStorage.removeItem(SAVE); location.reload(); } };

/* ===== Level ===== */
let L, bumped, quizIdx, qs, heroX, quizOpened=false;
function startLevel(id){
  L = allLevels.find(l => l.id===id);
  bumped = new Set(); heroX = 20;
  $("#level-title").textContent = "LEVEL "+L.id+" - "+L.name.toUpperCase();
  $("#dialog").hidden = true; $("#quiz").hidden = true; $("#flag").hidden = true;
  const blocks = $("#blocks"); blocks.innerHTML = "";
  L.cards.forEach((c,i) => {
    const b = document.createElement("button");
    b.className = "qblock"; b.textContent = "?";
    b.setAttribute("aria-label","Question block "+(i+1));
    b.onclick = () => bump(i,b);
    blocks.appendChild(b);
  });
  drawSprite($("#hero"), state.char);
  updateHud(L.world);
  show("level");
  quizOpened = false; userPaused = false; $("#pause-tag").hidden = true;
  requestAnimationFrame(initPhysics);
}
function bump(i,el){
  const c = L.cards[i];
  bumpSnd(); el.classList.add("bump"); setTimeout(()=>el.classList.remove("bump"),150);
  el.classList.add("used"); el.textContent = "";
  const cp = document.createElement("span"); cp.className = "coinpop"; cp.innerHTML = "&#9679;"; el.appendChild(cp); setTimeout(()=>cp.remove(),600);
  if(!bumped.has(i)){ bumped.add(i); state.coins++; save(); updateHud(L.world); coinSnd(); }
  $("#dialog-text").innerHTML = "<h4>"+c.t+"</h4><p>"+c.b+"</p>";
  $("#dialog").hidden = false;
  $("#dialog-ok").focus();
  if(bumped.size === L.cards.length) $("#flag").hidden = false;
}
$("#dialog-ok").onclick = () => { $("#dialog").hidden = true; };

/* ===== Quiz ===== */
function shuffle(a){ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
$("#btn-boss").onclick = () => {
  qs = L.finalQuiz ? shuffle(BOSS_QUESTIONS).slice(0,5) : [L.quiz];
  quizIdx = 0; ask();
};
function ask(){
  const q = qs[quizIdx];
  $("#dialog").hidden = true; $("#quiz").hidden = false; $("#quiz-next").hidden = true; $("#quiz-fb").textContent = "";
  $("#quiz-q").innerHTML = "<h4>"+(L.finalQuiz?"BOSS "+(quizIdx+1)+"/"+qs.length:"BOSS QUIZ")+"</h4><p>"+q.q+"</p>";
  const box = $("#quiz-options"); box.innerHTML = "";
  q.o.forEach((t,i) => {
    const b = document.createElement("button"); b.className = "opt"; b.textContent = t;
    b.onclick = () => answer(i,b);
    box.appendChild(b);
  });
  box.firstChild && box.firstChild.focus();
}
function answer(i,btn){
  const q = qs[quizIdx], opts = [...document.querySelectorAll(".opt")];
  if(i===q.a){
    opts.forEach(o => o.disabled = true); btn.classList.add("right"); coinSnd();
    state.coins += 5; save(); updateHud(L.world);
    $("#quiz-fb").textContent = "Correct! +5 coins. "+q.why;
    $("#quiz-next").hidden = false; $("#quiz-next").focus();
  } else {
    btn.classList.add("wrong"); btn.disabled = true; badSnd();
    $("#quiz-fb").textContent = "Not quite. Try another answer.";
  }
}
$("#quiz-next").onclick = () => {
  quizIdx++;
  if(quizIdx < qs.length) return ask();
  state.cleared[L.id] = true; save();
  $("#quiz").hidden = true;
  if(Object.keys(state.cleared).length !== allLevels.length){
    const bn = $("#clear-banner"); bn.hidden = false; coinSnd();
    setTimeout(()=>{ bn.hidden = true; openMap(); }, 1800);
    return;
  }
  if(Object.keys(state.cleared).length === allLevels.length){
    $("#end-text").textContent = "You cleared every level with "+state.coins+" coins. Time to find a net, make a contact, and keep the bridge standing.";
    drawSprite($("#end-hero"), state.char); show("end");
  } else openMap();
};

/* ===== Platformer physics (Mario 1 style controls) ===== */
const keys = {left:false,right:false,up:false,down:false,jump:false,run:false,start:false,select:false};
let userPaused = false;
const HB = {w:36,h:76}, SPEED = 3.4, GRAV = 0.62, JUMP = 15.2, MAXFALL = 15;
const P = {x:20,y:0,vx:0,vy:0,ground:false,face:1,frame:0,ft:0,drawn:-1};
let solids = [], groundTop = 380, sceneW = 800, goalRect = null;

function offsetIn(el, root){ let x=0,y=0; while(el && el!==root){ x+=el.offsetLeft; y+=el.offsetTop; el=el.offsetParent; } return {x,y}; }
function computeSolids(){
  const sc = $("#scene"); sceneW = sc.clientWidth;
  groundTop = offsetIn($(".ground"), sc).y;
  solids = [];
  document.querySelectorAll(".qblock").forEach((b,i) => {
    const o = offsetIn(b, sc); solids.push({l:o.x,t:o.y,w:b.offsetWidth,h:b.offsetHeight,block:i,el:b});
  });
  document.querySelectorAll(".bigblock").forEach(b => {
    if(!b.offsetWidth) return; const o = offsetIn(b, sc);
    solids.push({l:o.x,t:o.y,w:b.offsetWidth,h:b.offsetHeight});
  });
  const fl = $("#flag");
  if(!fl.hidden){ const o = offsetIn(fl, sc); goalRect = {l:o.x+fl.offsetWidth-34,t:o.y,w:34,h:fl.offsetHeight}; } else goalRect = null;
}
function initPhysics(){
  computeSolids();
  P.x = 24; P.y = groundTop - HB.h; P.vx = P.vy = 0; P.ground = true; P.face = 1; P.frame = 0; P.drawn = -1;
  renderHero();
}
window.addEventListener("resize", () => { if($("#screen-level").classList.contains("active")) computeSolids(); });
const hit = (x,y,s) => x < s.l+s.w && x+HB.w > s.l && y < s.t+s.h && y+HB.h > s.t;
const paused = () => userPaused || !$("#dialog").hidden || !$("#quiz").hidden || !$("#clear-banner").hidden;

function renderHero(){
  const h = $("#hero");
  if(P.drawn !== P.frame){ drawSprite(h, state.char, P.frame); P.drawn = P.frame; }
  h.style.transform = "translate("+Math.round(P.x-14)+"px,"+Math.round(P.y-4)+"px) scaleX("+P.face+")";
}
function step(){
  const dir = (keys.right?1:0) - (keys.left?1:0);
  P.vx = dir*SPEED*(keys.run?1.7:1); if(dir) P.face = dir;
  P.x = Math.max(0, Math.min(sceneW-HB.w, P.x+P.vx));
  for(const s of solids) if(hit(P.x,P.y,s)){ if(P.vx>0) P.x = s.l-HB.w; else if(P.vx<0) P.x = s.l+s.w; }

  const jumpHeld = keys.jump || keys.up;
  if(jumpHeld && P.ground){ P.vy = -JUMP; P.ground = false; beep(520,.1); }
  if(!jumpHeld && P.vy < -5) P.vy = -5;
  P.vy = Math.min(MAXFALL, P.vy+GRAV);
  P.y += P.vy; P.ground = false;
  if(P.y+HB.h >= groundTop){ P.y = groundTop-HB.h; P.vy = 0; P.ground = true; }
  let bumpIdx = -1;
  for(const s of solids) if(hit(P.x,P.y,s)){
    if(P.vy > 0){ P.y = s.t-HB.h; P.vy = 0; P.ground = true; }
    else if(P.vy < 0){ P.y = s.t+s.h; P.vy = 0; if(s.block!==undefined) bumpIdx = s.block; }
  }
  if(P.y < 0){ P.y = 0; P.vy = 0; }

  if(!P.ground) P.frame = 1;
  else if(dir){ P.ft++; P.frame = (P.ft>>3)&1; }
  else { P.frame = 0; P.ft = 0; }
  renderHero();

  if(bumpIdx >= 0) bump(bumpIdx, solids.find(s=>s.block===bumpIdx).el);
  else if(goalRect && !quizOpened && hit(P.x,P.y,goalRect)){ quizOpened = true; $("#btn-boss").click(); }
}
function loop(){
  if($("#screen-level").classList.contains("active") && !paused() && solids.length) step();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

/* flag appears -> recompute goal position */
const _flag = $("#flag");
new MutationObserver(computeSolids).observe(_flag, {attributes:true, attributeFilter:["hidden"]});

/* ===== Keyboard + on-screen controller ===== */
const KEYMAP = {ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",
  Space:"jump",KeyZ:"jump",ShiftLeft:"run",ShiftRight:"run",KeyX:"run",Enter:"start",KeyP:"start",Escape:"select"};
function setKey(k,v){
  if(keys[k] === v) return;
  keys[k] = v;
  document.querySelectorAll('#nes [data-k="'+k+'"]').forEach(b => b.classList.toggle("down", v));
  if(v && k==="start" && $("#screen-level").classList.contains("active") && $("#dialog").hidden && $("#quiz").hidden && $("#clear-banner").hidden){
    userPaused = !userPaused; $("#pause-tag").hidden = !userPaused;
  }
  if(v && k==="select" && $("#screen-level").classList.contains("active")) openMap();
}
const inLevel = () => $("#screen-level").classList.contains("active");
const dialogOpen = () => !$("#dialog").hidden || !$("#quiz").hidden || !$("#clear-banner").hidden;
function keyName(e){ return KEYMAP[e.code] || KEYMAP[e.key]; }
window.addEventListener("keydown", e => {
  if($("#screen-title").classList.contains("active")){
    if(e.key==="Enter"){ e.preventDefault(); $("#btn-start").click(); return; }
    if(e.key==="ArrowLeft"||e.key==="ArrowRight"){
      e.preventDefault(); state.char = (state.char + (e.key==="ArrowRight"?1:-1) + CHARS.length) % CHARS.length;
      save(); buildSelect(); beep(660,.06); updateHud(); return;
    }
  }
  const k = keyName(e);
  if(!k || !inLevel()) return;
  if(dialogOpen() && k!=="select") return;          // let Enter/Space work on dialog buttons
  e.preventDefault();
  if(document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
  if(!e.repeat) setKey(k,true);
}, {capture:true});
window.addEventListener("keyup", e => { const k = keyName(e); if(k) setKey(k,false); });
window.addEventListener("blur", () => Object.keys(keys).forEach(k => setKey(k,false)));
document.querySelectorAll("#nes [data-k]").forEach(b => {
  const k = b.dataset.k;
  const on = e => { e.preventDefault(); try{b.setPointerCapture(e.pointerId);}catch(_){ } setKey(k,true); };
  const off = e => { e.preventDefault(); setKey(k,false); };
  b.addEventListener("pointerdown", on); b.addEventListener("pointerup", off);
  b.addEventListener("pointercancel", off); b.addEventListener("lostpointercapture", off);
  b.addEventListener("contextmenu", e => e.preventDefault());
});

const GOAL = ["CQ","73","QSL","DX"]; let gi = 0;
setInterval(()=>{ const g = $("#goal-card"); if(g){ gi = (gi+1)%GOAL.length; g.textContent = GOAL[gi]; } }, 450);
buildSelect(); updateHud();
})();
