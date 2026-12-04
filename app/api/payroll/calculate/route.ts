import {NextResponse} from 'next/server';
import {z} from 'zod';
import {calculatePayroll} from '@/lib/payroll/engine';
const schema=z.object({country:z.enum(['CI','SN','CM','BJ','TG']),gross:z.number().nonnegative(),bonus:z.number().nonnegative().default(0)});
export async function POST(req:Request){try{const body=schema.parse(await req.json());return NextResponse.json(calculatePayroll(body));}catch(e){return NextResponse.json({error:'Données invalides'},{status:400});}}
