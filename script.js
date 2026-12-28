/* ================= AVL tree ================= */
class AVL{
  constructor(){this.root=null;this.rot=0;this.n=0;this.cmp=0;this.chk=0}
  static h(n){return n?n.h:0}
  static upd(n){n.h=1+Math.max(AVL.h(n.l),AVL.h(n.r))}
  static bf(n){return n?AVL.h(n.l)-AVL.h(n.r):0}
  rr(y){const x=y.l;y.l=x.r;x.r=y;AVL.upd(y);AVL.upd(x);this.rot++;return x}
  rl(x){const y=x.r;x.r=y.l;y.l=x;AVL.upd(x);AVL.upd(y);this.rot++;return y}
  bal(n){
    this.chk++;AVL.upd(n);const b=AVL.bf(n);
    if(b>1){if(AVL.bf(n.l)<0)n.l=this.rl(n.l);return this.rr(n)}
    if(b<-1){if(AVL.bf(n.r)>0)n.r=this.rr(n.r);return this.rl(n)}
    return n}
  ins(k){if(this.has(k))return false;this.root=this._i(this.root,k);return true}
  _i(n,k){
    if(!n){this.n++;return{k,h:1,l:null,r:null}}
    this.cmp++;if(k<n.k)n.l=this._i(n.l,k);else n.r=this._i(n.r,k);
    return this.bal(n)}
  del(k){if(!this.has(k))return false;this.root=this._d(this.root,k);return true}
  _d(n,k){
    if(!n)return null;
    if(k<n.k)n.l=this._d(n.l,k);
    else if(k>n.k)n.r=this._d(n.r,k);
    else{
      if(!n.l||!n.r){this.n--;return n.l||n.r}
      let s=n.r;while(s.l)s=s.l;
      n.k=s.k;n.r=this._d(n.r,s.k)}
    return this.bal(n)}
  find(k){let n=this.root,s=0;while(n){s++;if(k===n.k)return{f:true,s};n=k<n.k?n.l:n.r}return{f:false,s}}
  has(k){return this.find(k).f}
  height(){return AVL.h(this.root)}
  isNode(n){return !!n}
  valid(){
    const v=n=>{if(!n)return 0;const a=v(n.l),b=v(n.r);
      if(a<0||b<0||Math.abs(a-b)>1||n.h!==1+Math.max(a,b))return -1;return 1+Math.max(a,b)};
    return v(this.root)>=0&&sorted(this)}
  extra(){return'—'}
}

