import OpenAI from "openai";
export async function generateImage(prompt:string) {
 const key=process.env.OPENAI_API_KEY;if(!key)throw new Error("OPENAI_API_KEY não configurada.");
 const client=new OpenAI({apiKey:key});
 const result=await client.images.generate({model:process.env.OPENAI_IMAGE_MODEL||"gpt-image-1",prompt,size:"1536x1024",quality:"high",n:1});
 const b64=result.data?.[0]?.b64_json;if(!b64)throw new Error("OpenAI não retornou imagem em base64.");return Buffer.from(b64,"base64");
}
