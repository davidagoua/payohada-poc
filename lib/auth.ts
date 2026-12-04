import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
const secret = new TextEncoder().encode(process.env.SESSION_SECRET || 'dev-secret-change-me');
export async function createSession(user:{id:string;email:string;name:string}){
  const token = await new SignJWT(user).setProtectedHeader({alg:'HS256'}).setIssuedAt().setExpirationTime('8h').sign(secret);
  (await cookies()).set('payohada_session',token,{httpOnly:true,sameSite:'lax',secure:process.env.NODE_ENV==='production',maxAge:60*60*8,path:'/'});
}
export async function getSession(){
  const token=(await cookies()).get('payohada_session')?.value; if(!token) return null;
  try{const {payload}=await jwtVerify(token,secret); return payload as {id:string;email:string;name:string};}catch{return null}
}
export async function destroySession(){(await cookies()).delete('payohada_session')}