/* ================= Red-Black tree (CLRS, sentinel NIL) ================= */
class RB{
  constructor(){this.NIL={k:null,c:'B'};this.NIL.l=this.NIL.r=this.NIL.p=this.NIL;this.root=this.NIL;this.rot=0;this.n=0;this.cmp=0;this.rc=0}
  isNode(n){return n!==this.NIL}
  lrot(x){const N=this.NIL,y=x.r;x.r=y.l;if(y.l!==N)y.l.p=x;y.p=x.p;
    if(x.p===N)this.root=y;else if(x===x.p.l)x.p.l=y;else x.p.r=y;y.l=x;x.p=y;this.rot++}
  rrot(x){const N=this.NIL,y=x.l;x.l=y.r;if(y.r!==N)y.r.p=x;y.p=x.p;
    if(x.p===N)this.root=y;else if(x===x.p.r)x.p.r=y;else x.p.l=y;y.r=x;x.p=y;this.rot++}
  ins(k){
    const N=this.NIL;let y=N,x=this.root;
    while(x!==N){y=x;this.cmp++;if(k===x.k)return false;x=k<x.k?x.l:x.r}
    let z={k,c:'R',l:N,r:N,p:y};this.n++;
    if(y===N)this.root=z;else if(k<y.k)y.l=z;else y.r=z;
    while(z.p.c==='R'){
      const g=z.p.p;
      if(z.p===g.l){const u=g.r;
        if(u.c==='R'){this.rc+=3;z.p.c='B';u.c='B';g.c='R';z=g}
        else{if(z===z.p.r){z=z.p;this.lrot(z)}this.rc+=2;z.p.c='B';z.p.p.c='R';this.rrot(z.p.p)}}
      else{const u=g.l;
        if(u.c==='R'){this.rc+=3;z.p.c='B';u.c='B';g.c='R';z=g}
        else{if(z===z.p.l){z=z.p;this.rrot(z)}this.rc+=2;z.p.c='B';z.p.p.c='R';this.lrot(z.p.p)}}
    }
    if(this.root.c!=='B')this.rc++;this.root.c='B';return true}
  tp(u,v){if(u.p===this.NIL)this.root=v;else if(u===u.p.l)u.p.l=v;else u.p.r=v;v.p=u.p}
  del(k){
    const N=this.NIL;let z=this.root;
    while(z!==N&&z.k!==k)z=k<z.k?z.l:z.r;
    if(z===N)return false;
    let y=z,yc=y.c,x;
    if(z.l===N){x=z.r;this.tp(z,z.r)}
    else if(z.r===N){x=z.l;this.tp(z,z.l)}
    else{
      y=z.r;while(y.l!==N)y=y.l;
      yc=y.c;x=y.r;
      if(y.p===z)x.p=y;
      else{this.tp(y,y.r);y.r=z.r;y.r.p=y}
      this.tp(z,y);y.l=z.l;y.l.p=y;y.c=z.c}
    this.n--;
    if(yc==='B')this.dfix(x);
    this.NIL.p=this.NIL;return true}
  dfix(x){
    while(x!==this.root&&x.c==='B'){
      if(x===x.p.l){let w=x.p.r;
        if(w.c==='R'){w.c='B';x.p.c='R';this.lrot(x.p);w=x.p.r}
        if(w.l.c==='B'&&w.r.c==='B'){w.c='R';x=x.p}
        else{
          if(w.r.c==='B'){w.l.c='B';w.c='R';this.rrot(w);w=x.p.r}
          w.c=x.p.c;x.p.c='B';w.r.c='B';this.lrot(x.p);x=this.root}}
      else{let w=x.p.l;
        if(w.c==='R'){w.c='B';x.p.c='R';this.rrot(x.p);w=x.p.l}
        if(w.r.c==='B'&&w.l.c==='B'){w.c='R';x=x.p}
        else{
          if(w.l.c==='B'){w.r.c='B';w.c='R';this.lrot(w);w=x.p.l}
          w.c=x.p.c;x.p.c='B';w.l.c='B';this.rrot(x.p);x=this.root}}
    }
    x.c='B'}
  find(k){const N=this.NIL;let n=this.root,s=0;while(n!==N){s++;if(k===n.k)return{f:true,s};n=k<n.k?n.l:n.r}return{f:false,s}}
  has(k){return this.find(k).f}
  height(){const N=this.NIL,f=n=>n===N?0:1+Math.max(f(n.l),f(n.r));return f(this.root)}
  bh(){const N=this.NIL;let n=this.root,b=0;while(n!==N){if(n.c==='B')b++;n=n.l}return b}
  valid(){
    const N=this.NIL;
    const v=n=>{if(n===N)return 1;
      if(n.c==='R'&&(n.l.c==='R'||n.r.c==='R'))return -1;
      const a=v(n.l),b=v(n.r);if(a<0||b<0||a!==b)return -1;return a+(n.c==='B'?1:0)};
    return this.root.c==='B'&&v(this.root)>=0&&sorted(this)}
  extra(){return this.bh()}
}

/* ================= helpers ================= */
function inorder(t){const out=[];(function go(n){if(!t.isNode(n))return;go(n.l);out.push(n);go(n.r)})(t.root);return out}
function preorder(t){const out=[];(function go(n){if(!t.isNode(n))return;out.push(n);go(n.l);go(n.r)})(t.root);return out}
function sorted(t){const a=inorder(t);for(let i=1;i<a.length;i++)if(a[i-1].k>=a[i].k)return false;return a.length===t.n}
const $=id=>document.getElementById(id);
const NS='http://www.w3.org/2000/svg';

