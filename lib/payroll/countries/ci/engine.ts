import {CI_RULES,CI_RULE_PACK_VERSION} from './rules';

export type CIPayrollInput={
  baseSalary:number; taxableEarnings:number; contributoryEarnings:number;
  nonTaxableEarnings?:number; absenceDeduction?:number; loanDeduction?:number;
  familyParts?:number; expatriate?:boolean; atmpRate?:number;
};
export type CIPayrollLine={code:string;label:string;amount:number;type:'EARNING'|'DEDUCTION'|'EMPLOYER_CHARGE'|'INFORMATION'};

const round=(n:number)=>Math.round((n+Number.EPSILON)*100)/100;
export function ciProgressiveTax(monthlyTaxable:number){
  let remaining=Math.max(0,monthlyTaxable), previous=0, total=0;
  for(const b of CI_RULES.its.brackets){
    const width=b.upTo===Infinity?remaining:Math.max(0,Math.min(remaining,b.upTo-previous));
    total+=width*b.rate; remaining-=width; previous=b.upTo;
    if(remaining<=0)break;
  }
  return round(total);
}
export function ciRicf(parts:number){
  const normalized=Math.min(5,Math.max(1,Math.round(parts*2)/2));
  return CI_RULES.its.ricfMonthly[String(normalized)]||0;
}
export function calculateCIPayroll(i:CIPayrollInput){
  const absence=Math.max(0,i.absenceDeduction||0), loan=Math.max(0,i.loanDeduction||0);
  const taxableGross=Math.max(0,i.baseSalary+i.taxableEarnings-absence);
  const contributoryGross=Math.max(0,i.baseSalary+i.contributoryEarnings-absence);
  const nonTaxable=Math.max(0,i.nonTaxableEarnings||0);
  const grossPay=taxableGross+nonTaxable;
  const cnpsPensionBase=Math.min(Math.max(contributoryGross,CI_RULES.cnps.minimumMonthlyBase),CI_RULES.cnps.pensionMonthlyCeiling);
  const otherBase=Math.min(Math.max(contributoryGross,CI_RULES.cnps.minimumMonthlyBase),CI_RULES.cnps.otherBranchesMonthlyCeiling);
  const employeePension=round(cnpsPensionBase*CI_RULES.cnps.pensionEmployeeRate);
  const employerPension=round(cnpsPensionBase*CI_RULES.cnps.pensionEmployerRate);
  const family=round(otherBase*CI_RULES.cnps.familyBenefitsEmployerRate);
  const maternity=round(otherBase*CI_RULES.cnps.maternityEmployerRate);
  const rawAtmp=i.atmpRate??CI_RULES.cnps.atmpEmployerRateMin;
  if(rawAtmp<CI_RULES.cnps.atmpEmployerRateMin||rawAtmp>CI_RULES.cnps.atmpEmployerRateMax) throw new Error('CI_ATMP_RATE_OUT_OF_RANGE');
  const atmp=round(otherBase*rawAtmp);
  const incomeTaxGross=ciProgressiveTax(taxableGross);
  const ricf=ciRicf(i.familyParts??1);
  const its=round(Math.max(0,incomeTaxGross-ricf));
  const employerTax=round(taxableGross*(i.expatriate?CI_RULES.its.employerContributionExpatriate:CI_RULES.its.employerContributionLocal));
  const employeeDeductions=round(employeePension+its+loan);
  const employerCharges=round(employerPension+family+maternity+atmp+employerTax);
  const netPay=round(Math.max(0,grossPay-employeeDeductions));
  const lines:CIPayrollLine[]=[
    {code:'BASE',label:'Salaire de base',amount:i.baseSalary,type:'EARNING'},
    ...(i.taxableEarnings?[{code:'VAR_TAX',label:'Éléments variables imposables',amount:i.taxableEarnings,type:'EARNING' as const}]:[]),
    ...(nonTaxable?[{code:'VAR_NONTAX',label:'Éléments non imposables',amount:nonTaxable,type:'EARNING' as const}]:[]),
    ...(absence?[{code:'ABSENCE',label:'Retenue absence',amount:-absence,type:'DEDUCTION' as const}]:[]),
    {code:'CNPS_RET_SAL',label:'CNPS retraite - part salariale',amount:-employeePension,type:'DEDUCTION'},
    {code:'ITS',label:'Impôt sur traitements et salaires',amount:-its,type:'DEDUCTION'},
    ...(loan?[{code:'PRET',label:'Échéance prêt / avance',amount:-loan,type:'DEDUCTION' as const}]:[]),
    {code:'CNPS_RET_PAT',label:'CNPS retraite - part employeur',amount:employerPension,type:'EMPLOYER_CHARGE'},
    {code:'CNPS_PF',label:'CNPS prestations familiales',amount:family,type:'EMPLOYER_CHARGE'},
    {code:'CNPS_MAT',label:'CNPS assurance maternité',amount:maternity,type:'EMPLOYER_CHARGE'},
    {code:'CNPS_ATMP',label:'CNPS AT/MP',amount:atmp,type:'EMPLOYER_CHARGE'},
    {code:'CE',label:'Contribution employeur',amount:employerTax,type:'EMPLOYER_CHARGE'},
  ];
  return {grossPay,employeeDeductions,employerCharges,netPay,rulePackVersion:CI_RULE_PACK_VERSION,lines,details:{taxableGross,contributoryGross,cnpsPensionBase,otherBase,incomeTaxGross,ricf,its,employeePension,employerPension,family,maternity,atmp,employerTax}};
}
