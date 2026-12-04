export type ControlIssue={code:string;severity:'BLOCKING'|'WARNING';employeeId?:string;message:string};
export function payrollControls(current:any[], previous:any[]=[]):ControlIssue[]{
 const issues:ControlIssue[]=[]; const prev=new Map(previous.map(x=>[x.employeeId,x]));
 for(const r of current){
   if(r.netPay<0) issues.push({code:'NEGATIVE_NET',severity:'BLOCKING',employeeId:r.employeeId,message:`Net négatif : ${r.employeeNumber}`});
   if(Math.abs(r.variables)>Math.max(1,r.base)*.25) issues.push({code:'HIGH_VARIABLE',severity:'WARNING',employeeId:r.employeeId,message:`Variables > 25% du salaire de base : ${r.employeeNumber}`});
   const p:any=prev.get(r.employeeId); if(p?.netPay && Math.abs(r.netPay-p.netPay)/Math.abs(p.netPay)>.2) issues.push({code:'NET_VARIATION',severity:'WARNING',employeeId:r.employeeId,message:`Variation du net > 20% vs run précédent : ${r.employeeNumber}`});
 }
 return issues;
}