/* ================= drawing ================= */
function draw(t,kind,el,statEl,listEl,hl){
  const nodes=inorder(t);
  nodes.forEach((n,i)=>{n.x=i});
  (function dep(n,d){if(!t.isNode(n))return;n.d=d;dep(n.l,d+1);dep(n.r,d+1)})(t.root,0);
  statEl.innerHTML=`<span class="stat">Nodes <b>${t.n}</b></span><span class="stat">Height <b>${t.height()}</b></span><span class="stat">Rotations <b>${t.rot}</b></span>`;
  if(!nodes.length){el.innerHTML='<p style="color:var(--mute);text-align:center;margin:36px 8px">Empty tree. Insert some keys.</p>';listEl.textContent='';return}
  const pre=preorder(t),f=n=>kind==='rb'?n.k+'('+n.c+')':n.k;
  listEl.textContent='Inorder: '+nodes.map(f).join(' ')+'\nPreorder: '+pre.map(f).join(' ');
  listEl.style.whiteSpace='pre-wrap';
  if(nodes.length>70){el.innerHTML='<p style="color:var(--mute);text-align:center;margin:36px 8px">Too many nodes to draw ('+nodes.length+'). The statistics above are still exact.</p>';return}
  const sx=36,sy=60,maxd=Math.max(...nodes.map(n=>n.d)),W=nodes.length*sx+24,H=(maxd+1)*sy+30;
  const X=n=>n.x*sx+28,Y=n=>n.d*sy+28;
  let s=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${kind==='rb'?'Red-Black':'AVL'} tree drawing">`;
  nodes.forEach(n=>[n.l,n.r].forEach(c=>{if(t.isNode(c))s+=`<line x1="${X(n)}" y1="${Y(n)}" x2="${X(c)}" y2="${Y(c)}" stroke="var(--mute)" stroke-width="1.5"/>`}));
  nodes.forEach(n=>{
    const fill=kind==='rb'?(n.c==='R'?'var(--red)':'var(--black)'):'var(--blue)';
    const hit=hl.includes(n.k);
    s+=`<circle cx="${X(n)}" cy="${Y(n)}" r="15" fill="${fill}" stroke="${hit?'var(--orange)':'var(--mute)'}" stroke-width="${hit?4:1.5}"/><text x="${X(n)}" y="${Y(n)+4}" text-anchor="middle" font-size="${String(n.k).length>3?9:12}" font-weight="700" fill="#fff">${n.k}</text>`;
    if(kind==='avl')s+=`<text x="${X(n)}" y="${Y(n)+28}" text-anchor="middle" font-size="9.5" fill="var(--mute)">${AVL.bf(n)}</text>`;
  });
  el.innerHTML=s+'</svg>'}

/* ================= app state ================= */
let avl=new AVL(),rb=new RB(),hl=[],ops=[],saved=[];
const KEY='avlRbTreeLabSaved';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
try{
  const raw=JSON.parse(localStorage.getItem(KEY)||'[]');
  if(Array.isArray(raw))saved=raw.filter(x=>x&&Array.isArray(x.ops)&&x.ops.every(o=>Array.isArray(o)&&Number.isInteger(o[1]))).map(x=>({t:+x.t||0,why:String(x.why||''),ops:x.ops.map(o=>[o[0]?1:0,o[1]]),n:+x.n||0,keys:(Array.isArray(x.keys)?x.keys:[]).filter(Number.isInteger).slice(0,14),h:+x.h||0,hr:+x.hr||0})).slice(0,20)
}catch(e){saved=[]}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(saved))}catch(e){}}
function makeSnap(why){if(!avl.n)return null;return{t:Date.now(),why,ops:ops.slice(),n:avl.n,keys:inorder(avl).map(x=>x.k).slice(0,14),h:avl.height(),hr:rb.height()}}
function pushSnap(s){if(!s)return;if(saved[0]&&JSON.stringify(saved[0].ops)===JSON.stringify(s.ops))return;saved.unshift(s);if(saved.length>20)saved.length=20;persist();renderSaved()}
function saveSnap(why){pushSnap(makeSnap(why))}
function renderSaved(){
  const el=$('saved');
  if(!saved.length){el.innerHTML='<p class="sub" style="margin:0">Nothing saved yet. When you clear a tree, replace it with a new one, or delete every key, the old tree is saved here and you can restore it.</p>';return}
  el.innerHTML=saved.map((s,i)=>`<div class="snap"><div><b>${s.n} node(s)</b> · ${esc(s.why)}<br><span class="list">${s.keys.join(' ')}${s.n>s.keys.length?' …':''}</span><br><small>Saved ${new Date(s.t).toLocaleString()} · AVL height ${s.h} · Red-Black height ${s.hr}</small></div><div class="row"><button class="alt" data-r="${i}">Restore</button><button class="alt" data-x="${i}">Remove</button></div></div>`).join('')+'<div style="margin-top:10px"><button class="alt" id="clrSaved">Remove all saved trees</button></div>'}
