export type LoanScheduleRow={number:number;dueDate:string;opening:number;installment:number;closing:number};
export function buildLoanSchedule(principal:number,installment:number,startDate:Date){
  if(principal<=0||installment<=0)throw new Error('Montants invalides');
  const rows:LoanScheduleRow[]=[]; let balance=principal, n=1, d=new Date(Date.UTC(startDate.getUTCFullYear(),startDate.getUTCMonth(),1));
  while(balance>0&&n<=600){const pay=Math.min(installment,balance);const closing=Math.max(0,balance-pay);rows.push({number:n,dueDate:d.toISOString().slice(0,10),opening:balance,installment:pay,closing});balance=closing;d=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,1));n++;}
  return rows;
}
