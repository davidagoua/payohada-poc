import { PayrollInput, PayrollOutput } from './types';
import {calculateCIPayroll} from './countries/ci/engine';
export const ENGINE_VERSION='0.5.0-pilot-ci';
export type ExtendedPayrollInput=PayrollInput & {taxableBonus?:number;contributoryBonus?:number;nonTaxableBonus?:number;familyParts?:number;expatriate?:boolean;atmpRate?:number};
/** Pack CI pilote + fallback démonstration pour les autres pays. */
export function calculatePayroll(input:ExtendedPayrollInput):PayrollOutput {
  if(input.country==='CI'){
    return calculateCIPayroll({baseSalary:input.gross,taxableEarnings:input.taxableBonus??input.bonus,contributoryEarnings:input.contributoryBonus??input.bonus,nonTaxableEarnings:input.nonTaxableBonus||0,absenceDeduction:input.absenceDeduction,loanDeduction:input.loanDeduction,familyParts:input.familyParts,expatriate:input.expatriate,atmpRate:input.atmpRate}) as PayrollOutput;
  }
  const absence=Math.max(0,input.absenceDeduction||0); const grossPay=Math.max(0,input.gross+input.bonus-absence);
  const statutoryDemo=Math.round(grossPay*0.08),loan=Math.max(0,input.loanDeduction||0),employeeDeductions=statutoryDemo+loan,employerCharges=Math.round(grossPay*0.16),netPay=Math.max(0,grossPay-employeeDeductions);
  return {grossPay,employeeDeductions,employerCharges,netPay,rulePackVersion:`${input.country}-DEMO-2026.09`,lines:[{code:'BASE',label:'Salaire de base',amount:input.gross,type:'EARNING'},{code:'RET_DEMO',label:'Retenues démo non réglementaires',amount:-statutoryDemo,type:'DEDUCTION'}]};
}