function restore(i){
  const s=saved[i];if(!s)return;
  saveSnap('Replaced by a restored tree');
  avl=new AVL();rb=new RB();ops=[];logs.length=0;
  for(const [f,k] of s.ops){
    if(f){if(avl.ins(k)&&rb.ins(k))ops.push([1,k])}
    else if(avl.del(k)&&rb.del(k))ops.push([0,k])}
  hl=[];refresh();
  say(`Restored a saved tree with ${avl.n} node(s).`,true);note('Restored a saved tree')}
$('saved').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.id==='clrSaved'){saved=[];persist();renderSaved();return}
  if(b.dataset.r!==undefined)restore(+b.dataset.r);
  else if(b.dataset.x!==undefined){saved.splice(+b.dataset.x,1);persist();renderSaved()}};
const logs=[];
function note(t){logs.unshift(t);if(logs.length>8)logs.pop();$('log').innerHTML=logs.map(x=>`<li>${x}</li>`).join('')}
function say(t,good){const m=$('msg');m.textContent=t;m.className='msg '+(good?'ok':'bad')}
function refresh(){
  draw(avl,'avl',$('avlC'),$('avlS'),$('avlL'),hl);draw(rb,'rb',$('rbC'),$('rbS'),$('rbL'),hl);renderSort();
  const va=avl.valid(),vr=rb.valid(),minH=avl.n?Math.ceil(Math.log2(avl.n+1)):0;
  const ck=v=>v?'<b class="ok">Valid ✓</b>':'<b class="bad">Invalid ✗</b>';
  $('cmp').innerHTML=`<table><tr><th>Measure</th><th>AVL</th><th>Red-Black</th></tr>
  <tr><td>Nodes</td><td>${avl.n}</td><td>${rb.n}</td></tr>
  <tr><td>Height (best possible ${minH})</td><td>${avl.height()}</td><td>${rb.height()}</td></tr>
  <tr><td>Total rotations</td><td>${avl.rot}</td><td>${rb.rot}</td></tr>
  <tr><td>Black height</td><td>—</td><td>${rb.extra()}</td></tr>
  <tr><td>Structure check</td><td>${ck(va)}</td><td>${ck(vr)}</td></tr></table>`}

function parse(txt){
  const ok=[],bad=[];
  txt.split(/[\s,;]+/).filter(Boolean).forEach(s=>{
    if(/^-?\d{1,5}$/.test(s))ok.push(Number(s)+0);else bad.push(s)});
  return{ok,bad}}

function insertKeys(keys,replace,bad){
  if(replace){saveSnap('Replaced by a new tree');avl=new AVL();rb=new RB();ops=[];logs.length=0}
  const ra=avl.rot,rr=rb.rot,dup=[],added=[];
  for(const k of keys){
    if(avl.n>=2000){break}
    const a=avl.ins(k),r=rb.ins(k);
    if(a&&r){added.push(k);ops.push([1,k])}else dup.push(k)}
  hl=added.slice(-1);
  refresh();
  const extra=(dup.length?` Skipped ${dup.length} duplicate(s): ${[...new Set(dup)].slice(0,8).join(' ')}.`:'')+(bad&&bad.length?` Ignored invalid: ${bad.slice(0,5).join(' ')}.`:'');
  say(`Inserted ${added.length} key(s).`+extra,added.length>0);
  note(`${replace?'New tree: ':'Insert: '}${added.length} key(s) · AVL +${avl.rot-ra} rotations · Red-Black +${rb.rot-rr} rotations`)}

