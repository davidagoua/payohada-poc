export type PayrollInput={country:string;gross:number;bonus:number;absenceDeduction?:number;loanDeduction?:number};
export type PayrollLine={code:string;label:string;amount:number;type:string};
export type PayrollOutput={grossPay:number;employeeDeductions:number;netPay:number;employerCharges:number;rulePackVersion:string;lines:PayrollLine[]};
