const pw=require('playwright'),fs=require('fs'),assert=require('node:assert/strict')
const out='../docs/ressources/refonte-v2/design/atlas/'
;(async()=>{const name=process.argv[2]||"chromium",b=await pw[name].launch(name==="chromium"?{executablePath:process.env.CHROMIUM||'/usr/bin/chromium'}:{})
try{
const p=await b.newPage({viewport:{width:1280,height:870},reducedMotion:"reduce"})
const errors=[];p.on('pageerror',e=>errors.push(String(e)))
await p.goto('http://127.0.0.1:4367/Atelier.html')
await p.evaluate(()=>document.fonts.ready)
const snap=async id=>{if(name==="chromium")await p.screenshot({path:out+'captures/'+id+'.jpg',quality:94})}
await p.evaluate(()=>document.querySelector("section").scrollIntoView())
await snap("P06-planches")
await p.setViewportSize({width:320,height:680})
const ids=await p.evaluate(()=>{
 const ids=[]
 for(let i=0;i<assets.length;i++){
 inspect(i)
 const box=dialog.querySelector("svg").getBoundingClientRect()
 if(box.width===0||box.height===0||dialog.scrollWidth>dialog.clientWidth||!dialog.querySelector("a[download]").href.startsWith("data:image/svg+xml")) throw new Error(assets[i].id)
 ids.push(assets[i].id);dialog.close()
 }
 return ids
})
assert.equal(new Set(ids).size,66)
await p.setViewportSize({width:390,height:844})
for(const sf of [11,16,9]){
 await p.goto('http://127.0.0.1:4367/Ilm.html?sf='+sf+(sf===9?'&state=error':''))
 await p.evaluate(()=>document.fonts.ready)
 await snap("P06-SF-"+String(sf).padStart(2,'0'))
}
assert.deepEqual(errors,[])
fs.writeFileSync(out+"tests/"+name+"-art.json",JSON.stringify({name,version:b.version(),ids,errors},null,2)+"\n")
}finally{await b.close()}})()