$('ins').onclick=()=>{
  const {ok,bad}=parse($('keys').value);
  if(!ok.length){say('Enter whole numbers (up to 5 digits) separated by spaces or commas.',false);return}
  insertKeys(ok,$('mode').value==='replace',bad)};
$('keys').addEventListener('keydown',e=>{if(e.key==='Enter')$('ins').click()});

$('del').onclick=()=>{
  const {ok,bad}=parse($('keys').value);
  if(!ok.length){say('Type the keys to delete in the box above.',false);return}
  const ra=avl.rot,rr=rb.rot,gone=[],miss=[];
  const pre=makeSnap('Every key was deleted');ok.forEach(k=>{const a=avl.del(k),r=rb.del(k);if(a&&r)ops.push([0,k]);(a&&r?gone:miss).push(k)});if(!avl.n)pushSnap(pre);
  hl=[];refresh();
  say(`Deleted ${gone.length} key(s).`+(miss.length?` Not in tree: ${[...new Set(miss)].slice(0,8).join(' ')}.`:'')+(bad.length?` Ignored invalid: ${bad.slice(0,5).join(' ')}.`:''),gone.length>0);
  note(`Delete: ${gone.length} key(s) · AVL +${avl.rot-ra} rotations · Red-Black +${rb.rot-rr} rotations`)};

$('rnd').onclick=()=>{
  const c=Math.max(1,Math.min(50,parseInt($('rc').value,10)||10));$('rc').value=c;
  const set=new Set();while(set.size<c)set.add(Math.floor(Math.random()*99)+1);
  const a=[...set];$('keys').value=a.join(' ');
  insertKeys(a,$('mode').value==='replace',[])};

$('rst').onclick=()=>{const had=avl.n>0;saveSnap('Cleared');avl=new AVL();rb=new RB();ops=[];hl=[];logs.length=0;$('log').innerHTML='';say(had?'Both trees cleared. The old tree was saved below.':'Both trees cleared.',true);refresh()};

$('srch').onclick=()=>{
  const v=$('sk').value;
  if(v===''||!/^-?\d+$/.test(v)){say('Enter a whole number to search for.',false);return}
  const k=Number(v)+0,a=avl.find(k),r=rb.find(k);
  hl=a.f?[k]:[];refresh();
  say(`${k}: AVL ${a.f?'FOUND':'NOT FOUND'} in ${a.s} step(s) · Red-Black ${r.f?'FOUND':'NOT FOUND'} in ${r.s} step(s)`,a.f&&r.f);
  note(`Search ${k}: AVL ${a.s} steps, Red-Black ${r.s} steps`)};
$('sk').addEventListener('keydown',e=>{if(e.key==='Enter')$('srch').click()});

/* ================= benchmark ================= */
function bench(n,kind){
  const d=Array.from({length:n},(_,i)=>i);
  if(kind==='random')for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[d[i],d[j]]=[d[j],d[i]]}
  const q=Array.from({length:n},()=>Math.floor(Math.random()*n)),out={};
  for(const [name,T] of [['AVL',AVL],['Red-Black',RB]]){
    const t=new T();let s=performance.now();for(let i=0;i<n;i++)t.ins(d[i]);const ins=performance.now()-s;
    s=performance.now();let f=0;for(let i=0;i<n;i++)if(t.has(q[i]))f++;const sea=performance.now()-s;
    out[name]={ins,sea,h:t.height(),rot:t.rot}}
  return out}
