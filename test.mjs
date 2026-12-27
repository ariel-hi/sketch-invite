import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const page=readFileSync('index.html','utf8');
const code=page.split('<script>')[1].split('</script>')[0];
const ids=[...page.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
assert.equal(ids.length,new Set(ids).size);
assert(!/fetch\(|localStorage|sessionStorage|XMLHttpRequest|sendBeacon|mockCopy|dataset\.copy/.test(code));
const slots={'America/Los_Angeles':'2027-01-16T14:00','Asia/Tokyo':'2027-01-17T07:00','America/Sao_Paulo':'2027-01-16T19:00','Asia/Kathmandu':'2027-01-17T03:45','UTC':'2027-01-16T22:00'};
for (const [tz,v] of Object.entries(slots)){
 process.env.TZ=tz;
 const $=Object.fromEntries(ids.map(k=>[k,{setAttribute(k,v){this[k]=v},validity:{valid:true},value:'',select(){this.selected=true},focus(){this.focused=true}}]));
 $.lang.value='en';$.minutes.value='120';
 const app={Intl, setInterval(fn){app.tick=fn;return 1},location:{hash:'#team'},window:{addEventListener(type,action){this[type]=action}},document:{documentElement:{},getElementById:k=>$[k],querySelector:()=>({}),querySelectorAll:()=>[$.title,$.note,$.minutes,$.when]},navigator:{clipboard:{writeText:async t=>app.copied=t}}};
 $.out.focus=()=>{$.out.focused=true};
 vm.runInNewContext(code,app);
 assert($.copy.disabled&&$.details.hidden&&!$.slot.hidden);
 $.example.onclick();assert($.when.focused);assert.equal(new Date($.when.value).getDay(),6);
 $.when.value=v;$.when.oninput();
 for(const lang of ['en','es','pt']){
  $.lang.value=lang;$.lang.onchange();
  assert.equal($.copy.disabled,false);
  assert(!$.ticket.hidden&&$.raw.hidden===false);
  assert(!$.teamLine.hidden&&$.eventLines.hidden);
  assert(!$.teamLine.textContent.includes('<t:'));
  const before=$.out.value;
  $.camera.value='Asia/Tokyo';$.camera.onchange();
  assert.equal($.out.value,before);
  if(lang==='en'){
   assert.match($.teamLine.textContent,/Sunday, January 17, 2027/);
   assert.match($.teamLine.textContent,/7:00/);
   assert.match($.teamLine.textContent,/9:00/);
  }
  $.camera.value='';$.camera.onchange();
  assert($.zone.textContent.includes(new Intl.DateTimeFormat('en',{timeZone:tz}).resolvedOptions().timeZone));
  assert($.out.value.includes('<t:1800136800:F>')&&$.out.value.includes('<t:1800144000:F>'));
  assert($.more.href.startsWith('https://copysprig.com/'));
  await $.copy.onclick();assert.equal(app.copied,$.out.value);
  if(lang==='en')assert(readFileSync('README.md','utf8').includes(app.copied));
  for(const invalid of ['0','-1','0.5','','NaN','1441']){
   $.minutes.value=invalid;$.minutes.oninput();
   assert($.copy.disabled&&!$.out.value&&$.status.textContent&&$.ticket.hidden&&$.raw.hidden)
  }
  for(const m of [1,1440,120]){
   $.minutes.value=String(m);$.minutes.oninput();
   assert(!$.copy.disabled&&$.out.value.includes(String(1800136800+60*m)))
  }
  app.location.hash='#invite';app.window.hashchange();
  assert(!$.details.hidden&&$.slot.hidden);
  assert($.out.value.includes('<t:1800136800:F> · <t:1800136800:R>'));
  assert(!$.eventLines.hidden&&$.teamLine.hidden&&$.left.textContent.length);
  if(lang==='en'&&tz==='America/Los_Angeles'){
   $.when.value='2027-01-02T14:00';$.when.oninput();
   assert.match($.stamp.textContent,/Saturday, January 2, 2027/);
   assert.match($.stamp.textContent,/2:00/);
   $.camera.value='Asia/Tokyo';$.camera.onchange();
   assert.match($.stamp.textContent,/Sunday, January 3, 2027/);
   assert.match($.stamp.textContent,/7:00/);
   assert.equal($.stamp.dateTime,'2027-01-02T22:00:00.000Z');
   await $.copy.onclick();
   assert.equal(app.copied,["✧ Sketch club ✧","─ ⋆ ✦ ⋆ ─","<t:1798927200:F> · <t:1798927200:R>","✦ Bring a pencil","⋆ ˚ ✧ ˚ ⋆"].join('\n'));
   for(const [offset,phrase] of [[7*86400000,'in 7 days'],[0,'now'],[-900000,'15 minutes ago']]){
    assert.equal(app.relative(offset,0,'en'),phrase);
   }
   app.tick();
   assert.equal(app.copied,$.out.value);
   $.camera.value='';$.when.value=v;$.when.oninput();
  }
  $.title.value='<b>Sketch</b>';$.title.oninput();
  assert.equal($.head.textContent,'✧ <b>Sketch</b> ✧');
  $.title.value='@everyone';$.title.oninput();
  assert($.ticket.hidden&&$.copy.disabled&&!$.out.value);
  $.title.value='Sketch club';$.title.oninput();
  $.note.value='My reminder';
  app.location.hash='#team';app.window.hashchange();assert.equal($.note.value,'My reminder');assert(!$.out.value.includes($.note.value))
 }
 app.navigator.clipboard.writeText=async()=>{throw Error('denied')};await $.copy.onclick();assert($.out.selected&&$.raw.open&&$.out.focused);
 if(tz==='America/Los_Angeles'){
  $.when.value='2027-03-14T02:30';$.when.oninput();assert($.copy.disabled&&!$.out.value);
  for (const t of ['2027-03-14T01:30-08:00','2027-11-07T01:30-07:00']){
   $.when.value=t.slice(0,16);$.when.oninput();
   const start=Date.parse(t)/1000;
   assert($.out.value.includes(String(start))&&$.out.value.includes(String(start+7200)));
  }
 }
 console.log(tz,'passed');
}
