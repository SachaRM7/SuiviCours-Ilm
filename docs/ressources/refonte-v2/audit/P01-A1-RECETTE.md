# P01-A.1 — Harnais de recette reproductible

Ce document contient les scripts de recette sous forme de blocs Markdown. Il permet de reconstituer l’archive même sans accès au lien de l’espace de travail Codex. Les sources du produit sont extraites par `git archive` dans deux copies jetables. Les scripts ne modifient pas le dépôt. La fixture utilise des identités et des valeurs locales de démonstration. La suite produit et sa CI restent hors de ce harnais.

## Extraction et contrôle

Télécharger la version brute de ce fichier depuis GitHub (« Raw ») ou le lire avec `git show` sur la branche `refonte/v2`. Exécuter ce bloc auprès du fichier brut `P01-A1-RECETTE.md` dans un dossier de travail vide. L’archive est déterministe et ne contient que les blocs documentaires nommés ci-dessous.

```bash
python3 - <<'PY'
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_STORED
import hashlib
import re

source = Path("P01-A1-RECETTE.md").read_text(encoding="utf-8")
blocks = re.findall(r"^<!-- filename: (tools/[a-z][a-z0-9.-]+) -->\n\n```[a-z]+\n(.*?)^```$", source, re.M | re.S)
assert len(blocks) == 15 and len(set(name for name, _ in blocks)) == 15
output = Path("Ilm-P01-A1-recette.zip")
with ZipFile(output, "w", compression=ZIP_STORED) as archive:
    for name, content in sorted(blocks):
        entry = ZipInfo(name, (2026, 12, 11, 0, 0, 0))
        entry.create_system = 3
        entry.external_attr = 0o100644 << 16
        archive.writestr(entry, content.encode("utf-8"))
print(hashlib.sha256(output.read_bytes()).hexdigest())
PY
unzip Ilm-P01-A1-recette.zip
```

SHA-256 de l’archive **5412e07f77843a01c4767b3869b07c5453e89257aa806a231edbfecf3252b830**.

## Démarrage local et commandes réellement exercées

Prérequis de référence : Linux Debian 13, Node 22.24.0, Java 21, Chromium à `/usr/bin/chromium`, Git, npm, Python 3, ports de boucle locale disponibles. Le téléchargement de dépendances et d’outils ne requiert aucune clé de l’application. Le port Functions 15001 reste sans service ; seul le harnais audio dispose d’une réponse interceptée pour ce port.

```bash
bash tools/preparer.sh /chemin/absolu/vers/SuiviCours-Ilm
```

Dans deux terminaux distincts depuis `runtime/` :

```bash
CI=1 FIREBASE_CLI_DISABLE_TELEMETRY=1 ../tools/node_modules/.bin/firebase emulators:start --only auth,firestore,storage --project demo-ilm-audit
```

```bash
node node_modules/vite/bin/vite.js --config vite.audit.mjs --host 127.0.0.1 --port 14373 --strictPort
```

Depuis `tools/`, exécuter dans cet ordre sur une suite d’émulateurs fraîche. Le script de fixtures reconstitue la séance principale entre les scénarios. Les numéros des sessions concurrentes sont réservés au harnais.

```bash
node fixture.cjs
node integrity.cjs
node fixture.cjs
node --experimental-strip-types sources.cjs
node worker.cjs
node fixture.cjs
node jobs-ui.cjs
node fixture.cjs
node ux.cjs
node backup.cjs archive
node backup.cjs avant
```

Depuis `runtime/`, arrêter uniquement la suite de recette après export. Relancer ensuite avec `--import` et sans exécuter le seed. Le serveur Vite de recette peut rester lancé.

```bash
CI=1 FIREBASE_CLI_DISABLE_TELEMETRY=1 ../tools/node_modules/.bin/firebase emulators:export ../dump --project demo-ilm-audit
```

```bash
CI=1 FIREBASE_CLI_DISABLE_TELEMETRY=1 ../tools/node_modules/.bin/firebase emulators:start --only auth,firestore,storage --project demo-ilm-audit --import ../dump
```

```bash
cd ../tools
node backup.cjs apres
node cross-engine.cjs
```

Pour la comparaison WebKit, utiliser le moteur Playwright local avec ses bibliothèques. La commande de téléchargement est `tools/node_modules/.bin/playwright-core install webkit` depuis la racine du harnais. Sur un poste équipé, `cd tools && ENGINE=webkit node cross-engine.cjs` suffit. Sur l’environnement de cette recette, des paquets Debian ont été téléchargés et extraits dans un répertoire temporaire, sans installation système. Les paquets nécessaires au lanceur WPE dépendront de l’image de départ ; le constat initial listait GTK 4, Graphene, HarfBuzz ICU, Manette, Hyphen et GLES, puis Cairo Script Interpreter et HIDAPI. Le lanceur reproduit la commande avec un chemin de chargement dédié. Définir `AUDIT_WEBKIT_WPE` vers `minibrowser-wpe` du téléchargement, `AUDIT_WEBKIT_LIBS` vers les bibliothèques extraites et `AUDIT_WEBKIT_BIN` vers le lanceur local rendu exécutable. Depuis `tools/`, l’appel est alors `ENGINE=webkit node cross-engine.cjs`.

Pour qualifier le contenu du bundle navigateur sous Node 22, depuis `runtime/` :

```bash
node node_modules/typescript/bin/tsc -b
node node_modules/vite/bin/vite.js build --sourcemap --outDir ../evidence/bundle
node <<'JS'
const fs = require('node:fs');
const folder = '../evidence/bundle/assets/';
const maps = fs.readdirSync(folder).filter(n => n.endsWith('.map'));
const sources = maps.flatMap(n => JSON.parse(fs.readFileSync(folder + n)).sources);
console.log({maps: maps.length, sources: sources.length,
  websocketDriver: sources.filter(p => p.includes('websocket-driver')),
  faye: sources.filter(p => p.includes('faye-websocket'))});
JS
```

Les résultats restent sous `evidence/`. Arrêter le serveur et les émulateurs à la fin de la recette. [Relevés du complément](P01-A1-RELEVES.md)

## Sources du harnais

### `preparer.sh`

<!-- filename: tools/preparer.sh -->

