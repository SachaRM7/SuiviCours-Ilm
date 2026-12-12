const assert=require('node:assert/strict');
const fs=require('node:fs');
const {createHash}=require('node:crypto');
const {chromium}=require('playwright');
const {render}=require('./render.cjs');
const {demo}=require('./contract.cjs');

const out=process.argv[2] || 'out';
fs.mkdirSync(out,{recursive:true});
function save(name,data) {
  fs.writeFileSync(out+'/'+name,data);
  console.log(createHash('sha256').update(data).digest('hex'),name);
}

function luminance(hex) {
  const values=hex.match(/../g).map(h=>Number.parseInt(h,16)/255);
  const [r,g,b]=values.map(v=>v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4);
  return 0.2126*r+0.7152*g+0.0722*b;
}
function contrast() {
  for (const [dark,light] of [
    ['203651','fffef9'], ['203651','f7f6ef'], ['52647a','f7f6ef'],
    ['12616a','f7f6ef'], ['12616a','fffef9'], ['12616a','e4ede7'], ['994a2c','fffef9'], ['994a2c','f7f6ef']
  ]) {
    const ratio=(luminance(light)+0.05)/(luminance(dark)+0.05);
    assert(ratio>=4.5);
    console.log('contraste',dark,light,ratio.toFixed(2));
  }
}

async function prove(browser) {
  console.log('node',process.version,'playwright',require('playwright/package.json').version,
    'Chromium',browser.version(),'Linux',process.arch,'DPR 1');
  contrast();
  const page=await browser.newPage({offline:true,locale:'fr-FR',deviceScaleFactor:1});
  const requests=[];
  await page.route('**/*',r=>{requests.push(r.request().resourceType());return r.abort()});
  const {authority,specs}=demo();
  for (const [width,scale,fallback] of [[320,1,false],[390,1.5,true],[320,2,false],[1024,1,false]]) {
    await page.setViewportSize({width,height:844});
    for (const s of specs) {
      const prefix=s.id+'-'+width+'-'+scale;
      const draw=()=>render(page,JSON.stringify(s),authority,{width,scale,fallback});
      const {svg,text}=await draw();
      assert.deepEqual(await draw(),{svg,text});
      for (const field of [s.title,...s.rows.flatMap(r=>[r.fr,r.ar,r.link])]) assert(text.includes(field));
      assert(!/<script|foreignObject|href=|url\(|<!DOCTYPE/i.test(svg));
      if (s.id==='lexique') assert(svg.includes('Mots &amp; mesures'));
      if (s.id==='calcul') {
        assert(text.includes('même unité de mesure'));
        assert(text.includes('Aire du rectangle (مُسْتَطِيل) = longueur × largeur'));
      }
      assert(await page.evaluate(({svg,text})=>{
        const xml=new DOMParser().parseFromString(svg,'image/svg+xml');
        return !xml.querySelector('parsererror') && xml.querySelector('desc').textContent+'\n'===text;
      },{svg,text}));
      // Relecture de l'export sérialisé, sans dépendance au DOM de composition.
      await page.setContent('<!doctype html><body style="margin:0">'+svg+'</body>');
      const metrics=await page.evaluate(()=>{
        const root=document.querySelector('svg');
        const nodes=[...root.querySelectorAll('text')];
        const boxes=nodes.map(t=>t.getBBox());
        const outside=boxes.filter(b=>b.x<0||b.y<0||b.x+b.width>innerWidth||b.y+b.height>root.height.baseVal.value);
        const overlap=boxes.filter((a,i)=>boxes.slice(i+1).some(b=>a.x<b.x+b.width&&b.x<a.x+a.width&&a.y<b.y+b.height&&b.y<a.y+a.height));
        return {height:root.height.baseVal.value,overflow:document.documentElement.scrollWidth-innerWidth,
          outside:outside.length,overlap:overlap.length,
          visual:nodes.map(n=>n.textContent).join(' '),alternative:root.querySelector('desc').textContent};
      });
      const {visual,alternative,...numbers}=metrics;
      console.log(prefix, 'fallback',fallback,JSON.stringify(numbers));
      assert.equal(visual,text.trim().split('\n').join(' '));
      assert.equal(alternative+'\n',text);
      assert.equal(metrics.overflow+metrics.outside+metrics.overlap,0);
      if (width===1024 || (s.id==='notions'&&scale===1) || (s.id==='calcul'&&scale!==1)) {
        save(prefix+'.svg',svg);
        save(prefix+'.png',await page.locator('svg').screenshot());
        if (width===1024) save(s.id+'.txt',text);
      }
    }
  }
  assert.deepEqual(requests,[]);
  console.log('20 compositions répétées à l’identique, aucune requête de page interceptée');
}
(async()=>{
  const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--disable-background-networking']});
  try {await prove(browser)} finally {await browser.close()}
})().catch(err=>{console.error(err); process.exitCode=1});
