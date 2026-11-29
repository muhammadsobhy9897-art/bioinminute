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

function dna(){var ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 120 60');svg.setAttribute('class','dna');svg.setAttribute('aria-hidden','true');
 var g='';for(var i=0;i<12;i++){var x=6+i*9.5,y1=30+Math.sin(i*0.7)*20,y2=30-Math.sin(i*0.7)*20;g+='<line x1="'+x+'" y1="'+y1+'" x2="'+x+'" y2="'+y2+'" stroke="rgba(255,255,255,.35)" stroke-width="2"/><circle cx="'+x+'" cy="'+y1+'" r="4.2" fill="#b6f26b"/><circle cx="'+x+'" cy="'+y2+'" r="4.2" fill="#ff7ab6"/>'}
 svg.innerHTML=g;return svg}
function hero(sub){return h('div',{class:'hero'},[h('div',{class:'cells'},[h('i',{},[]),h('i',{},[]),h('i',{},[])]),dna(),h('h1',{},['BioinMinute']),h('div',{class:'by'},['🔬 MR.MOHAMED SOBHY']),sub?h('p',{class:'tag'},[sub]):h('span',{},[])])}
function pop(el){var e=['🧬','🌿','🔬','🦠','🧫','✨'];for(var i=0;i<6;i++){(function(i){var s=document.createElement('span');s.className='pop';s.textContent=e[i];s.style.setProperty('--dx',(i-2.5)*28+'px');s.style.animationDelay=(i*40)+'ms';el.appendChild(s);setTimeout(function(){if(s.parentNode)s.parentNode.removeChild(s)},1400)})(i)}}
function clear(){app.innerHTML='';window.scrollTo(0,0)}
function getQuiz(id){if(cache[id])return Promise.resolve(cache[id]);return fetch('d-'+id+'.json').then(function(r){return r.json()}).then(function(d){cache[id]=d;return d})}
var FOLDERS=[{id:'ap',title:'AP Questions',emoji:'🧬',c:'ap'},{id:'saat',title:'SAAT Questions',emoji:'🌿',c:'saat'}];
// ---------- Home
function home(){
 clear();
 var wrongKeys=Object.keys(store.wrong);
 app.appendChild(hero('Pick a chapter. Get roasted. Learn something.'));
 if(wrongKeys.length){app.appendChild(h('button',{class:'card rev',onclick:function(){review()}},[h('span',{class:'e'},['🔁']),h('span',{class:'t'},[h('b',{},['Review my mistakes']),h('small',{},[wrongKeys.length+' question'+(wrongKeys.length>1?'s':'')+' to fix'])]),h('span',{class:'badge'},[String(wrongKeys.length)])]))}
 app.appendChild(h('div',{class:'sec'},['Folders']));
 var list=h('div',{class:'list'});
 FOLDERS.forEach(function(f){
  var n=chapters.filter(function(c){return (c.folder||'ap')===f.id}).length;
  list.appendChild(h('button',{class:'card fold '+f.c,onclick:function(){folder(f.id)}},[h('span',{class:'e'},[f.emoji]),h('span',{class:'t'},[h('b',{},[f.title]),h('small',{},[n?n+' chapter'+(n>1?'s':''):'Coming soon'])]),h('span',{class:'badge'},['›'])]));
 });
 app.appendChild(list);
 var sb=h('button',{class:'btn sec2',onclick:function(){saveOffline(sb)}},['Save everything for offline use']);
 app.appendChild(sb);
 app.appendChild(h('div',{class:'tip'},['Signed in as '+sess.code+'. Your results are sent to your teacher. To install: open in Safari, tap Share, then Add to Home Screen.']));
 app.appendChild(h('button',{class:'btn sec2',onclick:logout},['Sign out']));
 app.appendChild(h('div',{class:'foot'},['🧫 Made for the students of MR.MOHAMED SOBHY']));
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
  if(!isReview){var r=store.res[z.id]||{best:0,plays:0};r.plays++;r.last=score;r.best=Math.max(r.best,score);store.res[z.id]=r;save();logAttempt(z.id,score,items.length)}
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
   save();logAnswer(it.z.id,it.i,L[k],right);
   var bs=opts.children;bs[k].className+=right?' ok':' bad';if(right)pop(bs[k]);if(!right)bs[q.correct].className+=' ok';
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