```bash
#!/usr/bin/env bash
set -euo pipefail

if [[ $# != 1 ]]; then
  printf 'Usage: bash preparer.sh /chemin/vers/SuiviCours-Ilm\n' >&2
  exit 1
fi
root=$(realpath "$1")
cd "$(dirname "$0")/.."
commit=a57474116bb993fd67fe017e43a013412bd64c00
[[ $(node -p 'process.versions.node.split(".")[0]') = 22 ]]
[[ ! -e base && ! -e runtime ]]
mkdir base runtime evidence fonts
git -C "$root" archive "$commit" | tar -x -C base
git -C "$root" archive "$commit" | tar -x -C runtime
npm --prefix base ci --ignore-scripts
(cd tools && npm install --ignore-scripts --no-save firebase-tools@14.27.0 playwright-core@1.66.0 axe-core@4.14.1)
npm --prefix fonts install --ignore-scripts --no-save @fontsource/amiri@5.3.1 @fontsource/inter@5.3.1 @fontsource/cormorant-garamond@5.3.1
ln -s ../base/node_modules runtime/node_modules
cp tools/{vite.audit,audit-api,audit-firestore}.mjs runtime/
cd runtime
python3 - <<'PY'
from pathlib import Path
import json
import re
for name in ("firestore.rules", "storage.rules"):
    p = Path(name)
    text, n = re.subn(r'(request.auth.uid == )"[^"]+"', r'\1"audit-owner"', p.read_text())
    assert n == 1
    p.write_text(text)
ports = {"auth": 19099, "firestore": 18080, "storage": 19199}
emulators = {name: {"host": "127.0.0.1", "port": port} for name, port in ports.items()}
emulators["ui"] = {"enabled": False}
Path("firebase.json").write_text(json.dumps({
    "firestore": {"rules": "firestore.rules"}, "storage": {"rules": "storage.rules"},
    "emulators": emulators,
}))
PY

cat >> src/lib/firebase.ts <<'LOCAL_FIREBASE'

import { connectAuthEmulator } from "firebase/auth";
import { connectFirestoreEmulator } from "firebase/firestore";
import { connectStorageEmulator } from "firebase/storage";
import { connectFunctionsEmulator } from "firebase/functions";
connectAuthEmulator(auth, "http://127.0.0.1:19099");
connectFirestoreEmulator(db, "127.0.0.1", 18080);
connectStorageEmulator(storage, "127.0.0.1", 19199);
connectFunctionsEmulator(firebaseFunctions, "127.0.0.1", 15001);
LOCAL_FIREBASE

cat > .env.local <<'LOCAL_ENV'
VITE_FIREBASE_API_KEY=audit-local
VITE_FIREBASE_AUTH_DOMAIN=demo-ilm-audit.invalid
VITE_FIREBASE_PROJECT_ID=demo-ilm-audit
VITE_FIREBASE_STORAGE_BUCKET=demo-ilm-audit.appspot.com
VITE_FIREBASE_APP_ID=1:123:web:audit
VITE_ALLOWED_UID=audit-owner
LOCAL_ENV
rm -f .firebaserc
(cd ../tools && node fonts.cjs)
```

### `launch-wpe.sh`

<!-- filename: tools/launch-wpe.sh -->

```bash
#!/usr/bin/env bash
set -euo pipefail
webkit_bundle="${AUDIT_WEBKIT_LIBS:?}"
test -d "${AUDIT_WEBKIT_WPE:?}"
export WEBKIT_EXEC_PATH="$AUDIT_WEBKIT_WPE/bin"
export WEBKIT_INJECTED_BUNDLE_PATH="$AUDIT_WEBKIT_WPE/lib"
export WEBKIT_INSPECTOR_RESOURCES_PATH="$AUDIT_WEBKIT_WPE/share"
export LD_LIBRARY_PATH="$AUDIT_WEBKIT_WPE/lib:$AUDIT_WEBKIT_WPE/sys/lib:$webkit_bundle"
export WEBKIT_FORCE_COMPLEX_TEXT=1
exec "$AUDIT_WEBKIT_WPE/bin/MiniBrowser" "$@"
```

### `fixture.cjs`

<!-- filename: tools/fixture.cjs -->

```js
const { createRequire } = require('node:module');
const req = createRequire(require('node:path').resolve(__dirname, '../base/package.json'));
const { initializeApp } = req('firebase/app');
const { getAuth, connectAuthEmulator, signInWithEmailAndPassword, signOut } = req('firebase/auth');
const { getFirestore, connectFirestoreEmulator, doc, setDoc, getDoc, terminate } = req('firebase/firestore');
const { getStorage, connectStorageEmulator, ref, uploadBytes, getDownloadURL, getMetadata } = req('firebase/storage');
const assert = require('node:assert/strict');
const projectId = 'demo-ilm-audit';
const authURL = 'http://127.0.0.1:19099';
const password = 'audit-fixture-local';
const app = initializeApp({projectId, apiKey:'audit-local', storageBucket:projectId+'.appspot.com'});
const auth = getAuth(app);
connectAuthEmulator(auth, authURL, {disableWarnings:true});
const db = getFirestore(app);
connectFirestoreEmulator(db, '127.0.0.1', 18080);
const storage = getStorage(app);
connectStorageEmulator(storage, '127.0.0.1', 19199);
const professor = 'professeurs/p-audit';
const modulePath = professor+'/modules/m-audit';
const c = modulePath+'/cours/m-audit-1';
const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jC3sAAAAASUVORK5CYII=','base64');
const markdown = '# Séance fictive\n\n## Lecture mixte\n\nPhrase française avec **كتاب** puis (123).\n\nهذا نص عربي تجريبي 123.\n\n> Citation de test.\n\n| Concept | العربية | Détail |\n| --- | --- | --- |\n| Démonstration | كتاب | '+('Une colonne longue pour contrôler le défilement horizontal. '.repeat(5))+' |\n\n[Lien local](/cours)\n';
async function account(localId, name) {
  const response = await fetch(authURL+'/identitytoolkit.googleapis.com/v1/projects/'+projectId+'/accounts', {method:'POST', headers:{authorization:'Bearer owner','content-type':'application/json'},body:JSON.stringify({localId,email:name+'@example.invalid',password})});
  if (!response.ok && response.status!==400) throw Error('Auth fixture HTTP '+response.status);
}
(async()=>{
  await account('audit-owner','owner');
  await account('audit-other','other');
  const owner = await signInWithEmailAndPassword(auth,'owner@example.invalid',password);
  assert.equal(owner.user.uid,'audit-owner');
  const steps=Object.fromEntries(['transcription','correction','synthese','sources','fiche','image'].map(k=>[k,{fait:true,date:'2026-12-10',obsolete:false}]));
  const date='2026-12-10';
  const write=(path,data)=>setDoc(doc(db,path),data);
  await write(professor,{nom:'Enseignant fictif',ordre:1,horaires:{jours:['FR'],heure:'09:00',duree:60}});
  await write(modulePath,{nom:'Module démo',slug:'m-audit',ordre:1,statut:'en_cours',compteurCours:2,dateDebut:null});
  await write(c,{professeurId:'p-audit',moduleId:'m-audit',numero:1,titre:'Séance fictive',date,titreValide:true,etapes:steps,createdAt:date,updatedAt:date});
  await write(modulePath+'/cours/m-audit-2',{professeurId:'p-audit',moduleId:'m-audit',numero:2,date,etapes:Object.fromEntries(Object.keys(steps).map(k=>[k,{fait:false,date:null,obsolete:false}]))});
  for (const type of ['synthese','fiche','transcription_brute','transcription_corrigee','prompt_image']) {
    await write(c+'/artefacts/'+type,{type,contenu:markdown,version:2,createdAt:date});
    await write(c+'/artefacts/'+type+'/versions/v1',{type,contenu:'Première version fictive.',version:1,createdAt:date});
    await write(c+'/artefacts/'+type+'/versions/v2',{type,contenu:markdown,version:2,createdAt:date});
  }
  await write(c+'/references/ref-01',{type:'note',texteCours:'Mention fictive',texteExact:'Formulation exemple',texteArabe:'كتاب',sourceIdentifiee:'Document fictif A',statutAuto:'paraphrase',choixTexte:'cours',choixSource:'Document fictif A',valide:true});
  await write(c+'/references/ref-02',{type:'note',texteCours:'Deuxième mention fictive',texteExact:'Autre exemple',sourceIdentifiee:'Document fictif B',statutAuto:'exacte',choixTexte:'exact',choixSource:'Document fictif B',valide:true});
  await write('prompts/synthese',{etape:'synthese',titre:'Prompt fictif',template:'Résumer ce texte fictif.',version:1,actif:true});
  await write('vocabulaire/kitab',{cle:'kitab',translitteration:'kitāb',arabe:'كتاب',glose:'livre',gloseAlternatives:['ouvrage'],tags:['#m-audit_C1'],occurrences:[{coursId:'m-audit-1',coursNumero:1,moduleId:'m-audit',professeurId:'p-audit'}],premiereApparition:{coursId:'m-audit-1',date}});
  for (let n=1;n<=2;n++) {
    const storagePath=c+'/images/audit-'+n+'.png';
    const image=ref(storage,storagePath);
    await uploadBytes(image,png,{contentType:'image/png'});
    await write(c+'/images/image-'+n,{url:await getDownloadURL(image),storagePath,ordre:n,promptUtilise:'Image de test',verification:{faite:false,conforme:false,defauts:[]},createdAt:date});
  }
  const image = ref(storage,c+'/images/audit-1.png');
  assert.equal((await getMetadata(image)).contentType,'image/png');
  await signOut(auth);
  await assert.rejects(getDoc(doc(db,c)),{code:'permission-denied'});
  await assert.rejects(getMetadata(image),{code:'storage/unauthorized'});
  await signInWithEmailAndPassword(auth,'other@example.invalid',password);
  await assert.rejects(getDoc(doc(db,c)),{code:'permission-denied'});
  await assert.rejects(getMetadata(image),{code:'storage/unauthorized'});
  await assert.rejects(write(c,{titre:'test refusé'}),{code:'permission-denied'});
  console.log('Fixture écrite ; Auth nominale ; règles Firestore et Storage vérifiées pour propriétaire, anonyme et autre compte.');
  await terminate(db);
  process.exit(0);
})().catch(err=>{console.error(err.stack);process.exit(1)});
```

