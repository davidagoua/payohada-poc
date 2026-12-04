import {describe,it,expect} from 'vitest';import {buildLoanSchedule} from '../lib/payroll/loan-schedule';
describe('Échéancier prêt',()=>{it('termine le prêt sans dépasser le solde',()=>{const r=buildLoanSchedule(100000,30000,new Date('2026-09-01'));expect(r).toHaveLength(4);expect(r[3].installment).toBe(10000);expect(r[3].closing).toBe(0)})});
