const {project} = require('./contract.cjs');

// Fonction de composition purement locale transmise à une page Chromium vide.
// Seuls des libellés validés entrent via textContent. Aucune URI dans le modèle.
function compose({spec, width:w, scale:k, fallback}) {
  const ink='#203651', petrol='#12616a', slate='#52647a', rust='#994a2c';
  const base='#f7f6ef', sheet='#fffef9', mist='#e4ede7', line='#cbd4d1';
  const ns='http://www.w3.org/2000/svg';
  function element(tag, attributes, value) {
    const node = document.createElementNS(ns, tag);
    for (const [key,val] of Object.entries(attributes)) node.setAttribute(key,val);
    if (value !== undefined) node.textContent = value;
    return node;
  }
  const svg=element('svg',{width:w,role:'img',lang:'fr','aria-labelledby':'name','aria-describedby':'detail'});
  document.body.style.margin='0';
  document.body.replaceChildren(svg);
  const title=element('title',{id:'name'},spec.title), desc=element('desc',{id:'detail'});
  const bg=element('rect',{width:w,fill:base});
  svg.append(title,desc,bg);
  function path(d,stroke=petrol,size=1) {
    svg.append(element('path',{d,fill:'none',stroke,'stroke-width':size}));
  }
  const alt=[];
  const fonts=fallback ?
    ['sans-serif','serif','sans-serif'] :
    ['"DM Sans", "DejaVu Sans", sans-serif','"Source Serif 4", serif','"Noto Naskh Arabic", serif'];

  // Mesurer le texte SVG façonné. Ne jamais couper une unité non sécable.
  function block(value,x,y,width,size,color=ink,style=0,bold=false) {
    alt.push(value);
    const rtl=style===2, em=size*k, height=Math.ceil(em*(rtl?1.95:1.55));
    const attrs={x:rtl?x+width:x,fill:color,'font-size':em,
      'font-family':fonts[style],'font-weight':bold?700:400,
      direction:rtl?'rtl':'ltr',lang:rtl?'ar':'fr','unicode-bidi':'isolate'};
    const add=()=> {
      const t=element('text',{...attrs,y:y+Math.round(height*.70)});
      svg.append(t);
      return t;
    };
    let t=add();
    for (const word of value.split(' ')) {
      const prev=t.textContent;
      t.textContent=prev ? prev+' '+word : word;
      if (t.getComputedTextLength()>width-3) {
        if (!prev) throw Error('mot trop large');
        t.textContent=prev;
        y+=height;
        t=add();
        t.textContent=word;
        if (t.getComputedTextLength()>width-3) throw Error('mot trop large');
      }
    }
    return y+height;
  }
  const pad=w>=700?48:16, wide=w>=740 && k===1;
  const span=w-pad*2;
  const kinds={carte:'Carte',tableau:'Lexique',diagramme:'Méthode',relation:'Relation',chronologie:'Chronologie'};
  let y=24;
  path('M'+pad+' 10h52',rust,3);
  y=block(kinds[spec.kind]+' · Atelier fictif',pad,y,span,14,petrol,0,true)+6;
  y=block(spec.title,pad,y,span,wide?40:27,ink,1,true)+18;
  const panel=element('rect',{x:pad,y,width:span,rx:16,fill:sheet,stroke:line});
  svg.append(panel);
  const top=y;
  const rail=pad+24;
  const centers=[0];
  spec.rows.forEach(({from,fr,ar,link},index)=>{
    if (index) path('M'+(rail+24)+' '+y+'H'+(w-pad-16),line);
    y+=18;
    const center=y+15;
    if (from) {
      // Un numéro pointe sans ambiguïté au parent, même pour les branches.
      if (spec.kind==='carte') {
        path('M'+(rail-14)+' '+centers[from]+'h-6V'+center+'h6',petrol,1.5);
      } else {
        path('M'+rail+' '+(centers[from]+14)+'V'+(center-16)+'m-4 -5l4 5 4 -5',petrol,1.5);
      }
    }
    centers.push(center);
    svg.append(element('circle',{cx:rail,cy:center,r:14,fill:index?mist:petrol}));
    const number=String(index+1);
    alt.push(number);
    svg.append(element('text',{x:rail,y:center+5,'text-anchor':'middle',fill:index?petrol:sheet,
      'font-size':14,'font-family':fonts[0],'font-weight':700},number));
    const x=rail+24, available=w-pad-16-x;
    if (from) y=block(from+' → '+(index+1)+' · '+link,x,y,available,14,rust,0,true)+4;
    const start=y;
    if (wide) {
      const col=(available-32)/2;
      y=Math.max(block(fr,x,y+3,col,20,ink,1),block(ar,x+col+32,y,col,24,petrol,2));
    } else {
      y=block(fr,x,y,available,19,ink,1);
      y=block(ar,x,y+5,available,23,petrol,2);
    }
    if (spec.kind==='tableau' && wide) path('M'+(x+available/2)+' '+start+'V'+y,line);
    if (spec.kind==='carte' && index===0) {
      // Marquer les quatre angles. Décor fixe sans dimensions attribuées au cours.
      const a=x+available/2-48;
      y+=10;
      svg.append(element('rect',{x:a,y,width:96,height:54,fill:mist,stroke:petrol,'stroke-width':2}));
      path('M'+a+' '+(y+10)+'h10v-10m76 0v10h10m0 34h-10v10m-76 0v-10h-10',rust,2);
      y+=54;
    }
    y+=18;
  });
  panel.setAttribute('height',y-top);
  y+=20;
  const p=spec.parent;
  y=block('Dérivé fictif · '+spec.id+' v'+spec.version,pad,y,span,14,petrol,0,true);
  y=block('Arabe reformulé en laboratoire · atelier-ar v1',pad,y+4,span,14,rust);
  y=block('Professeur fictif · référence non précisée',pad,y+4,span,14,slate);
  y=block([p.professor,p.module,p.course].join(' · '),pad,y+4,span,14,slate);
  y=block([p.source+' r'+p.revision,p.unit+' v'+p.version].join(' · '),pad,y,span,14,slate)+24;
  if (y>5000) throw Error('hauteur');
  desc.textContent=alt.join('\n');
  svg.setAttribute('height',y);
  svg.setAttribute('viewBox','0 0 '+w+' '+y);
  bg.setAttribute('height',y);
  return {svg:new XMLSerializer().serializeToString(svg),text:desc.textContent+'\n'};
}

async function render(page,raw,authority,{width,scale,fallback}) {
  const spec=project(raw,authority);
  if (!Number.isInteger(width) || width<320 || width>1200 ||
    ![1,1.5,2].includes(scale) || typeof fallback !== 'boolean') throw Error('format');
  const output=await page.evaluate(compose,{spec,width,scale,fallback});
  // Le droit peut changer pendant la composition asynchrone.
  project(raw,authority);
  return output;
}

module.exports={render};
