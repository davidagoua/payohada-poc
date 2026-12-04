import {describe,it,expect} from 'vitest';
import {ciProgressiveTax,ciRicf,calculateCIPayroll} from '../lib/payroll/countries/ci/engine';
describe('Pack CI pilote',()=>{
  it('applique le barème progressif',()=>{expect(ciProgressiveTax(75_000)).toBe(0);expect(ciProgressiveTax(240_000)).toBe(26_400);expect(ciProgressiveTax(500_000)).toBe(81_000)});
  it('applique la RICF',()=>{expect(ciRicf(1)).toBe(0);expect(ciRicf(3.5)).toBe(27_500);expect(ciRicf(9)).toBe(44_000)});
  it('calcule un cas pilote',()=>{const r=calculateCIPayroll({baseSalary:500_000,taxableEarnings:0,contributoryEarnings:0,familyParts:3.5,atmpRate:.02});expect(r.details.incomeTaxGross).toBe(81_000);expect(r.details.its).toBe(53_500);expect(r.rulePackVersion).toContain('CI-PILOT')});
  it('bloque un taux ATMP hors plage',()=>{expect(()=>calculateCIPayroll({baseSalary:500_000,taxableEarnings:0,contributoryEarnings:0,atmpRate:.06})).toThrow('CI_ATMP_RATE_OUT_OF_RANGE')});
});
