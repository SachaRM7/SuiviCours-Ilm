const main=document.querySelector("main"),dialog=document.querySelector("dialog")
const {assets,system,moves}=data
const tabs=["Patrimoine"]
const pageHTML=new TextDecoder().decode(Uint8Array.from(atob(page64),c=>c.charCodeAt(0)))
const artwork=id=>assets.find(a=>a.id===id)
const options=values=>values.map((v,i)=>'<option value="'+i+'">'+v+'</option>').join("")
function show(i){
 document.querySelector("header").innerHTML='<div class="bar"><div class="mark">'+artwork("signe").svg+'ATLAS <i>ILM &nbsp; / &nbsp; ATELIER</i></div><nav>'+tabs.map((t,j)=>'<button aria-pressed="'+(i===j)+'" onclick="show('+j+')">'+t+'</button>').join("")+'</nav></div>'
 if(!i)art()
 else bench(i)
 scrollTo(0,0)
}
const categories=["Paysages","Couvertures","Étude","Repères"]
function art(){
 main.innerHTML='<div class="intro"><div><div class="eyebrow">01 &nbsp; / &nbsp; Collection vectorielle</div><h1>La lumière<br>du chemin</h1><p>Du paysage d’accueil aux signes de lecture, explorez les dessins originaux d’Ilm.</p><button onclick="inspect(0)">Le col &nbsp; →</button></div><img alt="" src="data:image/svg+xml;charset=utf-8,'+encodeURIComponent(assets[0].svg)+'"></div><div class="spread"><div class="switches">'+["Tout",...categories].map((s,i)=>'<button onclick="filter('+i+')">'+s+'</button>').join("")+'</div><small>'+assets.length+' dessins · SVG</small></div><div id="plates"></div>'
 filter(0)
}
function filter(i){
 main.querySelectorAll(".switches button").forEach((el,j)=>el.setAttribute("aria-pressed",j===i))
 document.querySelector("#plates").innerHTML=categories.map((s,j)=>i&&j!==i-1?"":'<section><h2>'+s+'</h2><div class="grid '+["","square","square","tools"][j]+'">'+assets.map((a,k)=>a.category!==s||(!k&&!i)?"":'<button onclick="inspect('+k+')"><div class="art">'+a.svg+'</div><b>'+a.name+'</b><small>'+a.id+' · '+a.bytes+' o</small></button>').join("")+'</div></section>').join("")
}
function inspect(k){
 const a=assets[k]
 dialog.innerHTML='<div class="spread"><div class="eyebrow">'+a.id+'</div><button onclick="dialog.close()">Fermer ×</button></div><div data-type="'+a.category+'" class="display">'+a.svg+'</div><h2>'+a.name+'</h2><p>'+a.usage+'</p><p>'+a.sem+'</p><small>'+a.size+' · '+a.bytes+' octets · '+a.source+'<br>'+a.origin+' · '+a.rights+'</small><div class="spread"><button onclick="dialog.querySelector(\'.display\').classList.toggle(\'tiny\')">Taille</button><button onclick="dialog.querySelector(\'.display\').classList.toggle(\'negative\')">Fond</button><a class="action" download="'+a.id+'.svg" href="data:image/svg+xml;charset=utf-8,'+encodeURIComponent(a.svg)+'">Exporter SVG</a></div>'
 dialog.showModal()
}
show(0)
