const assert=require('node:assert/strict');
const fs=require('node:fs'), vm=require('node:vm'), path=require('node:path');
class E {
  constructor(){this.children=[];this.listeners={};this.value='';this.textContent='';}
  addEventListener(k,v){this.listeners[k]=v}
  append(x){this.children.push(x)}
  add(x){if(!this.children.length)this.value=x.value;this.append(x)}
  replaceChildren(...xs){this.children=xs;this.value=xs[0]?.value??''}
}
const elements=new Map(),$=id=>{if(!elements.has(id))elements.set(id,new E);return elements.get(id)};
const document={getElementById:$,createElement:()=>new E};
class Option{constructor(text,value){this.text=text;this.value=value}}
const mod={exports:{}};
const script=fs.readFileSync(path.join(__dirname,'index.html'),'utf8').match(/<script>([\s\S]+)<\/script>/)[1];
vm.runInNewContext(script,{module:mod,document,Option});
const {normalized,compareVisa,share}=mod.exports;
const hdr='month,form,category,received,approved,denied,pending\n';
const csv=hdr+'2026-10,I-485,"Family, other",20,8,2,100\n2026-09,n-400,General,,5,0,22';
assert.equal(share(8,2),80);
assert.equal(share(5,null),null);
assert.equal(share(0,0),null);
assert.equal(compareVisa('2025-04-01','2025-04-01'),'not-current');
assert.equal(compareVisa('2025-04-01','2025-03-31'),'current');
assert.equal(compareVisa('C',''),'current');
assert.equal(compareVisa('U','2020-01-01'),'unavailable');
assert.equal(normalized(csv)[0][2],'Family, other');
assert.equal(normalized(csv)[1][3],null);
assert.throws(()=>normalized(hdr+'2026-14,N-400,General,1,1,1,1'),/Invalid month/);
assert.throws(()=>normalized(hdr+'2026-10,N-400,General,1,-1,1,1'),/Invalid count/);
assert.throws(()=>normalized(hdr+'2026-10,N-400,General,1,1,1,1\n2026-10,N-400,GENERAL,1,1,1,1'),/Duplicate/);
(async()=>{
  assert.match($('timingResult').textContent,/7.4 months/);
  $('receipt').value='2999-01-01';$('receipt').listeners.input();
  assert.match($('timingResult').textContent,/future/);
  $('preference').value='EB-2';$('charge').value='2';$('priority').value='2013-11-01';
  $('priority').listeners.input();assert.match($('visaResult').textContent,/not earlier/);
  await $('csv').listeners.change({target:{files:[{size:csv.length,text:async()=>csv}]}});
  assert.match($('importStatus').textContent,/Loaded 2 rows/);
  assert.equal($('rows').children[0].children[7].textContent,'80.0%');
  $('formFilter').value='N-400';$('formFilter').listeners.change();
  assert.equal($('rows').children.length,1);
  assert.equal($('rows').children[0].children[1].textContent,'N-400');
  await $('csv').listeners.change({target:{files:[{size:4,text:async()=>'junk'}]}});
  assert.match($('importStatus').textContent,/Previous data remains displayed/);
  console.log('PASS: visa date boundaries, elapsed time, CSV validation, upload, and filter');
})().catch(e=>{console.error(e);process.exitCode=1});
