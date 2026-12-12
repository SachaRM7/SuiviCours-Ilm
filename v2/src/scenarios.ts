export const scenarios = {
  normal: "Lecture libre",
  long: "Titre long",
  partial: "Publication partielle",
  suspended: "Supports suspendus",
  old: "Version ancienne",
  empty: "Bibliothèque vide",
  loading: "Chargement en attente",
  error: "Erreur de lecture",
  denied: "Accès refusé",
  production: "Production autonome",
  incident: "Coût incertain et reprise",
  ambiguous: "Rattachement à préciser",
  manual: "Secours volontaires",
};
export type Scenario = keyof typeof scenarios;
