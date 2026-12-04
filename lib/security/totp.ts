import {createHmac,randomBytes} from 'crypto';
const A='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
export function base32Encode(buf:Buffer){let bits='';for(const b of buf)bits+=b.toString(2).padStart(8,'0');let out='';for(let i=0;i<bits.length;i+=5){const c=bits.slice(i,i+5).padEnd(5,'0');out+=A[parseInt(c,2)]}return out}
export function base32Decode(s:string){s=s.replace(/=+$/,'').toUpperCase();let bits='';for(const c of s){const i=A.indexOf(c);if(i<0)continue;bits+=i.toString(2).padStart(5,'0')}const bytes=[];for(let i=0;i+8<=bits.length;i+=8)bytes.push(parseInt(bits.slice(i,i+8),2));return Buffer.from(bytes)}
export function newTotpSecret(){return base32Encode(randomBytes(20))}
export function totp(secret:string,time=Date.now(),step=30,digits=6){const ctr=Math.floor(time/1000/step);const b=Buffer.alloc(8);b.writeBigUInt64BE(BigInt(ctr));const h=createHmac('sha1',base32Decode(secret)).update(b).digest();const o=h[h.length-1]&15;const n=((h[o]&127)<<24)|((h[o+1]&255)<<16)|((h[o+2]&255)<<8)|(h[o+3]&255);return String(n%10**digits).padStart(digits,'0')}
export function verifyTotp(secret:string,code:string,window=1){const clean=code.replace(/\s/g,'');for(let w=-window;w<=window;w++)if(totp(secret,Date.now()+w*30000)===clean)return true;return false}
export function otpauthUri(secret:string,email:string){return `otpauth://totp/PAYOHADA:${encodeURIComponent(email)}?secret=${secret}&issuer=PAYOHADA&algorithm=SHA1&digits=6&period=30`}
