# Checklist réglementaire — Côte d’Ivoire

## Paramètres déjà codés dans le pack pilote

- SMIG / plancher social de référence : 75 000 FCFA.
- Plafond mensuel retraite CNPS : 3 375 000 FCFA.
- Plafond mensuel autres branches CNPS : 75 000 FCFA.
- Retraite : 6,3 % salarié et 7,7 % employeur.
- Prestations familiales : 5 % employeur.
- Assurance maternité : 0,75 % employeur.
- AT/MP : 2 % à 5 %, paramètre obligatoire par dossier.
- ITS mensuel progressif : 0 %, 16 %, 21 %, 24 %, 28 %, 32 %.
- RICF mensuelle : 0 à 44 000 FCFA selon 1 à 5 parts.
- Contribution employeur : 2,8 % personnel local, 12 % expatrié.

## Sources de référence

1. CNPS — communiqué sur le nouveau plafond des cotisations sociales consécutif au SMIG de 75 000 FCFA, applicable depuis le 1er janvier 2023.
2. DGI — « Le système fiscal ivoirien », barème ITS et RICF.
3. DGI — note n°00026/MFB/DGI/DLCD du 3 janvier 2024 sur la réforme des ITS.
4. DGI — BODGI 2025, article 16 : maintien des taux d’usage de la contribution employeur 2,8 % / 12 %.

## Validation obligatoire avant activation

- [ ] Relecture des paramètres par un expert paie/fiscal ivoirien.
- [ ] Vérification de l’annexe fiscale applicable à l’année de paie.
- [ ] Validation des assiettes exactes par type de rubrique.
- [ ] Validation des exemptions et avantages en nature.
- [ ] Validation des cas expatriés.
- [ ] Validation des seuils/plafonds CNPS et régularisations annuelles.
- [ ] Validation DISA et déclarations périodiques.
- [ ] Comparaison d’au moins 20 bulletins de référence anonymisés.
- [ ] Tests de non-régression signés.
- [ ] Validation finale du cabinet pilote.

Le script `npm run regulatory:activate:ci` refuse l’activation si un cas `RulePackValidation` reste non validé.