### `fonts.cjs`

<!-- filename: tools/fonts.cjs -->

```js
const fs=require('node:fs/promises');
const dest='../runtime/public/audit-fonts';
(async()=>{
 await fs.mkdir(dest,{recursive:true});
 const selections = {
  amiri:['arabic-400','latin-400'],
  inter:['latin-400','latin-500','latin-600'],
  'cormorant-garamond':['latin-500','latin-500-italic','latin-600','latin-600-italic']
 };
 let combined='';
 for (const [family,variants] of Object.entries(selections)) {
  const dir='../fonts/node_modules/@fontsource/'+family;
  for(const name of variants) {
   let css=await fs.readFile(dir+'/'+name+'.css','utf8');
   if(family==='amiri'&&name.startsWith('arabic')) css=css.replace(/@font-face \{/, '@font-face {\n  unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF;');
   if(family==='amiri'&&name.startsWith('latin')) css=css.replace(/@font-face \{/, '@font-face {\n  unicode-range: U+0000-024F, U+2000-206F;');
   const [file]=css.match(/[\w-]+\.woff2/);
   await fs.copyFile(dir+'/files/'+file,dest+'/'+file);
   combined+=css.replace(/url\(\.\/files\/([\w-]+\.woff2)\) format\('woff2'\),\s*url\([^)]+\) format\('woff'\)/g,
     (_,name)=>"url('/audit-fonts/"+name+"') format('woff2')")+'\n';
  }
 }
 await fs.writeFile(dest+'/local.css',combined);
})().catch(err=>{console.error(err);process.exit(1)});
```

### `common.cjs`

<!-- filename: tools/common.cjs -->

```js
const { chromium, webkit } = require('playwright-core');
const base='http://127.0.0.1:14373';
const p='professeurs/p-audit';
const m=p+'/modules/m-audit';
const root=m+'/cours/';
const cid='m-audit-1';
const cp=root+cid;
const u=id=>'/cours/'+id;
const staff='users/audit-owner';
const assert=require('node:assert/strict');

async function browser(engine='chromium') {
  if(engine==='webkit') return webkit.launch(process.env.AUDIT_WEBKIT_BIN?{executablePath:process.env.AUDIT_WEBKIT_BIN}:{});
  return chromium.launch({executablePath:'/usr/bin/chromium', args:['--no-sandbox','--no-proxy-server','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']});
}

async function makeContext(browser, mobile=false, onStub) {
  const context=await browser.newContext({viewport:mobile?{width:390,height:844}:{width:1440,height:900},isMobile:mobile,hasTouch:mobile, timezoneId:'UTC',acceptDownloads:true,serviceWorkers:'block'});
  await context.route('**/*',async r=>{
    const url=new URL(r.request().url());
    if(url.hostname==='127.0.0.1' && ['14373','19099','18080','19199'].includes(url.port)) return r.continue();
    if(url.hostname==='127.0.0.1' && url.port==='15001' && onStub) return onStub(r);
    return r.abort();
  });
  return context;
}

async function open(page,path='/') {
  await page.goto(base+path,{waitUntil:'domcontentloaded'});
}
async function login(page) {
  await open(page,'/login');
  await page.getByLabel('Email',{exact:true}).fill('owner@example.invalid');
  await page.getByLabel('Mot de passe').fill('audit-fixture-local');
  await page.getByRole('button',{name:'Entrer',exact:true}).click();
  await page.waitForURL(base+'/');
}
async function connect(page) {
  await page.evaluate(()=>import('/audit-api.mjs').then(()=>true));
  await page.waitForFunction(()=>window.audit?.signed());
}
const api=(page,method,...args)=>page.evaluate(([method,args])=>window.audit[method](...args),[method,args]);
const repo=(page,method,...args)=>page.evaluate(([method,args])=>window.audit.repo[method](...args),[method,args]);
const point=(page,...args)=>page.evaluate(args=>window.audit.control.at(...args),args);
const hit=(page,path)=>page.waitForFunction(path=>window.audit.control.ready().includes(path),path);
const release=(page,path)=>page.evaluate(path=>window.audit.control.release(path),path);
const step=(page,i)=>page.locator('.treatment-step').nth(i);
const core=(courseId=cid)=>({courseId,professorId:'p-audit',moduleId:'m-audit'});
const buttons=(page,name)=>page.getByRole('button',{name,exact:true});

module.exports={browser,makeContext,open,login,connect,api,repo,point,hit,release,step,core,buttons,assert,base,p,m,root,cid,cp,u,staff};
```

### `vite.audit.mjs`

<!-- filename: tools/vite.audit.mjs -->

```js
import { defineConfig, mergeConfig } from 'vite';
import base from './vite.config.ts';
export default mergeConfig(base, defineConfig({plugins:[{
  name:'audit-firestore-controls', enforce:'pre',
  resolveId(source, importer) {
    if(source==='firebase/firestore' && /\/(libraryRepository|cloudStateRepository)\.ts$/.test(importer??'')) {
      return new URL('./audit-firestore.mjs',import.meta.url).pathname;
    }
  }
}]}));
```

### `audit-api.mjs`

<!-- filename: tools/audit-api.mjs -->