const fmt=x=>x>=100?Math.round(x).toLocaleString():x.toFixed(x<10?2:1);
function bars(label,a,b,unit){const m=Math.max(a,b)||1;
  return`<div style="margin-top:12px"><b style="font-size:14px">${label}</b>
  <div class="bar"><span class="l">AVL</span><i style="width:${a/m*60}%;background:var(--blue)"></i>${fmt(a)} ${unit}</div>
  <div class="bar"><span class="l">Red-Black</span><i style="width:${b/m*60}%;background:var(--orange)"></i>${fmt(b)} ${unit}</div></div>`}
$('run').onclick=()=>{
  const n=Math.max(1000,Math.min(300000,parseInt($('n').value,10)||100000));$('n').value=n;
  const btn=$('run');btn.disabled=true;btn.textContent='Running…';$('res').innerHTML='';
  setTimeout(()=>{
    const r=bench(n,$('kind').value),a=r['AVL'],b=r['Red-Black'];
    $('res').innerHTML=`<div class="scroll"><table><tr><th>Tree</th><th>Insert (ms)</th><th>Search (ms)</th><th>Height</th><th>Rotations</th></tr>
      <tr><td>AVL</td><td>${fmt(a.ins)}</td><td>${fmt(a.sea)}</td><td>${a.h}</td><td>${a.rot.toLocaleString()}</td></tr>
      <tr><td>Red-Black</td><td>${fmt(b.ins)}</td><td>${fmt(b.sea)}</td><td>${b.h}</td><td>${b.rot.toLocaleString()}</td></tr></table></div>`
      +bars('Tree height',a.h,b.h,'levels')+bars('Rotations',a.rot,b.rot,'')+bars('Insert time',a.ins,b.ins,'ms')+bars('Search time',a.sea,b.sea,'ms')
      +`<div class="verdict">${a.h<=b.h?'AVL':'Red-Black'} has the shorter tree${a.h===b.h?' (tie)':''}, and ${a.rot<=b.rot?'AVL':'Red-Black'} did fewer rotations. Height and rotation counts are exact; times vary by device.</div>`;
    btn.disabled=false;btn.textContent='Run benchmark'},30)};


/* ================= sorting verdict ================= */
function analyze(){
  const last=new Map();ops.forEach(([f,k],i)=>{if(f)last.set(k,i)});
  const order=[...last.entries()].filter(([k])=>avl.has(k)).sort((a,b)=>a[1]-b[1]).map(e=>e[0]);
  const A=new AVL(),R=new RB(),rows=[];
  for(const k of order){
    const c0=A.cmp,r0=A.rot,d0=R.cmp,q0=R.rot,x0=R.rc;
    A.ins(k);R.ins(k);
    rows.push({k,ac:A.cmp-c0,ar:A.rot-r0,rcm:R.cmp-d0,rr:R.rot-q0,rcol:R.rc-x0,ah:A.height(),rh:R.height()})}
  return{order,A,R,rows}}
function avgSteps(t,keys){let s=0;keys.forEach(k=>{s+=t.find(k).s});return s/keys.length}
function pattern(o){
  let up=0;for(let i=1;i<o.length;i++)if(o[i]>o[i-1])up++;
  const r=up/(o.length-1);
  return r===1?'sorted ascending':r===0?'sorted descending':r>=.8?'mostly ascending':r<=.2?'mostly descending':'mixed / random order'}
