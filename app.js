(function(){
'use strict';
var app=document.getElementById('app'), L='ABCD';
var KEY='bim.v1',store={res:{},wrong:{}},sess=null;
var SB='https://ifkesjfthzycbfqfqkpf.supabase.co/rest/v1/rpc/',SK='sb_publishable_FkzOkOBOBHwgUgwaS33dnA_94w3dMql';
function initStore(){KEY='bim.v1.'+sess.code;store=load()}
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{res:{},wrong:{}}}catch(e){return{res:{},wrong:{}}}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(store))}catch(e){}}
var chapters=[],cache={};
function h(tag,attrs,kids){var e=document.createElement(tag);for(var k in (attrs||{})){if(k==='class')e.className=attrs[k];else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),attrs[k]);else if(attrs[k]!==undefined)e.setAttribute(k,attrs[k]);}
 (kids||[]).forEach(function(c){e.appendChild(typeof c==='string'?document.createTextNode(c):c)});return e}

// ---------- Art
function S(m,c){var d=document.createElement('div');d.innerHTML=m;var e=d.firstChild;if(c)e.setAttribute('class',c);return e}
function mascot(mood,cls){
 var arms={cool:'<path d="M14 66c-9 1-12 10-8 15" class="arm"/><path d="M106 66c9 1 12 10 8 15" class="arm"/>',hi:'<path d="M14 66c-9 1-12 10-8 15" class="arm"/><path d="M106 60c10-6 14-16 8-24" class="arm wave"/>',win:'<path d="M15 56c-10-4-14-14-8-22" class="arm"/><path d="M105 56c10-4 14-14 8-22" class="arm"/>',lose:'<path d="M16 72c-8 4-8 12-3 16" class="arm"/><path d="M104 72c8 4 8 12 3 16" class="arm"/>'}[mood]||'';
 var face={
  cool:'<rect x="27" y="38" width="30" height="20" rx="8" fill="#14142b"/><rect x="63" y="38" width="30" height="20" rx="8" fill="#14142b"/><path d="M57 46h6" stroke="#14142b" stroke-width="4"/><path d="M32 43l9-1M68 43l9-1" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-linecap="round"/><path d="M44 78q16 11 32-3" stroke="#1c3a2a" stroke-width="4" fill="none" stroke-linecap="round"/>',
  hi:'<circle cx="45" cy="50" r="12" fill="#fff" stroke="#2b8f55" stroke-width="2.5"/><circle cx="75" cy="50" r="12" fill="#fff" stroke="#2b8f55" stroke-width="2.5"/><circle cx="47" cy="52" r="5.5" fill="#1c1c3a"/><circle cx="77" cy="52" r="5.5" fill="#1c1c3a"/><circle cx="49" cy="49.5" r="1.8" fill="#fff"/><circle cx="79" cy="49.5" r="1.8" fill="#fff"/><path d="M44 74q16 14 32 0" stroke="#1c3a2a" stroke-width="4" fill="none" stroke-linecap="round"/>',
  win:'<path d="M33 54q10-14 20 0M67 54q10-14 20 0" stroke="#1c3a2a" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M40 68q20 28 40 0z" fill="#8a1f3d" stroke="#1c3a2a" stroke-width="3" stroke-linejoin="round"/><ellipse cx="60" cy="80" rx="9" ry="5" fill="#ff7ab6"/><path d="M22 30l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#ffd166"/><path d="M100 22l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff"/>',
  lose:'<circle cx="45" cy="52" r="12" fill="#fff" stroke="#2b8f55" stroke-width="2.5"/><circle cx="75" cy="52" r="12" fill="#fff" stroke="#2b8f55" stroke-width="2.5"/><circle cx="48" cy="44" r="4.6" fill="#1c1c3a"/><circle cx="72" cy="44" r="4.6" fill="#1c1c3a"/><path d="M32 38l20 6M88 38l-20 6" stroke="#1c3a2a" stroke-width="4" stroke-linecap="round"/><path d="M46 86q14-14 28 0" stroke="#1c3a2a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M98 30c5 8 8 12 0 16-8-4-5-8 0-16z" fill="#6ad5ff" stroke="#2a8fc0" stroke-width="1.5"/>'}[mood];
 return S('<svg viewBox="0 0 120 120" aria-hidden="true"><defs><radialGradient id="hb" cx="32%" cy="26%" r="90%"><stop offset="0" stop-color="#ffb3b3"/><stop offset=".45" stop-color="#f0405c"/><stop offset="1" stop-color="#a80f2c"/></radialGradient></defs><ellipse cx="60" cy="114" rx="26" ry="4.5" fill="rgba(0,0,0,.3)"/>'+arms+'<path d="M52 30C46 10 62 2 78 10" stroke="#8a0f27" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M52 30C46 10 62 2 78 10" stroke="#ff6b81" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M72 26C82 12 94 12 100 22" stroke="#8a0f27" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M72 26C82 12 94 12 100 22" stroke="#ff8fa0" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M44 28C36 14 26 14 20 22" stroke="#1f4fa8" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M44 28C36 14 26 14 20 22" stroke="#6aa7ff" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M60 110C18 84 4 56 15 36 26 16 50 18 60 34 70 18 94 16 105 36 116 56 102 84 60 110z" fill="url(#hb)" stroke="#7d0c22" stroke-width="3.5" stroke-linejoin="round"/><path d="M26 34c4-8 12-10 20-6" stroke="#fff" stroke-opacity=".6" stroke-width="5" stroke-linecap="round" fill="none"/><circle cx="24" cy="46" r="3" fill="#fff" fill-opacity=".5"/>'+face+'</svg>','mas '+mood+' '+(cls||''))}
