import OpenAI from "openai";
const apiKey=process.env.OPENAI_API_KEY;
export async function askStoryAI(messages:{role:"system"|"user"|"assistant";content:string}[]) {
  if(!apiKey) throw new Error("OPENAI_API_KEY não configurada. Chat IA indisponível até configurar a credencial.");
  const client=new OpenAI({apiKey});
  const response=await client.chat.completions.create({model:process.env.OPENAI_TEXT_MODEL||"gpt-4.1",messages,temperature:0.7});
  return response.choices[0]?.message?.content ?? "";
}