const who=(a,b)=>a<b?'AVL':b<a?'Red-Black':'Tie';
const tag=w=>`<span class="tag ${w==='AVL'?'a':w==='Tie'?'t':'r'}">${w}</span>`;
function renderSort(){
  const el=$('sortC');if(!el)return;
  const {order,A,R,rows}=analyze();
  if(order.length<3){el.innerHTML='<p class="sub" style="margin:0">Insert at least 3 different values to see which tree sorts them better.</p>';$('cplxD').innerHTML='';return}
  const a={cmp:A.cmp,rot:A.rot,bk:A.chk,h:A.height(),avg:avgSteps(A,order)};
  const b={cmp:R.cmp,rot:R.rot,bk:R.rc,h:R.height(),avg:avgSteps(R,order)};
  a.work=a.cmp+3*a.rot+a.bk;b.work=b.cmp+3*b.rot+b.bk;
  let win=who(a.work,b.work);if(win==='Tie')win=who(a.h,b.h);
  const pat=pattern(order),sortedOut=inorder(A).map(n=>n.k),same=sortedOut.join()===inorder(R).map(n=>n.k).join();
  const crit=[['Comparisons while inserting',a.cmp,b.cmp],['Rotations',a.rot,b.rot],['Balance checks (AVL) / recolors (Red-Black)',a.bk,b.bk],['Final tree height',a.h,b.h],['Average steps to find a value',+a.avg.toFixed(2),+b.avg.toFixed(2)],['Total sorting work',a.work,b.work]];
  const W=win==='AVL'?a:b,L=win==='AVL'?b:a,why=[];
  if(W.cmp<L.cmp)why.push(`it needed fewer comparisons (${W.cmp} vs ${L.cmp}), because its tree is ${W.h<L.h?'shorter':'shaped better'}`);
  if(W.rot<L.rot)why.push(`it did fewer rotations (${W.rot} vs ${L.rot})`);
  if(W.bk<L.bk)why.push(`it did less balancing bookkeeping (${W.bk} vs ${L.bk})`);
  const diff=Math.abs(a.work-b.work),pct=Math.round(diff/Math.max(a.work,b.work)*100);
  const verdict=who(a.work,b.work)==='Tie'&&win==='Tie'?`It is a tie: both trees do exactly the same work for these ${order.length} values.`
    :`<b>${win} tree is better for these ${order.length} values</b> (${pat}): total work ${W.work} vs ${L.work}${diff?`, ${pct}% less`:''}. ${why.length?'Why: '+why.join('; ')+'.':'Both did similar work, so height broke the tie.'}`;
  const note=/ascending|descending/.test(pat)?'Sorted input is the worst case for a plain search tree, so both trees keep rotating to avoid a long chain.':pat.startsWith('mixed')?'Random order is the easy case: both trees need only a few fixes.':'Nearly sorted input forces many fixes on one side of the tree.';
  const shown=rows.slice(0,25);
  el.innerHTML=`<div class="verdict win">🏆 ${verdict}</div>
  <p class="sub" style="font-size:13px;margin:8px 0 0">${note}</p>
  <div class="scroll" style="margin-top:10px"><table><tr><th>Measure</th><th>AVL</th><th>Red-Black</th><th>Better</th></tr>
  ${crit.map((c,i)=>`<tr${i===5?' style="font-weight:700"':''}><td>${c[0]}</td><td>${c[1]}</td><td>${c[2]}</td><td>${tag(who(c[1],c[2]))}</td></tr>`).join('')}</table></div>
  ${bars('Total sorting work (lower is better)',a.work,b.work,'units')}
  <p class="sub" style="font-size:12px;margin:6px 0 0">Work = comparisons + 3 × rotations + recolors or balance checks. Counts are exact and do not depend on your device.</p>
  <div class="list" style="margin-top:10px"><b>Input order:</b> ${order.slice(0,30).join(' ')}${order.length>30?' …':''}<br><b>Sorted output:</b> ${sortedOut.slice(0,30).join(' ')}${sortedOut.length>30?' …':''} ${same?'<span class="ok">(identical in both trees ✓)</span>':'<span class="bad">(trees disagree ✗)</span>'}</div>
  <details style="margin-top:10px"><summary style="cursor:pointer;font-weight:600">Step-by-step: what each insertion cost</summary>
  <div class="scroll" style="margin-top:8px"><table><tr><th>Insert</th><th>AVL compares</th><th>AVL rotations</th><th>RB compares</th><th>RB rotations</th><th>RB recolors</th><th>AVL height</th><th>RB height</th></tr>
  ${shown.map(r=>`<tr><td><b>${r.k}</b></td><td>${r.ac}</td><td>${r.ar}</td><td>${r.rcm}</td><td>${r.rr}</td><td>${r.rcol}</td><td>${r.ah}</td><td>${r.rh}</td></tr>`).join('')}</table></div>${rows.length>25?`<p class="sub" style="font-size:12px">Showing the first 25 of ${rows.length} insertions. Totals above cover all of them.</p>`:''}</details>`;complexity(order,rows,a,b,win,crit)}

