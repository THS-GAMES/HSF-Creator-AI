export async function synthesizeSpeech(input:{text:string;voiceId?:string;modelId?:string;stability?:number;similarityBoost?:number}) {
  const key=process.env.ELEVENLABS_API_KEY;
  if(!key) throw new Error("ELEVENLABS_API_KEY não configurada. A geração real de voz exige uma chave ElevenLabs.");
  const voice=input.voiceId||process.env.ELEVENLABS_DEFAULT_VOICE_ID;
  if(!voice) throw new Error("Informe voiceId ou ELEVENLABS_DEFAULT_VOICE_ID.");
  const response=await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}`,{method:"POST",headers:{"xi-api-key":key,"Content-Type":"application/json","Accept":"audio/mpeg"},body:JSON.stringify({text:input.text,model_id:input.modelId||"eleven_multilingual_v2",voice_settings:{stability:input.stability??0.5,similarity_boost:input.similarityBoost??0.75}})});
  if(!response.ok) throw new Error(`ElevenLabs ${response.status}: ${await response.text()}`);
  return Buffer.from(await response.arrayBuffer());
}
export async function generateSoundEffect(prompt:string) {
 const key=process.env.ELEVENLABS_API_KEY;if(!key)throw new Error("ELEVENLABS_API_KEY não configurada.");
 const r=await fetch("https://api.elevenlabs.io/v1/sound-generation",{method:"POST",headers:{"xi-api-key":key,"Content-Type":"application/json","Accept":"audio/mpeg"},body:JSON.stringify({text:prompt,duration_seconds:8,prompt_influence:0.5})});
 if(!r.ok)throw new Error(`ElevenLabs ${r.status}: ${await r.text()}`);return Buffer.from(await r.arrayBuffer());
}
