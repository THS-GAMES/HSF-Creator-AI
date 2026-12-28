import { prisma } from "./prisma";
export async function productionContext(productionId:string) {
 const p=await prisma.production.findUnique({where:{id:productionId},include:{
  characters:{include:{appearances:{orderBy:{createdAt:"asc"}}}},
  scenes:{orderBy:{orderIndex:"asc"},take:80},sources:true
 }});
 if(!p) throw new Error("Produção não encontrada");
 return {production:{title:p.title,type:p.type,synopsis:p.synopsis,everydayLifeEnabled:p.everydayLifeEnabled,historicalResearch:p.historicalResearch,continuityBible:p.continuityBible,timeline:p.timeline,openThreads:p.openThreads},
 characters:p.characters.map(c=>({id:c.id,name:c.name,ageInStory:c.ageInStory,personality:c.personality,biography:c.biography,relationships:c.relationships,voiceDescription:c.voiceDescription,speechStyle:c.speechStyle,behavior:c.behavior,storyRole:c.storyRole,permanentTraits:c.permanentTraits,appearances:c.appearances.map(a=>({id:a.id,label:a.label,description:a.description,era:a.era,representedAge:a.representedAge,clothing:a.clothing,approved:a.approved,referenceAssetId:a.referenceAssetId}))})),
 previousScenes:p.scenes.map(s=>({number:s.number,location:s.location,era:s.era,action:s.action,dialogue:s.dialogue})),
 historicalSources:p.sources.map(s=>({title:s.title,url:s.url,factStatus:s.factStatus,factSummary:s.factSummary}))};
}
