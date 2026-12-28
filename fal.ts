import { fal } from "@fal-ai/client";

export type VideoProvider = "kling45" | "veo31" | "klingO3";
const endpoints: Record<VideoProvider,string> = {
  kling45: "kling/v4.5-preview/text-to-video",
  veo31: "fal-ai/veo3.1",
  klingO3: "fal-ai/kling-video/o3/standard/text-to-video",
};
export async function generateVideo(input:{prompt:string;duration:number;aspectRatio?:string;resolution?:string;provider?:VideoProvider;imageUrl?:string}) {
  if(!process.env.FAL_KEY) throw new Error("FAL_KEY não configurada. A geração real de vídeo exige uma chave fal.ai.");
  fal.config({credentials:process.env.FAL_KEY});
  const provider=input.provider||"kling45";
  const endpoint=provider==="veo31" && input.imageUrl ? "fal-ai/veo3.1/image-to-video" : provider==="kling45" && input.imageUrl ? "kling/v4.5-preview/image-to-video" : endpoints[provider];
  const payload:any={prompt:input.prompt,duration:Math.min(provider==="veo31"?8:45,Math.max(3,input.duration)),aspect_ratio:input.aspectRatio||"16:9",resolution:input.resolution||"1080p",generate_audio:true};
  if(input.imageUrl) payload.image_url=input.imageUrl;
  const result=await fal.subscribe(endpoint,{input:payload,logs:true,onQueueUpdate:update=>{if(update.status==="IN_PROGRESS") console.info("fal video generation in progress",update.logs?.length||0)}});
  const video=(result.data as any).video;
  if(!video?.url) throw new Error("O provedor concluiu sem retornar um arquivo de vídeo.");
  return {url:video.url,requestId:result.requestId,provider,endpoint,duration:payload.duration};
}