```js
import { auth, db, storage } from './src/lib/firebase.ts';
import * as sdk from 'firebase/firestore';
import * as objects from 'firebase/storage';
import * as repo from './src/lib/libraryRepository.ts';
import * as control from './audit-firestore.mjs';
import { saveCloudState } from './src/lib/cloudStateRepository.ts';

const ref = p=>sdk.doc(db,p);
window.audit = {
  repo,control,saveCloudState,
  async read(p) { return (await sdk.getDocFromServer(ref(p))).data()??null; },
  async list(p) {
    const items = await sdk.getDocsFromServer(sdk.collection(db,p));
    return Object.fromEntries(items.docs.map(d=>[d.id,d.data()]));
  },
  put: (p,data)=>sdk.setDoc(ref(p),data),
  patch: (p,data)=>sdk.updateDoc(ref(p),data),
  remove: p=>sdk.deleteDoc(ref(p)),
  async files(p) {
    const result=await objects.listAll(objects.ref(storage,p));
    return result.items.map(item=>item.name).sort();
  },
  async imageFixture(p) {
    const current=(await sdk.getDocFromServer(ref(p))).data();
    const canvas=document.createElement('canvas');
    canvas.width=900;canvas.height=600;
    const ctx=canvas.getContext('2d');
    ctx.fillStyle='#efe7da';ctx.fillRect(0,0,900,600);
    ctx.strokeStyle='#29524a';ctx.lineWidth=5;ctx.strokeRect(32,32,836,536);
    ctx.fillStyle='#29524a';ctx.font='bold 54px serif';ctx.fillText('Fiche image fictive',85,145);
    ctx.font='34px serif';ctx.fillText('كتاب · exemple de lecture',85,220);ctx.fillText('Document de recette',85,320);
    const blob=await new Promise(resolve=>canvas.toBlob(resolve));
    const f=objects.ref(storage,current.storagePath);
    await objects.uploadBytes(f,blob,{contentType:'image/png'});
    await sdk.updateDoc(ref(p),{url:await objects.getDownloadURL(f)});
  },
  async sha256File(p) {
    const blob=await objects.getBlob(objects.ref(storage,p));
    const hash=await crypto.subtle.digest('SHA-256',await blob.arrayBuffer());
    return [...new Uint8Array(hash)].map(b=>b.toString(16).padStart(2,'0')).join('');
  },
  signed: ()=>Boolean(auth.currentUser)
};
```

### `audit-firestore.mjs`

<!-- filename: tools/audit-firestore.mjs -->

```js
import * as actual from 'firebase/firestore';
export * from 'firebase/firestore';
let pending = [];
export function at(op, path, mode='hold') {
  pending.push({op,path,mode,hit:false});
}
export function ready() { return pending.filter(p=>p.hit).map(p=>p.path); }
export function release(path) { pending.find(p=>p.path===path && p.resolve)?.resolve(); }
async function intercept(op,ref) {
  const match=pending.find(p=>!p.hit && p.op===op && p.path===ref.path);
  if(!match) return;
  match.hit=true;
  if(match.mode==='fail') throw Error('Interruption synthétique au point contrôlé');
  await new Promise(resolve=>{match.resolve=resolve;});
}
export async function getDoc(ref) {
  const snapshot=await actual.getDoc(ref);
  await intercept('afterRead',ref);
  return snapshot;
}
export async function setDoc(ref,...args) {
  await intercept('beforeSet',ref);
  return actual.setDoc(ref,...args);
}
export async function updateDoc(ref,...args) {
  await intercept('beforeUpdate',ref);
  return actual.updateDoc(ref,...args);
}
```

### `integrity.cjs`

<!-- filename: tools/integrity.cjs -->

```js
const fs=require('node:fs/promises');
const { browser,makeContext,login,connect,api,repo,point,hit,release,core,assert,m,root,cid,cp }=require('./common.cjs');
const file=async (page,courseId,files)=>page.evaluate(async ({courseId,files})=>{
  const blobs=files.map(name=>new File(['fixture'],name,{type:'audio/mpeg'}));
  const keys={professorId:'p-audit',moduleId:'m-audit',courseId};
  return window.audit.repo.saveCourseAudioParts({...keys,files:blobs});
},{courseId,files});
(async()=>{
const b=await browser();
const results={};
try {
 const [a,d]=await Promise.all([0,1].map(async()=>{const p=await (await makeContext(b)).newPage();await login(p);await connect(p);return p;}));
 const read=(p)=>api(a,'read',p);
 const list=(p)=>api(a,'list',p);
 const save=(page,text)=>repo(page,'saveArtifact',{...core(),type:'synthese',contenu:text});
 const stem=cp+'/artefacts/synthese';
 const versions=async()=>Object.fromEntries(Object.entries(await list(stem+'/versions')).map(([id,v])=>[id,{text:v.contenu,from:v.restoredFromVersion??null}]));
 const course=(page,numero,titre)=>repo(page,'createCourse',{...core(),numero,titre,date:'2026-12-10'});
 const same=root+'m-audit-40';
 await point(a,'afterRead',same);await point(d,'afterRead',same);
 const c1=course(a,40,'Concurrent A'),c2=course(d,40,'Concurrent B');
 await Promise.all([hit(a,same),hit(d,same)]);
 await release(a,same); assert.equal(await c1,'m-audit-40');
 await release(d,same); assert.equal(await c2,'m-audit-40');
 const finalSame=await read(same); assert.equal(finalSame.titre,'Concurrent B');
 results.creationDoublon={avant:null,retours:['m-audit-40','m-audit-40'],apres:finalSame.titre};
 await point(a,'afterRead',m);await point(d,'afterRead',m);
 const high=course(a,43,'Numéro haut'),low=course(d,42,'Numéro bas');
 await Promise.all([hit(a,m),hit(d,m)]);
 await release(a,m);await high;
 const highCount=(await read(m)).compteurCours;
 await release(d,m);await low;
 const lowCount=(await read(m)).compteurCours;
 assert.deepEqual([highCount,lowCount],[43,42]);
 results.compteur={ordre:[43,42],compteurs:[highCount,lowCount],deuxDocuments:!!(await read(root+'m-audit-43'))&&!!(await read(root+'m-audit-42'))};
 const before=await versions();
 await point(a,'afterRead',stem);await point(d,'afterRead',stem);
 const w1=save(a,'Sauvegarde A'),w2=save(d,'Sauvegarde B');
 await Promise.all([hit(a,stem),hit(d,stem)]);
 await release(a,stem);await w1;
 const first=(await versions()).v3;
 await release(d,stem);await w2;
 const concurrent=await versions();
 assert.equal(first.text,'Sauvegarde A');assert.equal(concurrent.v3.text,'Sauvegarde B');assert.equal((await read(stem)).version,3);
 results.versionsConcurrentes={avant:Object.keys(before),v3Intermediaire:first.text,v3Final:concurrent.v3.text,apres:Object.keys(concurrent)};
 const oldV1=(await list(stem+'/versions')).v1;
 await repo(a,'discardArtifact',{...core(),type:'synthese'});
 const withoutHead=await versions();
 assert.equal(await read(stem),null);assert(concurrent.v3.text===withoutHead.v3.text);
 await save(a,'Recréation C');
 const recreated=await versions();
 assert.equal(recreated.v1.text,'Recréation C');assert.notEqual(recreated.v1.text,oldV1.contenu);
 await repo(a,'discardArtifact',{...core(),type:'synthese'});
 await repo(a,'restoreArtifactVersion',{...core(),type:'synthese',version:{...oldV1,id:'v1'}});
 const restored=await versions();
 assert.equal(restored.v2.text,oldV1.contenu);assert.equal(restored.v2.from,1);assert.notEqual(restored.v2.text,concurrent.v2.text);
 results.recreation={restentSansTete:Object.keys(withoutHead),v1Ecrasee:recreated.v1.text,v2Ecrasee:restored.v2.text,restaureeDepuis:restored.v2.from};
 await repo(a,'restartStep',{...core(),step:'synthese'});
 await point(a,'beforeSet',stem+'/versions/v3','fail');
 await assert.rejects(save(a,'Tête sans historique'),/Interruption/);
 const brokenHead=await read(stem);
 assert.equal(brokenHead.contenu,'Tête sans historique');assert.equal((await versions()).v3.text,'Sauvegarde B');
 assert.equal((await read(cp)).etapes.synthese.fait,false);
 results.interruptionVersion={tete:brokenHead.contenu,historiqueV3:(await versions()).v3.text,fait:false};
 const audioCourse=await course(a,45,'Audio fictif');
 const path=root+audioCourse, folder=path+'/audio';
 assert.deepEqual(await api(a,'files',folder),[]);
 await point(a,'beforeUpdate',path,'fail');
 await assert.rejects(file(a,audioCourse,['fictif.mp3']),/Interruption/);
 const orphan=await api(a,'files',folder);
 assert.equal(orphan.length,1);assert.equal((await read(path)).audioParts.length,0);
 const parts=await file(a,audioCourse,['fictif.mp3']);
 assert.equal(parts.length,1);
 await point(a,'beforeUpdate',path,'fail');
 await assert.rejects(repo(a,'deleteCourseAudioPart',{...core(audioCourse),part:parts[0],remainingParts:[]}),/Interruption/);
 const afterDelete=await api(a,'files',folder);
 assert.deepEqual(afterDelete,orphan);
 assert.equal((await read(path)).audioParts[0].id,parts[0].id);
 results.audio={objetsAvant:0,objetsApresUploadInterrompu:orphan.length,partiesApresUploadInterrompu:0,objetsApresSuppressionInterrompue:afterDelete.length,partiePointeVersFichierSupprime:true};
 console.log(JSON.stringify(results,null,2));
 await fs.writeFile('../evidence/integrity.json',JSON.stringify(results,null,2)+'\n');
} finally { await b.close(); }
})().catch(err=>{console.error(err);process.exit(1);});
```

