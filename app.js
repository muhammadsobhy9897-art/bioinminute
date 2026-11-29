(function(){
'use strict';
var app=document.getElementById('app'), L='ABCD';
var KEY='bim.v1';
var store=load();
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{res:{},wrong:{}}}catch(e){return{res:{},wrong:{}}}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(store))}catch(e){}}
var chapters=[],cache={};
function h(tag,attrs,kids){var e=document.createElement(tag);for(var k in (attrs||{})){if(k==='class')e.className=attrs[k];else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),attrs[k]);else if(attrs[k]!==undefined)e.setAttribute(k,attrs[k]);}
 (kids||[]).forEach(function(c){e.appendChild(typeof c==='string'?document.createTextNode(c):c)});return e}
function clear(){app.innerHTML='';window.scrollTo(0,0)}
function getQuiz(id){if(cache[id])return Promise.resolve(cache[id]);return fetch('d-'+id+'.json').then(function(r){return r.json()}).then(function(d){cache[id]=d;return d})}
var FOLDERS=[{id:'ap',title:'AP Questions',emoji:'📘'},{id:'saat',title:'SAAT Questions',emoji:'📗'}];
// ---------- Home
function home(){
 clear();
 var wrongKeys=Object.keys(store.wrong);
 app.appendChild(h('div',{class:'top'},[h('img',{class:'logo',src:'icon-192.png',alt:''}),h('h1',{},['BioinMinute']),h('p',{class:'tag'},['Pick a chapter. Get roasted. Learn something.'])]));
 if(wrongKeys.length){app.appendChild(h('button',{class:'card rev',onclick:function(){review()}},[h('span',{class:'e'},['🔁']),h('span',{class:'t'},[h('b',{},['Review my mistakes']),h('small',{},[wrongKeys.length+' question'+(wrongKeys.length>1?'s':'')+' to fix'])]),h('span',{class:'badge'},[String(wrongKeys.length)])]))}
 app.appendChild(h('div',{class:'sec'},['Folders']));
 var list=h('div',{class:'list'});
 FOLDERS.forEach(function(f){
  var n=chapters.filter(function(c){return (c.folder||'ap')===f.id}).length;
  list.appendChild(h('button',{class:'card',onclick:function(){folder(f.id)}},[h('span',{class:'e'},[f.emoji]),h('span',{class:'t'},[h('b',{},[f.title]),h('small',{},[n?n+' chapter'+(n>1?'s':''):'Coming soon'])]),h('span',{class:'badge'},['›'])]));
 });
 app.appendChild(list);
 var sb=h('button',{class:'btn sec2',onclick:function(){saveOffline(sb)}},['Save everything for offline use']);
 app.appendChild(sb);
 app.appendChild(h('div',{class:'tip'},['Progress is saved on this phone only. To install: open in Safari, tap Share, then Add to Home Screen.']));
}
function folder(fid){
 clear();var f=FOLDERS.filter(function(x){return x.id===fid})[0];
 app.appendChild(h('div',{class:'bar'},[h('button',{class:'back',onclick:home},['← Home']),h('b',{},[f.title])]));
 var list=h('div',{class:'list'});
 var cs=chapters.filter(function(c){return (c.folder||'ap')===fid});
 cs.forEach(function(c){
  var r=store.res[c.id];
  var cnt=c.count+' questions'+(r?' · best '+r.best+'/'+c.count:'');
  list.appendChild(h('button',{class:'card',onclick:function(){start(c.id)}},[h('span',{class:'e'},[c.emoji]),h('span',{class:'t'},[h('b',{},[c.title]),h('small',{dir:'auto'},[c.sub]),h('small',{dir:'ltr'},[cnt])]),h('span',{class:'badge'},[c.dir==='rtl'?'AR':'EN'])]));
 });
 if(!cs.length)list.appendChild(h('div',{class:'card off'},[h('span',{class:'e'},['🔒']),h('span',{class:'t'},[h('b',{},['No chapters yet']),h('small',{},['Coming soon'])])]));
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
  if(!isReview){var r=store.res[z.id]||{best:0,plays:0};r.plays++;r.last=score;r.best=Math.max(r.best,score);store.res[z.id]=r;save()}
  var verdict=score===items.length?'All correct? Suspicious. Fine, well done.':score>=items.length*0.7?'Not bad. Still not saying well done.':'Go study and come back. We will be here.';
  app.appendChild(h('div',{class:'top'},[h('h1',{},['Done. Brace yourself.'])]));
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
  var st=h('div',{class:'stats'},[h('span',{},['Q '+(n+1)+'/'+items.length]),h('span',{},['Score '+score]),h('span',{},['Streak '+streak+(streak>=2?' 🔥':'')])]);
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
   save();
   var bs=opts.children;bs[k].className+=right?' ok':' bad';if(!right)bs[q.correct].className+=' ok';
   st.children[1].textContent='Score '+score;st.children[2].textContent='Streak '+streak+(streak>=2?' 🔥':'');
   res.appendChild(h('div',{class:'cap '+(right?'win':'lose'),dir:dir,lang:it.z.lang||'en'},[q.opts[k].why]));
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
fetch('chapters.json').then(function(r){return r.json()}).then(function(c){chapters=c;home()}).catch(function(){app.textContent='Could not load. Open once with internet.'});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(function(){});
})();
