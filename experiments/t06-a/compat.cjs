// Rejeu indépendant des mutations du parent commun.
const {demo, project} = require('./contract.cjs');
for (const [label, patch, expected] of require('./vectors.json')) {
  const {specs, authority} = demo();
  Object.assign(specs[0].parent, patch);
  let accepted = true;
  try {
    project(JSON.stringify(specs[0]), authority);
  } catch (error) {
    if (error.message !== 'dépendance') throw error;
    accepted = false;
  }
  if (accepted !== expected) throw Error(label);
  console.log(label, accepted ? 'admis' : 'refus');
}
