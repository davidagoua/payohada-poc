import {S3Client,PutObjectCommand,GetObjectCommand} from '@aws-sdk/client-s3';
import {createHash} from 'crypto';
const client=new S3Client({region:process.env.S3_REGION||'auto',endpoint:process.env.S3_ENDPOINT||undefined,forcePathStyle:process.env.S3_FORCE_PATH_STYLE==='true',credentials:process.env.S3_ACCESS_KEY_ID?{accessKeyId:process.env.S3_ACCESS_KEY_ID,secretAccessKey:process.env.S3_SECRET_ACCESS_KEY||''}:undefined});
const bucket=()=>process.env.S3_BUCKET||'payohada-private';
export async function putObjectPrivate(storageKey:string,plain:Buffer){await client.send(new PutObjectCommand({Bucket:bucket(),Key:storageKey,Body:plain,ContentType:'application/octet-stream',ServerSideEncryption:process.env.S3_SSE==='AES256'?'AES256':undefined}));return {storageKey,checksumSha256:createHash('sha256').update(plain).digest('hex'),sizeBytes:plain.length}}
export async function getObjectPrivate(storageKey:string){const r=await client.send(new GetObjectCommand({Bucket:bucket(),Key:storageKey}));if(!r.Body)throw new Error('OBJECT_EMPTY');return Buffer.from(await r.Body.transformToByteArray())}
