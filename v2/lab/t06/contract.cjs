// Port local. Le catalogue et les droits appartiennent à l'autorité simulée.
const {isDeepStrictEqual: same} = require('node:util');
const reference = {
  schema:'ilm.pu2/1', synthetic:true, account:'demo', professor:'prof',
  module:'formes', course:'atelier', source:'fixture', revision:1, unit:'rectangle',
  version:1, voice:'teacher', reference:'unspecified', status:'available', epoch:1
};
const glossary = structuredClone(require('./glossary.json'));
const translation = {
  schema:'ilm.glossary/1', id:'atelier-ar', account:'demo', voice:'lab',
  version:1, epoch:1, status:'available', synthetic:true
};
const catalog = structuredClone(require('./catalog.json'));

function check(ok, reason) {
  if (!ok) throw Error(reason);
}

function fields(o, keys) {
  check(o && Object.getPrototypeOf(o) === Object.prototype &&
    same(Object.keys(o).sort(), keys.split(' ').sort()), 'champs');
}

// Entrée JSON en octets UTF-8 bornés. Ne jamais interpréter des objets JS actifs.
function decode(raw) {
  check(typeof raw === 'string' && Buffer.byteLength(raw) <= 8192, 'taille');
  // Limite avant de construire ou sérialiser un objet imbriqué hostile.
  let level = 0;
  for (const c of raw.replace(/"(?:[^"\\]|\\.)*"/g, '')) {
    if (c === '{' || c === '[') check(++level <= 3, 'imbrication');
    if (c === '}' || c === ']') --level;
  }
  const spec = JSON.parse(raw);
  // Profil JSON compact du port expérimental (exclut aussi les clés en double).
  check(JSON.stringify(spec) === raw, 'encodage');
  fields(spec, 'schema id version kind title parent translation rows');
  check(spec.schema === 'ilm.graphic/1' && Number.isSafeInteger(spec.version) &&
    spec.version > 0 && typeof spec.id === 'string' && /^[a-z]{1,24}$/.test(spec.id), 'version');
  check(same(spec.parent, reference), 'dépendance');
  check(same(spec.translation, translation), 'traduction');
  const {kind, rows} = spec;
  check(['carte','diagramme','relation','chronologie','tableau'].includes(kind), 'forme');
  check(Array.isArray(rows) && rows.length >= 2 && rows.length <= 12, 'nœuds');
  check(kind !== 'relation' || rows.length === 2, 'paire');
  function label(value, max) {
    check(typeof value === 'string' && value.length <= max &&
      /^[\p{L}\p{M}\p{N} &()’',.×=\-]+$/u.test(value) &&
      value.trim() === value && !value.includes('  '), 'libellé');
  }
  label(spec.title, 100);
  const levels = [];
  rows.forEach((row, i) => {
    fields(row, 'fr ar from link');
    label(row.fr, 180);
    label(row.ar, 180);
    const {from, link} = row;
    if (!i || kind === 'tableau') {
      check(from === 0 && link === '', 'racine');
    } else {
      check(Number.isSafeInteger(from) && from > 0 && from <= i &&
        (kind === 'carte' || from === i), 'lien');
      label(link, 40);
    }
    levels[i] = from ? levels[from - 1] + 1 : 0;
    check(levels[i] <= 4, 'profondeur');
  });
  return spec;
}

function project(raw, authority) {
  const spec = decode(raw);
  fields(authority, 'account read export current lexicon grants');
  check(authority.account === reference.account && authority.read === true &&
    authority.export === true, 'droits');
  check(same(authority.current, reference) && authority.current.status === 'available',
    'parent retiré ou périmé');
  check(same(authority.lexicon, translation) && same(glossary.ref, translation), 'glossaire');
  // Unité de publication = support entier (condition comprise).
  // Les formes et les contenus admis sont épinglés indépendamment de la demande.
  const approved = catalog.find(s => s.id === spec.id);
  check(approved && same(spec, {...approved, parent:reference, translation}), 'support non conforme');
  check(spec.rows.every(r => glossary.pairs.some(pair =>
    pair.fr === r.fr && pair.ar === r.ar)), 'traduction hors glossaire');
  check(Array.isArray(authority.grants) && authority.grants.length <= catalog.length &&
    new Set(authority.grants.map(g => g?.id)).size === authority.grants.length &&
    authority.grants.every(g => catalog.some(c => same(g, {id:c.id, version:c.version}))) &&
    authority.grants.some(g => same(g, {id:spec.id, version:spec.version})), 'support retiré');
  return spec;
}

function demo() {
  const specs = catalog.map(s => ({...s, parent:structuredClone(require('./pu2.json')), translation:structuredClone(glossary.ref)}));
  return structuredClone({
    specs,
    authority: {account:reference.account, read:true, export:true, current:reference, lexicon:translation,
      grants:catalog.map(({id,version}) => ({id,version}))}
  });
}

module.exports = {demo, project};
