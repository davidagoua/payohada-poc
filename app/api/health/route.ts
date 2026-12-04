import {NextResponse} from 'next/server';import {db} from '@/lib/db';
export async function GET(){try{await db.$queryRaw`SELECT 1`;return NextResponse.json({status:'ok',service:'payohada',version:'0.5.0-pilot-ci',time:new Date().toISOString()})}catch{return NextResponse.json({status:'degraded',database:'unavailable'},{status:503})}}