### `sources.cjs`

<!-- filename: tools/sources.cjs -->

```js
const fs=require('node:fs/promises');
const { browser,makeContext,open,login,connect,api,repo,point,step,core,buttons,assert,base,cp,cid,u }=require('./common.cjs');
(async()=>{
 const {parseReferences}=await import('../base/src/lib/pipelineParsers.ts');
 const row=s=>'| 1 | Note | Exemple | Formulation | كتاب | Document fictif | '+s+' |';
 const results={parseur:{
   zero:parseReferences('Aucune référence détectée.').length,
   malforme:parseReferences('Sortie sans tableau').length,
   statuts:['','inconnu','non exacte','introuvable'].map(s=>[s,parseReferences(row(s))[0].statutAuto]),
   pipe:parseReferences(String.raw`| 1 | Note | A \| B | Forme fictive | كتاب | Document fictif | paraphrase |`)[0].sourceIdentifiee,
   horsTable:parseReferences('Note | Divers | Exemple | Formulation | كتاب | Document fictif | inconnu').length
 }};
 assert.deepEqual(results.parseur,{zero:0,malforme:0,statuts:[['','exacte'],['inconnu','exacte'],['non exacte','exacte'],['introuvable','introuvable']],pipe:'كتاب',horsTable:1});
 const b=await browser();
 try{
  const a=await (await makeContext(b)).newPage(), d=await (await makeContext(b)).newPage();
  await Promise.all([login(a),login(d)]);
  const sources=u(cid)+'/sources', path=u(cid)+'/traitement', refs=cp+'/references', main=refs+'/ref-01', second=refs+'/ref-02';
  const restore=async(page)=>{await open(page,sources);await page.locator('.source-card').first().waitFor();await connect(page);};
  const get=(p)=>api(d,'read',p);
  const mark=async()=>Object.fromEntries(Object.entries((await get(cp)).etapes).map(([k,v])=>[k,[v.fait,v.obsolete]]));
  await Promise.all([restore(a),restore(d)]);
  const original=await get(main);
  const initial=await mark();
  const validate=p=>buttons(p,'Valider toutes les sources');
  await a.locator('.source-card').first().locator('input').fill('Source fictive changée');
  await validate(a).click();await a.waitForURL(base+path);
  assert.equal((await get(main)).choixSource,'Source fictive changée');
  assert.deepEqual(await mark(),initial);
  await d.locator('.source-card').nth(1).locator('input').fill('Autre source fictive');
  await validate(d).click();await d.waitForURL(base+path);await connect(d);
  assert.equal((await get(main)).choixSource,original.choixSource);
  assert.equal((await get(second)).choixSource,'Autre source fictive');
  results.choixDeuxOnglets={avant:original.choixSource,apresA:'Source fictive changée',apresB:(await get(main)).choixSource,fiche:initial.fiche,image:initial.image};
  await restore(a);
  await a.locator('.source-card').first().locator('input').fill('Premier changement fictif');
  await a.locator('.source-card').nth(1).locator('input').fill('Second changement fictif');
  await point(a,'beforeUpdate',second,'fail');
  const error=a.waitForEvent('pageerror');
  await validate(a).click();await error;
  await d.waitForFunction(path=>window.audit.read(path).then(v=>v?.choixSource==='Premier changement fictif'),main);
  assert.equal((await get(second)).choixSource,'Autre source fictive');
  results.validationPartielle={premiere:(await get(main)).choixSource,seconde:(await get(second)).choixSource,route:a.url().endsWith('/sources')};
  const reset=async()=>{await open(a,path);await connect(a);a.on('dialog',d=>d.accept());};
  await reset();
  const relaunch=async(i)=>{await step(a,i).getByRole('button',{name:'Relancer',exact:true}).click();await step(a,i).locator('textarea').waitFor();};
  await relaunch(3);
  assert.deepEqual((await mark()).fiche,[true,true]);
  await step(a,3).locator('textarea').fill(row('paraphrase'));
  await step(a,3).getByRole('button',{name:'Extraire les références'}).click();await a.waitForURL(base+sources);
  assert.equal((await get(main)).valide,false);assert.equal((await get(second)).valide,true);
  results.lotCourt={ref1Valide:(await get(main)).valide,ref2Valide:(await get(second)).valide,ref2Source:(await get(second)).choixSource};
  for (const [label,text] of [['zero','Aucune référence détectée.'],['malforme','Sortie sans tableau']]){
   await open(a,path); await relaunch(3);
   await step(a,3).locator('textarea').fill(text);
   await step(a,3).getByRole('button',{name:'Extraire les références'}).click();
   await step(a,3).getByText('Fait',{exact:true}).waitFor();
   assert.equal(a.url(),base+path);
   results[label]={sources:(await mark()).sources,nombreReferences:Object.keys(await api(d,'list',refs)).length};
  }
  await api(d,'patch',cp,{'etapes.fiche.obsolete':false,'etapes.image.obsolete':false,'etapes.sources.obsolete':false});
  const synth=cp+'/artefacts/synthese';
  const old=Object.values(await api(d,'list',synth+'/versions'))[0];
  const before=await mark();
  await repo(d,'restoreArtifactVersion',{...core(),type:'synthese',version:old});
  const v=await get(synth); assert.equal(v.restoredFromVersion,old.version);
  assert.deepEqual((await mark()).sources,before.sources);assert.deepEqual((await mark()).fiche,before.fiche);
  results.restauration={depuis:old.version,version:v.version,sources:(await mark()).sources,fiche:(await mark()).fiche};
  await repo(d,'restartStep',{...core(),step:'synthese'});
  await repo(d,'saveArtifact',{...core(),type:'synthese',contenu:'Nouvelle synthèse fictive'});
  assert.deepEqual((await mark()).sources,[true,true]);assert.deepEqual((await mark()).fiche,[true,true]);
  results.relancePuisEdition={synthese:(await mark()).synthese,sources:(await mark()).sources,fiche:(await mark()).fiche};
 } finally{await b.close();}
 console.log(JSON.stringify(results,null,2));
 await fs.writeFile('../evidence/sources.json',JSON.stringify(results,null,2)+'\n');
})().catch(err=>{console.error(err);process.exit(1);});
```