var ICO={
 ap:'<svg viewBox="0 0 64 64"><defs><linearGradient id="ih" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff9aa8"/><stop offset="1" stop-color="#d11d3f"/></linearGradient></defs><path d="M32 57C9 42 3 27 9 17c6-9 18-8 23 1 5-9 17-10 23-1 6 10 0 25-23 40z" fill="url(#ih)" stroke="#8a0f27" stroke-width="3" stroke-linejoin="round"/><path d="M5 34h14l5-12 8 22 5-14h22" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 saat:'<svg viewBox="0 0 64 64"><defs><linearGradient id="il" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffc2cf"/><stop offset="1" stop-color="#e5607e"/></linearGradient></defs><path d="M32 4v22" stroke="#8fd0ff" stroke-width="5" stroke-linecap="round"/><path d="M29 12C16 12 5 32 5 46c0 9 7 12 14 9 6-3 10-9 10-18z" fill="url(#il)" stroke="#b83a58" stroke-width="2.5" stroke-linejoin="round"/><path d="M35 12c13 0 24 20 24 34 0 9-7 12-14 9-6-3-10-9-10-18z" fill="url(#il)" stroke="#b83a58" stroke-width="2.5" stroke-linejoin="round"/><path d="M32 24l-8 8M32 24l8 8M20 34l-6 8M44 34l6 8" stroke="#fff" stroke-opacity=".8" stroke-width="2.5" stroke-linecap="round"/></svg>',
 mol:'<svg viewBox="0 0 64 64"><defs><linearGradient id="ig4" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd166"/><stop offset="1" stop-color="#ff7ab6"/></linearGradient></defs><path d="M32 8l20 11.5v23L32 54 12 42.5v-23z" fill="rgba(120,90,220,.12)" stroke="#6b4fd0" stroke-width="3.5" stroke-linejoin="round"/><circle cx="32" cy="8" r="7" fill="url(#ig4)"/><circle cx="52" cy="19.5" r="6" fill="#6ad5ff"/><circle cx="52" cy="42.5" r="7" fill="#b6f26b"/><circle cx="32" cy="54" r="6" fill="#ff7ab6"/><circle cx="12" cy="42.5" r="7" fill="#c39bff"/><circle cx="12" cy="19.5" r="6" fill="#ffb347"/></svg>',
 refresh:'<svg viewBox="0 0 64 64"><path d="M50 22A22 22 0 1 0 54 36" stroke="#e5484d" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M52 8v18H34z" fill="#e5484d"/></svg>',
 lock:'<svg viewBox="0 0 64 64"><rect x="14" y="28" width="36" height="28" rx="8" fill="#c9b8ff"/><path d="M22 28v-6a10 10 0 0 1 20 0v6" stroke="#c9b8ff" stroke-width="6" fill="none"/><circle cx="32" cy="42" r="4" fill="#4a2f8f"/></svg>',
 scope:'<svg viewBox="0 0 64 64"><path d="M26 6l8 3-5 14-8-3z" fill="#0b2a24"/><path d="M22 24l10 4M18 38a16 16 0 0 0 26 8" stroke="#0b2a24" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="12" y="50" width="38" height="7" rx="3" fill="#0b2a24"/><circle cx="30" cy="40" r="6" fill="#0b2a24"/></svg>',
 flame:'<svg viewBox="0 0 64 64"><path d="M32 4c4 14 20 20 20 38a20 20 0 0 1-40 0c0-8 4-12 8-16 0 6 3 8 6 8 0-12 2-20 6-30z" fill="#ff8a3d"/><path d="M32 30c3 7 10 10 10 18a10 10 0 0 1-20 0c0-5 4-7 6-12z" fill="#ffd166"/></svg>'
};
function icon(k,c){return S(ICO[k],'ico '+(c||''))}
function scene(){
 var rbc='';for(var i=0;i<9;i++){var x=30+i*43,y=60+((i*137)%700),r=10+(i%3)*4;rbc+='<g class="rbc" style="animation-duration:'+(14+i%4*4)+'s;animation-delay:-'+(i*2.1)+'s" transform="translate('+x+' '+y+')"><ellipse rx="'+r+'" ry="'+(r*.8)+'" fill="#e5324f" fill-opacity=".55"/><ellipse rx="'+(r*.45)+'" ry="'+(r*.35)+'" fill="#7d0c22" fill-opacity=".35"/></g>'}
 var m='<svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="sg" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#3a0f3f"/><stop offset=".5" stop-color="#17143f"/><stop offset="1" stop-color="#062c3f"/></linearGradient><radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ff5d8f" stop-opacity=".5"/><stop offset="1" stop-color="#ff5d8f" stop-opacity="0"/></radialGradient><radialGradient id="glow2" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#5de0ff" stop-opacity=".4"/><stop offset="1" stop-color="#5de0ff" stop-opacity="0"/></radialGradient><radialGradient id="hh" cx="32%" cy="26%" r="90%"><stop offset="0" stop-color="#ff9aa8"/><stop offset=".5" stop-color="#e5324f"/><stop offset="1" stop-color="#8a0f27"/></radialGradient><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb3c4"/><stop offset="1" stop-color="#d9456a"/></linearGradient><radialGradient id="bg2" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="#ffd0f0"/><stop offset="1" stop-color="#c06bd8"/></radialGradient></defs><rect width="400" height="800" fill="url(#sg)"/><circle cx="95" cy="150" r="190" fill="url(#glow)"/><circle cx="320" cy="470" r="190" fill="url(#glow2)"/><circle cx="130" cy="700" r="170" fill="url(#glow)" opacity=".7"/>'
 +'<path class="ecg" d="M-20 70h70l14-34 22 70 18-52 12 16h60l14-34 22 70 18-52 12 16h60l14-34 22 70 18-52 12 16h70" stroke="#ff7a9a" stroke-width="3" fill="none" stroke-opacity=".55" stroke-linejoin="round"/>'
 +'<g transform="translate(92 190)"><g class="beat"><path d="M0 70C-48 40-62 6-48-14-34-34-8-30 0-8 8-30 34-34 48-14 62 6 48 40 0 70z" transform="translate(0 -20) scale(1.5)" fill="url(#hh)" stroke="#ffd0d8" stroke-opacity=".5" stroke-width="2"/><path d="M-12-50C-18-76 6-86 26-72M20-54C34-76 54-72 60-56" stroke="#ff6b81" stroke-width="14" fill="none" stroke-linecap="round" stroke-opacity=".9"/><path d="M-44-52C-62-70-78-66-82-52" stroke="#5aa0ff" stroke-width="13" fill="none" stroke-linecap="round" stroke-opacity=".9"/><path d="M-30-46c8-12 22-14 32-6" stroke="#fff" stroke-opacity=".5" stroke-width="7" stroke-linecap="round" fill="none"/></g></g>'
 +'<g transform="translate(290 420)"><g class="glowb"><path d="M0-60C-45-76-96-48-90-4-120 6-126 54-92 70-96 106-52 124-24 104-10 124 18 124 30 104 62 124 106 106 100 70 134 54 128 6 98-4 104-48 58-76 36-84 14-76 0-60z" transform="scale(.62)" fill="url(#bg2)" fill-opacity=".85" stroke="#ffeaff" stroke-opacity=".6" stroke-width="3"/><path d="M-5-38C-20-20 0-8-12 8M18-40c12 14-4 26 6 40M-44-6c18-2 28 10 44 4M10 20c14-6 30-2 40 12M-40 28c14 4 24-2 30-12M-10 40c8-6 18-4 24 4" stroke="#8d3fa8" stroke-width="3" fill="none" stroke-linecap="round" stroke-opacity=".7"/><circle class="syn" cx="-22" cy="-6" r="4" fill="#fff"/><circle class="syn s2" cx="26" cy="14" r="4" fill="#7cffd0"/><circle class="syn s3" cx="2" cy="30" r="3.5" fill="#ffd166"/></g></g>'
 +'<g transform="translate(140 640)"><g class="breathe"><path d="M-8-60v50M-8-10l-44 34M-8-10l34 34" stroke="#8fd0ff" stroke-width="8" fill="none" stroke-linecap="round" stroke-opacity=".8"/><path d="M-16-40C-60-40-104 6-108 70c-3 40 22 52 56 38 22-9 36-30 36-70z" fill="url(#lg)" fill-opacity=".8" stroke="#ffd0dc" stroke-opacity=".6" stroke-width="3"/><path d="M0-40c44 0 88 46 92 110 3 40-22 52-56 38C14 99 0 78 0 38z" fill="url(#lg)" fill-opacity=".8" stroke="#ffd0dc" stroke-opacity=".6" stroke-width="3"/><path d="M-60 30l22-24M-70 60l30-10M50 28l-20-22M60 62l-26-8" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/></g></g>'
 +'<g>'+rbc+'</g></svg>';
 return S(m,'scene')}
