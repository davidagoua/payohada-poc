import {PrismaClient,OrgType,MemberRole,PayrollStatus,RubricKind,RegulatoryStatus} from '@prisma/client';import bcrypt from 'bcryptjs';
const db=new PrismaClient();
async function main(){
 const passwordHash=await bcrypt.hash('Demo2026!',12);
 const owner=await db.user.upsert({where:{email:'admin@payohada.cloud'},update:{passwordHash,name:'Admin Paie'},create:{email:'admin@payohada.cloud',passwordHash,name:'Admin Paie'}});
 const approver=await db.user.upsert({where:{email:'validation@payohada.cloud'},update:{passwordHash,name:'Responsable validation'},create:{email:'validation@payohada.cloud',passwordHash,name:'Responsable validation'}});
 const org=await db.organization.upsert({where:{id:'org-demo'},update:{name:'Cabinet Démo PAYOHADA'},create:{id:'org-demo',name:'Cabinet Démo PAYOHADA',type:OrgType.ACCOUNTING_FIRM}});
 await db.membership.upsert({where:{organizationId_userId:{organizationId:org.id,userId:owner.id}},update:{role:MemberRole.OWNER},create:{organizationId:org.id,userId:owner.id,role:MemberRole.OWNER}});
 await db.membership.upsert({where:{organizationId_userId:{organizationId:org.id,userId:approver.id}},update:{role:MemberRole.APPROVER},create:{organizationId:org.id,userId:approver.id,role:MemberRole.APPROVER}});
 const dossier=await db.dossier.upsert({where:{id:'dossier-demo-ci'},update:{},create:{id:'dossier-demo-ci',organizationId:org.id,name:'Entreprise Démo CI',countryCode:'CI',currency:'XOF',legalIdentifier:'DEMO-CI-001',email:'paie@entreprise-demo.ci',cnpsEmployerNumber:'CNPS-DEMO',taxAccountNumber:'CC-DEMO',atmpRate:0.02}});
 const extraDossiers=[
  {id:'dossier-atlas-ci',name:'ATLAS DISTRIBUTION CI',legalIdentifier:'CI-ABJ-ATLAS-001',employees:4,status:PayrollStatus.VARIABLES_READY},
  {id:'dossier-korhogo-ci',name:'KORHOGO SERVICES',legalIdentifier:'CI-KGO-SRV-001',employees:3,status:PayrollStatus.VALIDATED},
  {id:'dossier-lagune-ci',name:'LAGUNE DIGITAL',legalIdentifier:'CI-ABJ-LAG-001',employees:3,status:PayrollStatus.CLOSED}
 ];
 for(const x of extraDossiers){
  const d=await db.dossier.upsert({where:{id:x.id},update:{name:x.name},create:{id:x.id,organizationId:org.id,name:x.name,countryCode:'CI',currency:'XOF',legalIdentifier:x.legalIdentifier,atmpRate:0.02}});
  for(let i=1;i<=x.employees;i++){
   const num=`${x.id.slice(8,13).toUpperCase()}-${String(i).padStart(3,'0')}`;
   const e=await db.employee.upsert({where:{dossierId_employeeNumber:{dossierId:d.id,employeeNumber:num}},update:{},create:{dossierId:d.id,employeeNumber:num,firstName:['Aya','Koffi','Mariam','Serge'][i-1]||'Demo',lastName:x.name.split(' ')[0],hireDate:new Date('2025-01-01'),familyParts:1}});
   if(await db.contract.count({where:{employeeId:e.id}})===0)await db.contract.create({data:{employeeId:e.id,type:'CDI',startDate:new Date('2025-01-01'),baseSalary:300000+i*75000,currency:'XOF',status:'ACTIVE'}});
  }
  await db.payrollPeriod.upsert({where:{dossierId_year_month:{dossierId:d.id,year:2026,month:9}},update:{status:x.status},create:{dossierId:d.id,year:2026,month:9,status:x.status}});
 }

 const emps=[['EMP-001','Awa','Koné',450000],['EMP-002','Moussa','Diop',625000],['EMP-003','Clarisse','N.',380000]] as const;
 for(const [num,first,last,salary] of emps){const e=await db.employee.upsert({where:{dossierId_employeeNumber:{dossierId:dossier.id,employeeNumber:num}},update:{},create:{dossierId:dossier.id,employeeNumber:num,firstName:first,lastName:last,email:`${first.toLowerCase()}@example.com`,hireDate:new Date('2025-01-01'),familyParts:num==='EMP-001'?2.5:num==='EMP-002'?3.5:1,expatriate:false}});if(await db.contract.count({where:{employeeId:e.id}})===0)await db.contract.create({data:{employeeId:e.id,type:'CDI',startDate:new Date('2025-01-01'),baseSalary:salary,currency:'XOF'}})}
 const rubrics=[['PRIME','Prime / gratification',RubricKind.EARNING,true,true],['TRANSPORT','Prime transport',RubricKind.EARNING,false,false],['ABSENCE','Retenue absence',RubricKind.DEDUCTION,false,false]] as const;
 for(const [code,label,kind,taxable,contributory] of rubrics)await db.payrollRubric.upsert({where:{dossierId_code:{dossierId:dossier.id,code}},update:{label,kind,taxable,contributory},create:{dossierId:dossier.id,code,label,kind,taxable,contributory}});
 const pack=await db.countryRulePack.upsert({where:{countryCode_version:{countryCode:'CI',version:'CI-PILOT-2026.09'}},update:{status:RegulatoryStatus.REVIEW},create:{countryCode:'CI',version:'CI-PILOT-2026.09',effectiveFrom:new Date('2026-01-01'),status:RegulatoryStatus.REVIEW,rules:{countryName:"Côte d'Ivoire",currency:'XOF',requiresLegalValidation:true,parameters:{cnps:{minimumMonthlyBase:75000,otherBranchesMonthlyCeiling:75000,pensionMonthlyCeiling:3375000,pensionEmployeeRate:0.063,pensionEmployerRate:0.077,familyBenefitsEmployerRate:0.05,maternityEmployerRate:0.0075,atmpRateRange:[0.02,0.05]},its:{brackets:[[75000,0],[240000,0.16],[800000,0.21],[2400000,0.24],[8000000,0.28],[null,0.32]],employerLocal:0.028,employerExpatriate:0.12}}},sourceSnapshot:{cnps:'Communiqué nouveau plafond CNPS suite SMIG 75 000 FCFA, effet 01/01/2023',dgi:'Système fiscal ivoirien + doctrine ITS 2024',bodgi2025:'Maintien contribution employeur 2,8% local / 12% expatrié'},reviewedBy:null}});
 if(await db.rulePackValidation.count({where:{countryRulePackId:pack.id}})===0)await db.rulePackValidation.createMany({data:[
  {countryRulePackId:pack.id,name:'ITS 240 000 - 1 part',input:{taxable:240000,parts:1},expected:{taxGross:26400,ricf:0,taxNet:26400},passed:true,executedAt:new Date()},
  {countryRulePackId:pack.id,name:'ITS 500 000 - 3,5 parts',input:{taxable:500000,parts:3.5},expected:{taxGross:81000,ricf:27500,taxNet:53500},passed:true,executedAt:new Date()},
  {countryRulePackId:pack.id,name:'Plafond retraite CNPS',input:{contributoryGross:4000000},expected:{pensionBase:3375000},passed:true,executedAt:new Date()},
  {countryRulePackId:pack.id,name:'AT/MP dossier pilote',input:{rate:0.02},expected:{allowed:true},passed:true,executedAt:new Date()},
  {countryRulePackId:pack.id,name:'Recette cabinet pilote',input:{},expected:{signed:true},passed:false,notes:'À valider avec un expert-comptable / gestionnaire de paie ivoirien.'}
 ]});
 const period=await db.payrollPeriod.upsert({where:{dossierId_year_month:{dossierId:dossier.id,year:2026,month:9}},update:{},create:{dossierId:dossier.id,year:2026,month:9,status:PayrollStatus.VARIABLES_READY}});
 const empRows=await db.employee.findMany({where:{dossierId:dossier.id}});if(await db.payrollInput.count({where:{payrollPeriodId:period.id}})===0){const byNum=new Map(empRows.map(e=>[e.employeeNumber,e.id]));await db.payrollInput.createMany({data:[{payrollPeriodId:period.id,employeeId:byNum.get('EMP-001')!,code:'PRIME',label:'Prime performance',amount:50000,source:'SEED'},{payrollPeriodId:period.id,employeeId:byNum.get('EMP-002')!,code:'TRANSPORT',label:'Prime transport',amount:25000,source:'SEED'},{payrollPeriodId:period.id,employeeId:byNum.get('EMP-003')!,code:'ABSENCE',label:'Retenue absence',amount:-18000,source:'SEED'}]})}
 console.log('Seed PAYOHADA V6 Full Stack créé.');
}
main().catch(console.error).finally(()=>db.$disconnect());