function complexity(order,rows,a,b,win,crit){
  const n=order.length,lg=Math.log2(n),nlg=n*lg;
  const bA=1.44*Math.log2(n+2)-0.328,bR=2*Math.log2(n+1),best=Math.ceil(Math.log2(n+1));
  const mA=Math.max(...rows.map(r=>r.ar)),mR=Math.max(...rows.map(r=>r.rr));
  let wa=0,wb=0,tie=0;crit.slice(0,5).forEach(c=>{const w=who(c[1],c[2]);if(w==='AVL')wa++;else if(w==='Red-Black')wb++;else tie++});
  const ok=v=>v?'<span class="ok">✓</span>':'<span class="bad">✗</span>';
  const finalTxt=win==='Tie'?'Both trees did identical work for these values.':`<b>${win} is the better tree for sorting these ${n} values.</b>`;
  $('cplxD').innerHTML=`<h4 style="margin:18px 0 6px;font-size:16px">Your values against the theory (n = ${n})</h4>
  <div class="scroll"><table><tr><th>Quantity</th><th>AVL</th><th>Red-Black</th><th>Theory says</th></tr>
  <tr><td>Comparisons while inserting</td><td>${a.cmp} (${(a.cmp/nlg).toFixed(2)} × n·log₂n)</td><td>${b.cmp} (${(b.cmp/nlg).toFixed(2)} × n·log₂n)</td><td>O(n log n), n·log₂n ≈ ${nlg.toFixed(1)}</td></tr>
  <tr><td>Final height</td><td>${a.h} ${ok(a.h<=bA)}</td><td>${b.h} ${ok(b.h<=bR)}</td><td>AVL ≤ ${bA.toFixed(1)}, Red-Black ≤ ${bR.toFixed(1)}, best possible ${best}</td></tr>
  <tr><td>Most rotations in one insert</td><td>${mA} ${ok(mA<=2)}</td><td>${mR} ${ok(mR<=2)}</td><td>at most 2 for both</td></tr>
  <tr><td>Rotations per insert (average)</td><td>${(a.rot/n).toFixed(2)}</td><td>${(b.rot/n).toFixed(2)}</td><td>O(1) amortised for both</td></tr>
  <tr><td>Average steps to find a value</td><td>${a.avg.toFixed(2)}</td><td>${b.avg.toFixed(2)}</td><td>O(log n), log₂n ≈ ${lg.toFixed(2)}</td></tr></table></div>
  <h4 style="margin:18px 0 6px;font-size:16px">Overall verdict</h4>
  <div class="verdict win">🏆 ${finalTxt}<br>Scoreboard on the 5 measured criteria: AVL wins ${wa}, Red-Black wins ${wb}, ties ${tie}. Total sorting work: AVL ${a.work} vs Red-Black ${b.work}.</div>
  <p class="sub" style="font-size:14px;margin:10px 0 0"><b>In Big-O both are the same:</b> sorting by insertion is O(n log n) in the best, average and worst case. <b>In practice they differ:</b> AVL keeps the shorter tree, so it is better when you search the sorted data often. Red-Black does less restructuring per insert and delete, so it is better when values keep changing.</p>`}

document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{
  const p=b.dataset.p,N=15;let a;
  if(p==='asc')a=Array.from({length:N},(_,i)=>i+1);
  else if(p==='desc')a=Array.from({length:N},(_,i)=>N-i);
  else if(p==='zig')a=Array.from({length:N},(_,i)=>i%2?N-(i-1)/2:1+i/2);
  else{const s=new Set();while(s.size<N)s.add(Math.floor(Math.random()*99)+1);a=[...s]}
  $('keys').value=a.join(' ');insertKeys(a,true,[])});

insertKeys([10,20,30,40,50,60,70],true,[]);
renderSaved();
say('',true);
