import { Queue } from "bullmq";
import IORedis from "ioredis";
let connection:IORedis|undefined;
export function mediaQueue() {
 if(!process.env.REDIS_URL) throw new Error("REDIS_URL não configurada.");
 connection ??= new IORedis(process.env.REDIS_URL,{maxRetriesPerRequest:null});
 return new Queue("hsf-media",{connection});
}
