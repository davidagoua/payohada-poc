import {PrismaClient,RegulatoryStatus} from '@prisma/client';
const db=new PrismaClient();
const VERSION='CI-PILOT-2026.09';
async function main(){
  if(process.env.CONFIRM_REGULATORY_ACTIVATION!==VERSION)throw new Error(`Refus activation. Définir CONFIRM_REGULATORY_ACTIVATION=${VERSION} après validation métier signée.`);
  const pack=await db.countryRulePack.findUnique({where:{countryCode_version:{countryCode:'CI',version:VERSION}},include:{validationCases:true}});
  if(!pack)throw new Error('Pack introuvable');
  const failed=pack.validationCases.filter(x=>!x.passed);if(failed.length)throw new Error(`${failed.length} cas de validation non approuvé(s).`);
  const reviewedBy=process.env.REGULATORY_REVIEWER;if(!reviewedBy)throw new Error('REGULATORY_REVIEWER requis.');
  await db.countryRulePack.update({where:{id:pack.id},data:{status:RegulatoryStatus.ACTIVE,reviewedBy,reviewedAt:new Date(),activatedAt:new Date()}});
  console.log(`${VERSION} activé par ${reviewedBy}`);
}
main().catch(e=>{console.error(e);process.exit(1)}).finally(()=>db.$disconnect());
