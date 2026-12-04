import {NextResponse} from 'next/server';
import {z} from 'zod';
import {db} from '@/lib/db';
import {requireSession,audit} from '@/lib/access';
import {MemberRole} from '@prisma/client';
const Schema=z.object({name:z.string().min(2),countryCode:z.string().length(2),currency:z.string().min(3).max(3),legalIdentifier:z.string().optional(),address:z.string().optional(),email:z.string().email().optional().or(z.literal('')),cnpsEmployerNumber:z.string().optional(),taxAccountNumber:z.string().optional(),atmpRate:z.coerce.number().min(0.02).max(0.05).optional()});
export async function POST(req:Request){try{const session=await requireSession();const body=Schema.parse(await req.json());const membership=await db.membership.findFirst({where:{userId:session.id,role:{in:[MemberRole.OWNER,MemberRole.ADMIN]}},orderBy:{id:'asc'}});if(!membership)return NextResponse.json({error:'Droits insuffisants'},{status:403});const dossier=await db.dossier.create({data:{organizationId:membership.organizationId,...body,email:body.email||null}});await audit({userId:session.id,organizationId:membership.organizationId,action:'DOSSIER_CREATED',entityType:'Dossier',entityId:dossier.id,metadata:{countryCode:dossier.countryCode}});return NextResponse.json(dossier,{status:201});}catch(e:any){return NextResponse.json({error:e?.message||'Erreur'},{status:e?.message==='UNAUTHORIZED'?401:400})}}