### `worker.cjs`

<!-- filename: tools/worker.cjs -->

```js
const {readFileSync,writeFileSync}=require('node:fs');
const {runInNewContext}=require('node:vm');
const assert=require('node:assert/strict');
const source=readFileSync('../base/functions/index.js','utf8');
const body=source.replace(/^import .+;\r?\n/gm,'').replace(/^export const /gm,'const ');
const db=new Map(), queue=[];
const removed=Symbol('deleted');
let sequence=0, generation=0, expected='audit-owner', rejectQueue=false, pause=null;
const update=(p,data)=>{
 const merged={...(db.get(p)??{}),...data};
 for(const [k,v] of Object.entries(merged)) if(v===removed) delete merged[k];
 db.set(p,merged);
};
const ref=(p='')=>({
 p, id:p.split('/').at(-1),
 collection:n=>ref(p+'/'+n),
 doc:(n='fixture-'+(++sequence))=>ref(p+'/'+n),
 set:async(data)=>{db.set(p,data);},
 update:async(data)=>update(p,data),
 get:async()=>({exists:db.has(p),data:()=>db.get(p)})
});
const firestore={...ref(),runTransaction:async fn=>fn({
 get: r=>r.get(), set:(r,data)=>update(r.p,data),update:(r,data)=>update(r.p,data)
})};
class HttpsError extends Error{constructor(code,msg){super(msg);this.code=code;}}
const scope={
 initializeApp:()=>{},getFirestore:()=>firestore, HttpsError,
 execFile:()=>assert.fail('ffmpeg hors scénario'),promisify:fn=>fn,
 defineSecret:name=>({value:()=>name==='ALLOWED_UID'?expected:'cle-fictive'}),
 onCall:(_options,handler)=>handler,onTaskDispatched:(options,handler)=>Object.assign(handler,{options}),
 FieldValue:{serverTimestamp:()=>0,delete:()=>removed},
 getFunctions:()=>({taskQueue:()=>({enqueue:async(data)=>{
  if(rejectQueue)throw Error('File simulée indisponible');
  queue.push(data);
 }})}),
 fetch:async()=>{
  const call=++generation;
  if(pause) await pause;
  return {ok:true,json:async()=>({output_text:'Résultat fictif '+call})};
 },
 console:{error:()=>{},info:()=>{},warn:()=>{}},
 createHash:require('node:crypto').createHash,
};
const {startPipelineJob:start,processPipelineJob:process}=runInNewContext(body+'\n;({startPipelineJob,processPipelineJob});',scope);
const input={courseId:'m-audit-1',courseTitle:'Fictif',stepTitle:'Synthèse',task:'synthese',provider:'openai',model:'fictif',prompt:'Instruction fictive'};
const owner={uid:'audit-owner'},other={uid:'audit-other'};
const job=p=>'/users/'+p.uid+'/aiJobs/'+p.jobId;
(async()=>{
 const results={};
 await assert.rejects(start({data:input}),{code:'unauthenticated'});
 await assert.rejects(start({auth:other,data:input}),{code:'permission-denied'});
 assert.equal(queue.length,0);
 expected=' ';
 const unguarded=await start({auth:other,data:input});
 assert.equal(queue[0].jobId,unguarded.jobId);
 results.identite={anonyme:'unauthenticated',uidDifferent:'permission-denied',configurationVide:'entrée en file avec identité fictive différente'};
 expected=owner.uid;
 await process({data:queue[0]});
 assert.equal(db.get(job(queue[0])).status,'failed');
 assert.equal(generation,0);
 results.workerUidDifferent={status:'failed',appelsStub:generation};
 const first=await start({auth:owner,data:input});
 const second=await start({auth:owner,data:input});
 assert.notEqual(first.jobId,second.jobId);
 const task=queue[1];
 let release;
 pause=new Promise(resolve=>{release=resolve;});
 const parallel=[process({data:task}),process({data:task})];
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(generation,2);
 release();
 await Promise.all(parallel);
 const final=db.get(job(task)).text;
 await process({data:task});
 assert.equal(generation,2);
 assert.equal(db.get(job(task)).status,'failed');
 results.doublons={deuxJobs:first.jobId!==second.jobId,appelsParalleles:generation,texteFinal:final,rejeuSequentiel:db.get(job(task)).status};
 rejectQueue=true;
 await assert.rejects(start({auth:owner,data:input}),{code:'internal'});
 const failure=[...db.values()].at(-1);
 assert.equal(failure.status,'failed');
 assert.equal(failure.prompt,'Instruction fictive');
 results.echecFile={status:failure.status,promptConserve:!!failure.prompt};
 pause=new Promise(()=>{});
 void process({data:queue[2]});
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(db.get(job(queue[2])).status,'running');
 results.interruption={etatPendantAttente:db.get(job(queue[2])).status,tentativesConfigurees:process.options.retryConfig.maxAttempts};
 writeFileSync('../evidence/worker.json',JSON.stringify(results,null,2)+'\n');
 console.log(JSON.stringify(results,null,2));
})().catch(err=>{console.error(err);global.process.exit(1);});
```

### `jobs-ui.cjs`

<!-- filename: tools/jobs-ui.cjs -->

```js
const fs=require('node:fs/promises');
const {browser,makeContext,open,login,connect,api,repo,point,hit,release,step,core,buttons,assert,cp,cid,u,staff}=require('./common.cjs');
(async()=>{
 const b=await browser(),calls=[];
 const responseHeaders={'access-control-allow-origin':'http://127.0.0.1:14373','access-control-allow-headers':'authorization,content-type','access-control-allow-methods':'POST, OPTIONS'};
 let fail=true;
 async function stub(route) {
  if(!route.request().url().endsWith('/transcribeCourseAudio')) return route.abort();
  if(route.request().method()==='OPTIONS')return route.fulfill({status:204,headers:responseHeaders});
  const data=route.request().postDataJSON().data;
  const part=data.storagePath.endsWith('premiere.mp3')?1:2;
  calls.push(part);
  if(part===2&&fail)return route.fulfill({status:500,headers:responseHeaders,json:{error:{status:'INTERNAL',message:'Interruption fictive partie 2'}}});
  return route.fulfill({status:200,headers:responseHeaders,json:{result:{text:'Partie fictive '+part,model:'fixture',provider:'groq'}}});
 }
 try {
  const a=await (await makeContext(b,false,stub)).newPage(),d=await (await makeContext(b)).newPage();
  await Promise.all([login(a),login(d)]);
  await connect(d);
  const draft=staff+'/appState/treatment-'+cid;
  await api(d,'remove',draft);
  await repo(d,'restartStep',{...core(),step:'synthese'});
  await open(a,u(cid)+'/traitement');await connect(a);
  const field=step(a,2).locator('textarea');
  await field.fill('Révision locale fictive');
  await a.waitForFunction(path=>window.audit.read(path).then(v=>v?.value.results.synthese==='Révision locale fictive'),draft);
  await api(d,'put',staff+'/aiJobs/job-fictif-tardif',{status:'completed',courseId:cid,courseTitle:'Séance fictive',task:'synthese',stepTitle:'Synthèse',text:'Résultat retardé fictif',createdAt:'2099-01-01'});
  await a.waitForFunction(()=>document.querySelectorAll('.treatment-step')[2].querySelector('textarea').value==='Résultat retardé fictif');
  await a.waitForFunction(path=>window.audit.read(path).then(v=>!!v?.acknowledgedAt),staff+'/aiJobs/job-fictif-tardif');
  const stale={results:{synthese:'Valeur ancienne onglet D'},selectedAiModels:{}};
  await point(d,'beforeSet',draft);
  const delayed=api(d,'saveCloudState','treatment-'+cid,stale);
  await hit(d,draft);
  await api(a,'put',draft,{value:{results:{synthese:'Résultat worker simulé',correction:'Correction conservée attendue'}},updatedAt:'2026-12-11'});
  await release(d,draft);await delayed;
  assert.deepEqual((await api(a,'read',draft)).value,stale);
  const results={resultatTardif:{avant:'Révision locale fictive',apres:'Résultat retardé fictif',acquitte:true},brouillonEcrase:{apres:(await api(a,'read',draft)).value.results}};
  const id=await repo(d,'createCourse',{...core(),numero:49,titre:'Deux parties fictives',date:'2026-12-11'});
  await d.evaluate(async id=>{
   const files=['premiere.mp3','seconde.mp3'].map(n=>new File(['fixture'],n,{type:'audio/mpeg'}));
   await window.audit.repo.saveCourseAudioParts({professorId:'p-audit',moduleId:'m-audit',courseId:id,files});
  },id);
  await open(a,u(id)+'/traitement');
  const audio=step(a,0).locator('textarea');
  await buttons(a,'Transcrire toutes les parties').click();
  await a.getByText('Interruption fictive partie 2',{exact:true}).first().waitFor();
  assert.equal(await audio.inputValue(),'Partie fictive 1');
  fail=false;
  await buttons(a,'Transcrire toutes les parties').click();
  await a.waitForFunction(()=>document.querySelector('.treatment-step textarea')?.value==='Partie fictive 1\n\nPartie fictive 2');
  assert.deepEqual(calls,[1,2,1,2]);
  results.audio={appels:calls,premiereApresEchec:'Partie fictive 1',fin:await audio.inputValue()};
  await fs.writeFile('../evidence/jobs-ui.json',JSON.stringify(results,null,2)+'\n');
  console.log(JSON.stringify(results,null,2));
 }finally{await b.close();}
})().catch(err=>{console.error(err);process.exit(1);});
```

