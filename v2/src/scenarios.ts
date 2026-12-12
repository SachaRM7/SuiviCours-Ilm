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
};
export type Scenario = keyof typeof scenarios;
