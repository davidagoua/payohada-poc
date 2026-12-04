/**
 * Côte d'Ivoire - pack pilote 2026.
 * Sources officielles de référence consultées avant intégration :
 * - CNPS : https://www.cnps.ci/wp-content/uploads/2023/01/NOUVEAU-PLAFOND-DES-COTISATIONS-SOCIALES-DE-LA-CNPS.pdf
 * - DGI : https://www.dgi.gouv.ci/assets/documents/LE%20SYSTEME%20FISCAL%20IVOIRIEN.pdf
 * - DGI doctrine 2024 : note n°00026/MFB/DGI/DLCD du 03/01/2024
 * - DGI BODGI 2025 : maintien contribution employeur 2,8% local / 12% expatrié.
 *
 * IMPORTANT : ce pack est un pilote logiciel. Son activation en production exige une
 * validation écrite d'un expert paie/fiscal ivoirien et la vérification de l'annexe fiscale
 * applicable à la période de paie.
 */
export const CI_RULE_PACK_VERSION = 'CI-PILOT-2026.09';
export const CI_RULES = {
  currency: 'XOF',
  cnps: {
    minimumMonthlyBase: 75_000,
    otherBranchesMonthlyCeiling: 75_000,
    pensionMonthlyCeiling: 3_375_000,
    familyBenefitsEmployerRate: 0.05,
    maternityEmployerRate: 0.0075,
    pensionEmployeeRate: 0.063,
    pensionEmployerRate: 0.077,
    atmpEmployerRateMin: 0.02,
    atmpEmployerRateMax: 0.05,
  },
  its: {
    brackets: [
      { upTo: 75_000, rate: 0 },
      { upTo: 240_000, rate: 0.16 },
      { upTo: 800_000, rate: 0.21 },
      { upTo: 2_400_000, rate: 0.24 },
      { upTo: 8_000_000, rate: 0.28 },
      { upTo: Number.POSITIVE_INFINITY, rate: 0.32 },
    ],
    ricfMonthly: { '1':0,'1.5':5500,'2':11000,'2.5':16500,'3':22000,'3.5':27500,'4':33000,'4.5':38500,'5':44000 } as Record<string,number>,
    employerContributionLocal: 0.028,
    employerContributionExpatriate: 0.12,
  },
} as const;
