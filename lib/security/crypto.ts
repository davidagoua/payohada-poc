import {createCipheriv,createDecipheriv,createHash,randomBytes} from 'crypto';
function key(){return createHash('sha256').update(process.env.APP_ENCRYPTION_KEY||'dev-only-change-me').digest()}
export function encryptSecret(value:string){const iv=randomBytes(12);const c=createCipheriv('aes-256-gcm',key(),iv);const body=Buffer.concat([c.update(value,'utf8'),c.final()]);const tag=c.getAuthTag();return Buffer.concat([iv,tag,body]).toString('base64url')}
export function decryptSecret(value:string){const b=Buffer.from(value,'base64url');const iv=b.subarray(0,12),tag=b.subarray(12,28),body=b.subarray(28);const d=createDecipheriv('aes-256-gcm',key(),iv);d.setAuthTag(tag);return Buffer.concat([d.update(body),d.final()]).toString('utf8')}
