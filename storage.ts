import { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
const bucket=process.env.S3_BUCKET;
function client() {
  if(!bucket || !process.env.S3_ACCESS_KEY_ID || !process.env.S3_SECRET_ACCESS_KEY) throw new Error("Armazenamento S3 não configurado. Configure as variáveis S3_*.");
  return new S3Client({region:process.env.S3_REGION||"auto",endpoint:process.env.S3_ENDPOINT||undefined,forcePathStyle:process.env.S3_FORCE_PATH_STYLE==="true",credentials:{accessKeyId:process.env.S3_ACCESS_KEY_ID!,secretAccessKey:process.env.S3_SECRET_ACCESS_KEY!}});
}
export async function putPrivateObject(key:string,body:Buffer,mimeType:string) { await client().send(new PutObjectCommand({Bucket:bucket!,Key:key,Body:body,ContentType:mimeType,ServerSideEncryption:"AES256"})); }
export async function signedReadUrl(key:string) { return getSignedUrl(client(),new GetObjectCommand({Bucket:bucket!,Key:key}),{expiresIn:300}); }
export async function deleteObject(key:string) { await client().send(new DeleteObjectCommand({Bucket:bucket!,Key:key})); }