function confetti(el){
 var r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,cols=['#b6f26b','#ff7ab6','#ffd166','#6ad5ff','#c39bff','#ff8a3d','#fff'],sh=['ring','leaf','dia','star','dot'];
 for(var i=0;i<34;i++){(function(i){var p=document.createElement('i');p.className='cf '+sh[i%5];var a=Math.random()*Math.PI*2,d=70+Math.random()*150;p.style.cssText='left:'+cx+'px;top:'+cy+'px;--c:'+cols[i%7]+';--dx:'+Math.cos(a)*d+'px;--dy:'+(Math.sin(a)*d-60)+'px;--r:'+(Math.random()*720-360)+'deg;animation-delay:'+(i*8)+'ms';document.body.appendChild(p);setTimeout(function(){if(p.parentNode)p.parentNode.removeChild(p)},1700)})(i)}
 var f=document.createElement('div');f.className='flash ok';document.body.appendChild(f);setTimeout(function(){f.remove()},700)}
function bad(){var f=document.createElement('div');f.className='flash no';document.body.appendChild(f);setTimeout(function(){f.remove()},700)}
function hero(sub){return h('div',{class:'hero'},[h('div',{class:'ring r1'},[]),h('div',{class:'ring r2'},[]),mascot('cool','hm'),h('h1',{},['BioinMinute']),h('div',{class:'by'},[icon('scope','sc'),h('span',{},['MR.MOHAMED SOBHY'])]),sub?h('p',{class:'tag'},[sub]):h('span',{},[])])}
function clear(){app.innerHTML='';window.scrollTo(0,0)}
function getQuiz(id){if(cache[id])return Promise.resolve(cache[id]);return fetch('d-'+id+'.json').then(function(r){return r.json()}).then(function(d){cache[id]=d;return d})}
var FOLDERS=[{id:'ap',title:'AP Questions',emoji:'🧬',c:'ap'},{id:'saat',title:'SAAT Questions',emoji:'🌿',c:'saat'}];
// ---------- Home
function home(){
 clear();
 var wrongKeys=Object.keys(store.wrong);
 app.appendChild(hero('Pick a chapter. Get roasted. Learn something.'));
 if(wrongKeys.length){app.appendChild(h('button',{class:'card rev',onclick:function(){review()}},[h('span',{class:'e'},[icon('refresh')]),h('span',{class:'t'},[h('b',{},['Review my mistakes']),h('small',{},[wrongKeys.length+' question'+(wrongKeys.length>1?'s':'')+' to fix'])]),h('span',{class:'badge'},[String(wrongKeys.length)])]))}
 app.appendChild(h('div',{class:'sec'},['Folders']));
 var list=h('div',{class:'list'});
 FOLDERS.forEach(function(f){
  var n=chapters.filter(function(c){return (c.folder||'ap')===f.id}).length;
  list.appendChild(h('button',{class:'card fold '+f.c,onclick:function(){folder(f.id)}},[h('span',{class:'e'},[icon(f.c)]),h('span',{class:'t'},[h('b',{},[f.title]),h('small',{},[n?n+' chapter'+(n>1?'s':''):'Coming soon'])]),h('span',{class:'badge'},['›'])]));
 });
 app.appendChild(list);
 var sb=h('button',{class:'btn sec2',onclick:function(){saveOffline(sb)}},['Save everything for offline use']);
 app.appendChild(sb);
 app.appendChild(h('div',{class:'tip'},['Signed in as '+sess.code+'. Your results are sent to your teacher. To install: open in Safari, tap Share, then Add to Home Screen.']));
 app.appendChild(h('button',{class:'btn sec2',onclick:logout},['Sign out']));
 app.appendChild(h('div',{class:'foot'},['Made for the students of MR.MOHAMED SOBHY']));
}
function folder(fid){
 clear();var f=FOLDERS.filter(function(x){return x.id===fid})[0];
 app.appendChild(h('div',{class:'bar'},[h('button',{class:'back',onclick:home},['← Home']),h('b',{},[f.title])]));
 var list=h('div',{class:'list'});
 var cs=chapters.filter(function(c){return (c.folder||'ap')===fid});
 cs.forEach(function(c){
  var r=store.res[c.id];
  var cnt=c.count+' questions'+(r?' · best '+r.best+'/'+c.count:'');
  list.appendChild(h('button',{class:'card',onclick:function(){start(c.id)}},[h('span',{class:'e'},[icon('mol')]),h('span',{class:'t'},[h('b',{},[c.title]),h('small',{dir:'auto'},[c.sub]),h('small',{dir:'ltr'},[cnt])]),h('span',{class:'badge'},[c.dir==='rtl'?'AR':'EN'])]));
 });
 if(!cs.length)list.appendChild(h('div',{class:'card off'},[h('span',{class:'e'},[icon('lock')]),h('span',{class:'t'},[h('b',{},['No chapters yet']),h('small',{},['Coming soon'])])]));
 app.appendChild(list);
}
function saveOffline(btn){
 if(!('caches' in window)){btn.textContent='Offline not supported here';return}
 btn.disabled=true;var urls=[];
 Promise.all(chapters.map(function(c){return getQuiz(c.id)})).then(function(qs){
  qs.forEach(function(z){z.questions.forEach(function(q){q.figs.forEach(function(f){urls.push(f)});q.opts.forEach(function(o){urls.push(o.audio);if(o.img)urls.push(o.img)})})});
  var done=0;return caches.open('bim-media-v1').then(function(c){
   var i=0;function next(){if(i>=urls.length)return;var u=urls[i++];return c.match(u).then(function(m){return m||fetch(u).then(function(r){if(r.ok)return c.put(u,r)})}).catch(function(){}).then(function(){done++;btn.textContent='Saving… '+Math.round(done/urls.length*100)+'%';return next()})}
   return Promise.all([next(),next(),next(),next()]);});
 }).then(function(){btn.textContent='Saved. Works offline now ✓';btn.disabled=false}).catch(function(){btn.textContent='Could not save. Try again online.';btn.disabled=false});
}
// ---------- Quiz
function start(id){getQuiz(id).then(function(z){run(z,z.questions.map(function(q,i){return{z:z,i:i,q:q}}),false)})}
function review(){
 var keys=Object.keys(store.wrong);
 Promise.all(chapters.map(function(c){return getQuiz(c.id)})).then(function(zs){
  var items=[];keys.forEach(function(k){var p=k.split(':'),z=zs.filter(function(x){return x.id===p[0]})[0];if(z&&z.questions[+p[1]])items.push({z:z,i:+p[1],q:z.questions[+p[1]]})});
  if(!items.length){home();return}
  run({id:'review',title:'Mistakes review',dir:'ltr'},items,true);
 });
}
var clipCache={};
function getClip(au){if(clipCache[au])return Promise.resolve(clipCache[au]);return fetch(au).then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.arrayBuffer()}).then(function(b){if(!b.byteLength)throw new Error('empty');var u=URL.createObjectURL(new Blob([b],{type:'audio/mp4'}));clipCache[au]=u;return u})}
function run(z,items,isReview){
 items.slice(0,2).forEach(function(it){it.q.opts.forEach(function(o){getClip(o.audio).catch(function(){})})});
 var n=0,score=0,streak=0,best=0,voice=true;
 function finish(){
  clear();
  if(!isReview){var r=store.res[z.id]||{best:0,plays:0};r.plays++;r.last=score;r.best=Math.max(r.best,score);store.res[z.id]=r;save();logAttempt(z.id,score,items.length)}
  var verdict=score===items.length?'All correct? Suspicious. Fine, well done.':score>=items.length*0.7?'Not bad. Still not saying well done.':'Go study and come back. We will be here.';
  app.appendChild(h('div',{class:'top'},[mascot(score>=items.length*0.7?'win':'lose','fin'),h('h1',{class:'done'},['Done. Brace yourself.'])]));if(score>=items.length*0.7)setTimeout(function(){confetti(document.querySelector('.big')||document.body)},300);
  app.appendChild(h('div',{class:'big'},[score+' / '+items.length]));
  app.appendChild(h('p',{class:'center'},['Best streak: '+best]));
  app.appendChild(h('div',{class:'cap win',dir:'ltr'},[verdict]));
  var left=Object.keys(store.wrong).length;
  if(left)app.appendChild(h('button',{class:'btn',onclick:review},['Review my mistakes ('+left+')']));
  if(!isReview)app.appendChild(h('button',{class:'btn sec2',onclick:function(){run(z,items,false)}},['Try again, if you dare']));
  app.appendChild(h('button',{class:'btn sec2',onclick:home},['Back to chapters']));
 }
 function show(){
  var it=items[n],q=it.q,dir=it.z.dir,picked=null;clear();
  app.appendChild(h('div',{class:'bar'},[h('button',{class:'back',onclick:home},['← Home']),h('b',{},[(isReview?'Mistakes review':it.z.title+' · '+it.z.sub).slice(0,60)])]));
  var st=h('div',{class:'stats'},[h('span',{},['Q '+(n+1)+'/'+items.length]),h('span',{},['Score '+score]),h('span',{class:streak>=2?'hot':''},['Streak '+streak])]);
  app.appendChild(st);
  app.appendChild(h('div',{class:'prog'},[h('div',{style:'width:'+(n/items.length*100)+'%'})]));
  app.appendChild(h('div',{class:'q',dir:'ltr'},[q.q]));
  q.figs.forEach(function(f){app.appendChild(h('img',{class:'fig',src:f,alt:'Figure for the question'}))});
  var opts=h('div',{class:'opts'}),res=h('div',{});
  q.opts.forEach(function(o,k){
   var kids=[h('b',{},[L[k]+'.'])];if(o.img)kids.push(h('img',{src:o.img,alt:'Option '+L[k]}));if(o.text)kids.push(h('span',{},[o.text]));
   opts.appendChild(h('button',{class:'opt',dir:'ltr',onclick:function(){if(picked!==null)return;picked=k;choose(k)}},kids))});
  app.appendChild(opts);app.appendChild(res);
  function choose(k){
   var key=it.z.id+':'+it.i,right=k===q.correct;
   if(right){score++;streak++;best=Math.max(best,streak);delete store.wrong[key]}else{streak=0;store.wrong[key]=1}
   save();logAnswer(it.z.id,it.i,L[k],right);
   var bs=opts.children;bs[k].className+=right?' ok':' bad';if(right)confetti(bs[k]);else bad();if(!right)bs[q.correct].className+=' ok';
   st.children[1].textContent='Score '+score;st.children[2].textContent='Streak '+streak;st.children[2].className=streak>=2?'hot':'';
   res.appendChild(h('div',{class:'fb '+(right?'win':'lose')},[mascot(right?'win':'lose','fbm'),h('div',{class:'cap '+(right?'win':'lose'),dir:dir,lang:it.z.lang||'en'},[q.opts[k].why])]));
   if(!right)res.appendChild(h('p',{dir:'ltr'},['Right answer: '+L[q.correct]+(q.opts[q.correct].text?'. '+q.opts[q.correct].text:'')]));
   res.appendChild(h('button',{class:'btn',onclick:function(){n++;if(n>=items.length)finish();else show()}},[n+1>=items.length?'See final score':'Next']));
   var vb=h('button',{class:'btn sec2',onclick:function(){voice=!voice;vb.textContent=voice?'Voice on':'Voice off';if(!voice){var au=holder.querySelector('audio');if(au)au.pause()}}},[voice?'Voice on':'Voice off']);
   var holder=h('div',{});res.appendChild(vb);res.appendChild(holder);
   function mount(tryPlay,direct){
    holder.innerHTML='';
    var au=q.opts[k].audio;
    var a=h('audio',{controls:'',playsinline:'',preload:'auto'});
    var shown=false;
    a.addEventListener('error',function(){var e=a.error;if(!direct){mount(false,true);return}holder.appendChild(h('p',{class:'center'},['Sound error'+(e?' (code '+e.code+')':'')+'. Tap play again or reopen the app.']))});
    holder.appendChild(a);
    var go=function(u){a.src=u;if(tryPlay&&voice){var p=a.play();if(p&&p.catch)p.catch(function(){})}};
    if(direct){go(au);return}
    if(clipCache[au]){go(clipCache[au]);return}
    var note=h('p',{class:'center'},['Loading voice…']);holder.insertBefore(note,a);
    getClip(au).then(function(u){if(note.parentNode)note.parentNode.removeChild(note);go(u)}).catch(function(){if(note.parentNode)note.parentNode.removeChild(note);mount(false,true)});
   }
   mount(true);
   res.scrollIntoView({behavior:'smooth',block:'nearest'});
  }
 }
 show();
}
// ---------- Backend
function rpc(fn,args){return fetch(SB+fn,{method:'POST',headers:{apikey:SK,'content-type':'application/json'},body:JSON.stringify(args||{})}).then(function(r){return r.text().then(function(t){var d;try{d=JSON.parse(t)}catch(e){d=t}if(!r.ok){var m=(d&&d.message)||'error';var e=new Error(m);e.http=r.status;throw e}return d})})}
function qpush(fn,args){try{var q=JSON.parse(localStorage.getItem('bim.q')||'[]');q.push([fn,args]);localStorage.setItem('bim.q',JSON.stringify(q.slice(-500)))}catch(e){}}
function qflush(){if(!sess||sess.admin)return;var q;try{q=JSON.parse(localStorage.getItem('bim.q')||'[]')}catch(e){q=[]}if(!q.length)return;localStorage.setItem('bim.q','[]');q.forEach(function(it){it[1].p_token=sess.token;rpc(it[0],it[1]).catch(function(e){if(!e.http)qpush(it[0],it[1])})})}
function logAnswer(ch,qi,chosen,ok){if(!sess||sess.admin)return;var a={p_token:sess.token,p_chapter:ch,p_q:qi,p_chosen:chosen,p_correct:ok};rpc('bim_log_answer',a).catch(function(e){if(!e.http)qpush('bim_log_answer',a)})}
function logAttempt(ch,sc,tot){if(!sess||sess.admin)return;var a={p_token:sess.token,p_chapter:ch,p_score:sc,p_total:tot};rpc('bim_log_attempt',a).catch(function(e){if(!e.http)qpush('bim_log_attempt',a)})}
function logout(){localStorage.removeItem('bim.sess');sess=null;login()}
function setSess(d){sess={token:d.token,code:d.code,admin:!!d.admin};localStorage.setItem('bim.sess',JSON.stringify(sess))}
function msg(e){return e.http===400||e.http===401||e.http===403||/wrong|tries|session|disabled|admin|already|short/.test(e.message)?(/tries/.test(e.message)?'Too many wrong tries. Wait 10 minutes.':/short/.test(e.message)?'Password must be at least 8 characters.':/disabled/.test(e.message)?'This account is disabled. Ask your teacher.':/already/.test(e.message)?'Admin is already set up.':'Wrong code or password.'):'No internet or server problem. Try again.'}
// ---------- Login
function login(isAdmin){
 clear();
 var err=h('p',{class:'center err'});
 var code=h('input',{class:'inp',placeholder:isAdmin?'ADMIN':'Your code (example S01)',autocapitalize:'characters',autocomplete:'username',value:isAdmin?'ADMIN':''});
 var pw=h('input',{class:'inp',type:'password',placeholder:'Password',autocomplete:'current-password'});
 var go=h('button',{class:'btn',onclick:function(){
  err.textContent='';go.disabled=true;
  rpc('bim_login',{p_code:code.value,p_pw:pw.value}).then(function(d){setSess(d);boot()}).catch(function(e){go.disabled=false;err.textContent=msg(e)})}},['Sign in']);
 pw.addEventListener('keydown',function(e){if(e.key==='Enter')go.click()});
 app.appendChild(hero(isAdmin?'Teacher sign in':'Sign in with the code your teacher gave you.'));
 app.appendChild(h('div',{class:'form'},[code,pw,go,err]));
 if(isAdmin){
  rpc('bim_admin_exists').then(function(ex){if(ex===false){app.appendChild(h('div',{class:'sec'},['First time: create the teacher password']));var np=h('input',{class:'inp',type:'password',placeholder:'New teacher password (8+ characters)',autocomplete:'new-password'});var b=h('button',{class:'btn sec2',onclick:function(){err.textContent='';rpc('bim_admin_init',{p_pw:np.value}).then(function(d){setSess(d);boot()}).catch(function(e){err.textContent=msg(e)})}},['Create teacher password']);app.appendChild(h('div',{class:'form'},[np,b]))}}).catch(function(){});
  app.appendChild(h('button',{class:'btn sec2',onclick:function(){login(false)}},['← Student sign in']));
 }else app.appendChild(h('button',{class:'linkb',onclick:function(){login(true)}},['Teacher']));
}
// ---------- Admin
var CH={};
function genPw(){var c='abcdefghjkmnpqrstuvwxyz23456789',o='',a=new Uint8Array(6);crypto.getRandomValues(a);for(var i=0;i<6;i++)o+=c[a[i]%c.length];return o}
function ago(t){if(!t)return '-';var m=Math.round((Date.now()-new Date(t))/60000);return m<60?m+'m':m<1440?Math.round(m/60)+'h':Math.round(m/1440)+'d'}
function adminCall(fn,a){a=a||{};a.p_token=sess.token;return rpc(fn,a)}
function admin(note,creds){
 clear();
 app.appendChild(hero('Teacher panel · students and results'));
 if(note)app.appendChild(h('div',{class:'cap win',dir:'ltr'},[note]));
 var box=h('div',{});app.appendChild(box);box.appendChild(h('p',{class:'center'},['Loading…']));
 Promise.all([adminCall('bim_admin_list'),adminCall('bim_admin_missed'),Promise.all(chapters.map(function(c){return getQuiz(c.id)}))]).then(function(r){
  var st=r[0],missed=r[1];r[2].forEach(function(z){CH[z.id]=z});box.innerHTML='';
  if(creds&&creds.length){
   var txt=creds.map(function(c){return c[0]+'  '+c[1]}).join('\n');
   box.appendChild(h('div',{class:'sec'},['New logins (shown once, copy them now)']));
   box.appendChild(h('pre',{class:'creds'},[txt]));
   var cp=h('button',{class:'btn',onclick:function(){var done=function(){cp.textContent='Copied ✓'};if(navigator.clipboard)navigator.clipboard.writeText(txt).then(done,function(){});else done()}},['Copy all']);box.appendChild(cp);
  }
  box.appendChild(h('div',{class:'sec'},['Add students']));
  var n=h('input',{class:'inp',type:'number',min:'1',max:'100',value:'5'});
  var ab=h('button',{class:'btn',onclick:function(){
   var k=Math.max(1,Math.min(100,+n.value||0)),mx=0;st.forEach(function(s){var m=/^S(\d+)$/.exec(s.code);if(m)mx=Math.max(mx,+m[1])});
   var codes=[],pws=[],cr=[];for(var i=1;i<=k;i++){var c='S'+String(mx+i).padStart(2,'0');var p=genPw();codes.push(c);pws.push(p);cr.push([c,p])}
   ab.disabled=true;adminCall('bim_admin_add',{p_codes:codes,p_pws:pws}).then(function(){admin('Added '+k+' students.',cr)}).catch(function(e){ab.disabled=false;alert(msg(e))})}},['Create students (S01, S02…)']);
  box.appendChild(h('div',{class:'form'},[n,ab]));
  box.appendChild(h('div',{class:'sec'},['Students ('+st.length+')']));
  if(!st.length)box.appendChild(h('p',{class:'center'},['No students yet.']));
  st.forEach(function(s){
   var acc=s.answered?Math.round(100*s.right_n/s.answered)+'%':'-';
   var row=h('div',{class:'srow'+(s.active?'':' off')},[h('div',{class:'sh'},[h('b',{},[s.code+(s.active?'':' (disabled)')]),h('span',{},['best '+(s.best_pct==null?'-':s.best_pct+'%')+' · acc '+acc+' · '+s.answered+' answers · last '+ago(s.last_active||s.last_login)])])]);
   var acts=h('div',{class:'acts'});
   acts.appendChild(h('button',{class:'mini',onclick:function(){var p=genPw();adminCall('bim_admin_reset',{p_code:s.code,p_pw:p}).then(function(){admin('New password for '+s.code+' (shown once).',[[s.code,p]])}).catch(function(e){alert(msg(e))})}},['Reset password']));
   acts.appendChild(h('button',{class:'mini',onclick:function(){adminCall('bim_admin_active',{p_code:s.code,p_active:!s.active}).then(function(){admin()})}},[s.active?'Disable':'Enable']));
   acts.appendChild(h('button',{class:'mini',onclick:function(){if(confirm('Delete '+s.code+' and all their results? This cannot be undone.'))adminCall('bim_admin_delete',{p_code:s.code}).then(function(){admin()})}},['Delete']));
   acts.appendChild(h('button',{class:'mini',onclick:function(){adminCall('bim_admin_student',{p_code:s.code}).then(function(a){var t=a.length?a.map(function(x){return x.chapter+' '+x.score+'/'+x.total+' ('+ago(x.ts)+')'}).join('\n'):'No finished quizzes yet.';alert(s.code+'\n'+t)})}},['Attempts']));
   row.appendChild(acts);box.appendChild(row);
  });
  box.appendChild(h('div',{class:'sec'},['Most missed questions']));
  if(!missed.length)box.appendChild(h('p',{class:'center'},['No answers yet.']));
  missed.slice(0,10).forEach(function(m){var z=CH[m.chapter],q=z&&z.questions[m.q];box.appendChild(h('div',{class:'srow'},[h('div',{class:'sh'},[h('b',{},[m.wrong_pct+'% wrong ('+m.wrong_n+'/'+m.n+') · '+m.chapter+' Q'+(m.q+1)]),h('span',{dir:'ltr'},[q?q.q.slice(0,140):''])])]))});
  box.appendChild(h('div',{class:'sec'},['Account']));
  var np=h('input',{class:'inp',type:'password',placeholder:'New teacher password (8+)',autocomplete:'new-password'});
  box.appendChild(h('div',{class:'form'},[np,h('button',{class:'btn sec2',onclick:function(){adminCall('bim_admin_set_pw',{p_pw:np.value}).then(function(){admin('Teacher password changed.')}).catch(function(e){alert(msg(e))})}},['Change teacher password'])]));
  box.appendChild(h('button',{class:'btn sec2',onclick:logout},['Sign out']));
 }).catch(function(e){if(e.http&&/session|admin/.test(e.message)){logout()}else box.textContent='Could not load. '+e.message});
}
// ---------- Boot
function boot(){
 if(!document.querySelector('.scene'))document.body.insertBefore(scene(),document.body.firstChild);
 try{sess=JSON.parse(localStorage.getItem('bim.sess'))}catch(e){sess=null}
 if(!sess||!sess.token){login();return}
 var go=function(){
  if(sess.admin){fetch('chapters.json').then(function(r){return r.json()}).then(function(c){chapters=c;admin()}).catch(function(){chapters=[];admin()});return}
  initStore();
  fetch('chapters.json').then(function(r){return r.json()}).then(function(c){chapters=c;home();qflush()}).catch(function(){app.textContent='Could not load. Open once with internet.'});
 };
 rpc('bim_check',{p_token:sess.token}).then(go).catch(function(e){if(e.http){localStorage.removeItem('bim.sess');sess=null;login();if(/disabled/.test(e.message))app.appendChild(h('p',{class:'center err'},['This account is disabled. Ask your teacher.']))}else go()});
}
boot();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(function(){});
})();