### `ux.cjs`

<!-- filename: tools/ux.cjs -->

```js
const fs=require('node:fs/promises');
const { browser,makeContext,open,login,connect,api,assert,cp,cid,u }=require('./common.cjs');
const long='# Séance fictive\n\n## Lecture mixte et tableau\n\n'+Array.from({length:12},(_,i)=>
  '### Démonstration '+(i+1)+'\n\nPhrase française de démonstration avec **كتاب** puis (123), et ponctuation française.\n\nهذا نص عربي تجريبي 123. القراءة بالعربية والفرنسية.\n\n> Citation entièrement fictive.\n\n| Concept | العربية | Détail |\n| --- | --- | --- |\n| '+('Légende continue '.repeat(3))+' | كتاب | '+('Colonne longue pour vérifier le défilement et la lecture. '.repeat(3))+' |\n\n').join('');
const out='../evidence/captures/';
const delay = ms => new Promise(resolve=>setTimeout(resolve,ms));
(async()=>{
 const b=await browser(process.env.ENGINE??'chromium');
 const results=[];
 await fs.mkdir(out,{recursive:true});
 try {
  for(const [label,mobile] of [['desktop',false],['mobile',true]]) {
   const c=await makeContext(b,mobile);
   // Réponse locale au téléchargement CSS de Google Fonts.
   await c.route('https://fonts.googleapis.com/**',r=>r.fulfill({contentType:'text/css',body:''}));
   await c.addInitScript(()=>{
    document.addEventListener('DOMContentLoaded',()=>{
     const link=document.createElement('link');
     link.rel='stylesheet';link.href='/audit-fonts/local.css';
     document.head.append(link);
    },{once:true});
   });
   const page=await c.newPage();
   page.setDefaultTimeout(7500);
   await login(page);await connect(page);
   if(!mobile)await api(page,'imageFixture',cp+'/images/image-1');
   const artifact=cp+'/artefacts/synthese';
   const orig=await api(page,'read',artifact);
   await api(page,'put',artifact,{...orig,contenu:long});
   const shots=[
    ['accueil','/','.dashboard-grid'],
    ['cours','/cours','.library-head'],
    ['module','/modules/m-audit','.module-page, .module-hero, .page-title'],
    ['lecture',u(cid)+'/synthese','.markdown-body h2'],
    ['revision','/revision','.revision-card'],
    ['recherche','/recherche?q=كتاب','a[href="'+u(cid)+'/synthese"]'],
    ['creation','/nouveau-cours','h1.page-title'],
    ['traitement',u(cid)+'/traitement','.treatment-step'],
    ['sources',u(cid)+'/sources','.source-card'],
    ['image','/images/'+cid+'/image-1','.image-viewer img'],
    ['prompts','/prompts','.prompt-list'],
    ['recherche-vide','/recherche?q=zzzzz','.empty-state h2'],
    ['lecture-absente',u(cid)+'/inconnu','.empty-state h2']
   ];
   for(const [name,path,selector] of shots) {
    await open(page,path);
    if(name==='accueil')await page.getByText('Enseignant fictif',{exact:false}).first().waitFor();
    await page.locator(selector).first().waitFor();
    await page.evaluate(async () => {
     await Promise.all(['400 16px Inter','600 16px "Cormorant Garamond"','400 16px Amiri'].map(font=>document.fonts.load(font,'livre كتاب')));
     await document.fonts.ready;
    });
    if(name==='image')await page.locator('.image-viewer img').first().evaluate(img=>img.decode());
    await page.screenshot({path:out+name+'-'+label+'.png',animations:'disabled'});
    if(name==='lecture') {
     const info=await page.evaluate(()=>{
      const body=document.querySelector('.markdown-body');
      const ar=body.querySelector('p.ar');
      const link=document.querySelector('.doc-head .resource-back');
      const text=document.querySelector('.doc-head h1');
      const range=document.createRange();range.selectNodeContents(link);
      const lines=[...range.getClientRects()];
      const title=text.getBoundingClientRect();
      return {viewport:[innerWidth,innerHeight],articleTop:Math.round(body.getBoundingClientRect().top),
       chevauchement:lines.some(r=>r.bottom>title.top&&r.top<title.bottom&&r.right>title.left&&r.left<title.right),
       arabe:[ar.lang,getComputedStyle(ar).direction],
       polices:[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family),
       table:body.querySelector('table').getBoundingClientRect().width,zoom:document.querySelector('meta[name=viewport]').content};
     });
     await page.locator('.markdown-body table').first().scrollIntoViewIfNeeded();
     await page.screenshot({path:out+'lecture-tableau-'+label+'.png',animations:'disabled'});
     if(mobile){
      info.geste=await page.locator('.markdown-body table').first().evaluate(el=>{
       const touch=(type,x)=>new TouchEvent(type,{bubbles:true,cancelable:true,touches:[new Touch({identifier:1,target:el,clientX:x,clientY:100})]});
       el.dispatchEvent(touch('touchstart',300));
       return el.dispatchEvent(touch('touchmove',190));
      });
     }
     await page.locator('.doc-head .resource-back').focus();
     info.focus=await page.evaluate(()=>({on:document.activeElement?.textContent?.trim(),visible:document.activeElement?.matches(':focus-visible')}));
     await page.keyboard.press('Enter');
     await page.waitForURL('**'+u(cid));
     info.retourClavier=true;
     results.push([label,name,info]);
    }
   }
   await page.route('**/google.firestore.v1.Firestore/Listen/**',async route=>{
    await delay(1200);await route.continue();
   });
   await open(page,'/revision');
   await page.getByText('Préparation des cartes...', {exact:true}).first().waitFor();
   await page.screenshot({path:out+'revision-chargement-'+label+'.png',animations:'disabled'});
   results.push([label,'captures',shots.length+2]);
   await c.close();
  }
 }finally{await b.close();}
 await fs.writeFile('../evidence/ux.json',JSON.stringify(results,null,2)+'\n');
 console.log(JSON.stringify(results,null,2));
})().catch(err=>{console.error(err);process.exit(1);});
```

