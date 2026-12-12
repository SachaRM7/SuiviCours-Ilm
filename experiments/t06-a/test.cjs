const assert = require('node:assert/strict');
const {demo,project}=require('./contract.cjs');
const {render}=require('./render.cjs');
const json=JSON.stringify;
const {specs,authority}=demo();
let count=0;

function reject(name,edit,reason,wire=json) {
  const {specs:[map],authority:a}=demo();
  edit(map,a);
  assert.throws(()=>project(wire(map),a),reason,name);
  count++;
  console.log('REFUS',name,reason.source);
}

for (const s of specs) assert.deepEqual(project(json(s),authority),s);
console.log('ADMIS', specs.map(s=>s.id).join(', '),'référence non précisée');
reject('schéma',s=>s.schema='ilm.graphic/2',/version/);
reject('type',s=>s.version=true,/version/);
reject('extension',s=>s.onclick='action',/champs/);
reject('champ imbriqué',s=>s.rows[1].css='style',/champs/);
reject('forme',s=>s.kind='image',/forme/);
reject('exécutable',s=>s.rows[1].fr='<script>alert(1)</script>',/libellé/);
reject('url',s=>s.rows[1].fr='https://invalid.example',/libellé/);
reject('fichier',s=>s.title='file:///dev/null',/libellé/);
reject('contrôle bidi',s=>s.title='a\u202eb',/libellé/);
reject('trop long',s=>s.title='x'.repeat(101),/libellé/);
reject('charge',s=>s.title='x'.repeat(8193),/taille/);
reject('profondeur JSON',s=>s.rows[0].fr=[[[[]]]],/imbrication/);
reject('doublon JSON',()=>{},/encodage/,s=>'{"id":"autre",'+json(s).slice(1));
reject('cycle',s=>s.rows[1].from=2,/lien/);
reject('nœud sans parent',s=>s.rows[1].from=0,/lien/);
reject('trop de nœuds',s=>s.rows=Array(13).fill(s.rows[1]),/nœuds/);
reject('hiérarchie',s=>{
  while(s.rows.length<7) s.rows.push({...s.rows[2],from:s.rows.length});
},/profondeur/);
reject('mauvais professeur',s=>s.parent.professor='intrus',/dépendance/);
reject('mauvaise version',s=>s.parent.version=2,/dépendance/);
reject('état injecté',s=>s.parent.verified=true,/dépendance/);
reject('ajout IA',s=>s.parent.voice='ai',/dépendance/);
reject('unité absente',s=>delete s.parent.unit,/dépendance/);
reject('fausse vérification',s=>s.parent.reference='verified',/dépendance/);
reject('booléen pour entier',s=>s.parent.epoch=true,/dépendance/);
reject('compte',(_,a)=>a.account='autre',/droits/);
reject('glossaire absent',s=>delete s.translation,/champs/);
reject('fausse voix arabe',s=>s.translation.voice='teacher',/traduction/);
reject('glossaire retiré',(_,a)=>a.lexicon.status='withdrawn',/glossaire/);
reject('traduction substituée',s=>s.rows[1].ar='س',/non conforme/);
reject('lecture',(_,a)=>a.read=false,/droits/);
reject('export',(_,a)=>a.export=1,/droits/);
reject('retrait',(_,a)=>Object.assign(a.current,{status:'withdrawn',epoch:2}),/périmé/);
reject('réouverture',(_,a)=>a.current.epoch=2,/périmé/);
reject('nouvelle version',(_,a)=>a.current.version=2,/périmé/);
reject('changement unité',(_,a)=>a.current.unit='autre',/périmé/);
reject('perte de condition',s=>s.rows[2].fr='Longueur × largeur',/non conforme/);
reject('support incomplet',s=>s.rows.pop(),/non conforme/);
reject('version dérivée',s=>s.version=2,/non conforme/);
reject('droit périmé',(_,a)=>a.grants[0].version=2,/retiré/);
reject('retrait ciblé',(_,a)=>a.grants.shift(),/retiré/);
authority.grants.shift();
assert.equal(project(json(specs[1]),authority).id,'lexique');
console.log('ADMIS lexique autonome après retrait carte');
(async()=>{
  const duringDraw={evaluate:async()=>{authority.read=false; return {svg:'refusé'}}};
  await assert.rejects(render(duringDraw,json(specs[1]),authority,
    {width:320,scale:1,fallback:false}),/droits/);
  console.log('REFUS révocation pendant composition');
  count++;
  authority.read=true;
  for (const width of [319,1201,'390']) {
    await assert.rejects(render(null,json(specs[1]),authority,{width,scale:1,fallback:false}),/format/);
    console.log('REFUS largeur',json(width));
    count++;
  }
  console.log(count,'refus attendus');
})().catch(err=>{console.error(err);process.exitCode=1});
