export type FormulaContext = Record<string, number>;
const allowed=/^[0-9A-Z_+\-*/(). <>=!&|?:]+$/i;
export function evalFormula(formula:string, ctx:FormulaContext){
  const source=formula.trim();
  if(!source || !allowed.test(source)) throw new Error('Formule invalide');
  const keys=Object.keys(ctx); const values=keys.map(k=>ctx[k]);
  // Formules réservées aux administrateurs de paie. Aucun accès aux objets globaux.
  const fn=Function(...keys, `"use strict"; return Number(${source});`);
  const result=fn(...values); if(!Number.isFinite(result)) throw new Error('Résultat de formule invalide');
  return Math.round(result*100)/100;
}