### `cross-engine.cjs`

<!-- filename: tools/cross-engine.cjs -->

```js
const fs=require('node:fs/promises');
const { browser,makeContext,open,login,assert,cid,u }=require('./common.cjs');
const axe=require.resolve('axe-core/axe.min.js');
(async()=>{
 const engine=process.env.ENGINE??'chromium';
 const b=await browser(engine),results=[];
 try {
  for(const [label,mobile] of [['desktop',false],['mobile',true]]) {
   const context=await makeContext(b,mobile);
   const p=await context.newPage();
   await login(p);
   await open(p,u(cid)+'/synthese');
   await p.locator('.markdown-body p.ar').first().waitFor();
   await p.addStyleTag({url:'http://127.0.0.1:14373/audit-fonts/local.css'});
   await p.evaluate(async()=>{ await Promise.all(['400 16px Inter','600 16px "Cormorant Garamond"','400 16px Amiri'].map(font=>document.fonts.load(font,'livre كتاب'))); });
   const stats=await p.evaluate(()=>{
    const ar=document.querySelector('.markdown-body p.ar');
    const t=document.querySelector('.markdown-body table');
    return {rtl:getComputedStyle(ar).direction, lang:ar.lang, table:[t.clientWidth,t.scrollWidth], viewport:[innerWidth,innerHeight], polices:new Set([...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family)).size};
   });
   assert.equal(stats.rtl,'rtl');
   assert.equal(stats.polices,3);
   await p.addScriptTag({path:axe});
   stats.axe=await p.evaluate(async()=>(await axe.run()).violations.map(v=>[v.id,v.nodes.length]));
   if(engine==='webkit') {
    await p.locator('.markdown-body table').first().scrollIntoViewIfNeeded();
    await p.screenshot({path:'../evidence/captures/webkit-tableau-'+label+'.png',animations:'disabled'});
   }
   await p.locator('.doc-head .resource-back').focus();
   await p.keyboard.press('Enter');
   await p.waitForURL('**'+u(cid));
   await open(p,'/recherche?q=كتاب');
   await p.locator('a[href="'+u(cid)+'/synthese"]').first().waitFor();
   await open(p,u(cid)+'/sources');
   await p.locator('.source-card').first().waitFor();
   results.push({engine,version:b.version(),viewport:label,retourClavier:true,rechercheArabe:true,vueSources:true,...stats});
   await context.close();
  }
 } finally {await b.close();}
 await fs.writeFile('../evidence/'+engine+'.json',JSON.stringify(results,null,2)+'\n');
 console.log(JSON.stringify(results,null,2));
})().catch(err=>{console.error(err);process.exit(1);});
```

### `backup.cjs`

<!-- filename: tools/backup.cjs -->

```js
const fs=require('node:fs/promises');
const {createHash}=require('node:crypto');
const JSZip=require('../base/node_modules/jszip');
const {browser,makeContext,open,login,connect,api,assert,cp,cid,m,staff}=require('./common.cjs');
const images=cp+'/images';
const hash=v=>createHash('sha256').update(v).digest('hex');
const normalize=v=>{
 if(Array.isArray(v))return v.map(normalize);
 if(v&&typeof v==='object')return Object.fromEntries(Object.keys(v).sort().map(k=>[k,normalize(v[k])]));
 return v;
};
(async()=>{
 const phase=process.argv[2]??'archive';
 assert(['archive','avant','apres'].includes(phase));
 const b=await browser();
 try{
  const c=await makeContext(b);
  await c.route('**/audit-omise.png',r=>r.fulfill({status:404,body:'Fixture indisponible'}));
  const page=await c.newPage();await login(page);await connect(page);
  const local=(method,...args)=>api(page,method,...args);
  const read=p=>local('read',p);
  if(phase==='archive'){
   await local('put',images+'/image-inaccessible',{url:'http://127.0.0.1:14373/audit-omise.png',promptUtilise:'Fixture',ordre:5,verification:{faite:false,conforme:false,defauts:[]},createdAt:'2026-12-11'});
   await open(page,'/modules/m-audit');
   const dl=page.waitForEvent('download');
   await page.getByRole('button',{name:'Exporter le module',exact:true}).click();
   const zip=await JSZip.loadAsync(await fs.readFile(await (await dl).path()));
   await connect(page);
   const name=Object.keys(zip.files).find(n=>n.endsWith('/module.json'));
   const metadata=JSON.parse(await zip.file(name).async('string'));
   const course=metadata.cours.find(e=>e.id===cid);
   const files=Object.keys(zip.files).filter(n=>!zip.files[n].dir);
   const rebuilt={};
   for(const [type,folder] of Object.entries({synthese:'syntheses',fiche:'fiches',transcription_corrigee:'transcriptions'})){
    const path=files.find(n=>n.startsWith('m-audit/'+folder+'/01-'));
    const bytes=await zip.file(path).async('string');
    assert.equal(bytes,(await read(cp+'/artefacts/'+type)).contenu);
    rebuilt[type]='texte identique';
   }
   assert.equal(course.images.length,3);assert.equal(files.filter(n=>n.includes('/images/')).length,2);
   assert(course.artefacts.some(a=>a.type==='transcription_brute'));
   assert(!files.some(n=>/brute|references|versions|audio|prompts/.test(n)));
   const result={reconstructionMemoire:rebuilt,imagesAnnoncees:course.images.length,imagesArchivees:files.filter(n=>n.includes('/images/')).length,
     artefactsAnnonces:course.artefacts.map(x=>x.type).sort(),fichiers:files.sort()};
   await fs.writeFile('../evidence/zip.json',JSON.stringify(result,null,2)+'\n');
   console.log(JSON.stringify(result,null,2));
  } else {
   const collections=[m+'/cours',cp+'/artefacts',cp+'/artefacts/synthese/versions',cp+'/references',images,'prompts','vocabulaire','reviewMarks',staff+'/aiJobs',staff+'/appState'];
   const data={};
   for(const k of collections){
    const members=await local('list',k);
    data[k]={n:Object.keys(members).length,sha256:hash(JSON.stringify(normalize(members)))};
   }
   const audioDir=m+'/cours/m-audit-45/audio';
   const files=[...(await local('files',cp+'/images')).map(n=>cp+'/images/'+n),...(await local('files',audioDir)).map(n=>audioDir+'/'+n)];
   const media=[];
   for(const p of files)media.push(await local('sha256File',p));
   const snapshot={collections:data,media:media.sort(),lectureAuthentifiee:true};
   if(phase==='apres')assert.deepEqual(snapshot,JSON.parse(await fs.readFile('../evidence/backup-avant.json','utf8')));
   await fs.writeFile('../evidence/backup-'+phase+'.json',JSON.stringify(snapshot,null,2)+'\n');
   console.log(phase,collections.length,'collections,',media.length,'objets :',phase==='apres'?'empreintes identiques':'empreintes enregistrées');
  }
 }finally{await b.close();}
})().catch(err=>{console.error(err);process.exit(1);});
```
