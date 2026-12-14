import test from "node:test";
import assert from "node:assert/strict";
import sharp from "sharp";
import { supportSchema } from "../src/lib/schemas";
import { deliver } from "../src/lib/server/delivery";
import { handleSubmission, sanitizePhoto } from "../src/lib/server/handler";
import { rateLimit } from "../src/lib/server/store";
const support = { name:"Test Person", email:"person@example.test", phone:"", location:"Test lobby", machine:"TEST-ONLY", issue:"Refund request", occurredAt:"2026-12-01T12:00", product:"Test item", amount:"2.50", currency:"USD", description:"The item did not dispense.", consent:true };
function payload(){ return {requestId:crypto.randomUUID(),startedAt:Date.now()-5000,website:"",data:support}; }
function request(data:unknown=payload(),origin="http://127.0.0.1:4317"){ return new Request("http://127.0.0.1:4317/api/support",{method:"POST",headers:{origin,"content-type":"application/json","x-forwarded-for":"192.0.2.1"},body:JSON.stringify(data)}); }
test("support needs consent and a valid reply channel",()=>{ assert.equal(supportSchema.safeParse(support).success,true); assert.equal(supportSchema.safeParse({...support,consent:false}).success,false); assert.equal(supportSchema.safeParse({...support,email:"",phone:""}).success,false); assert.equal(supportSchema.safeParse({...support,email:"bad"}).success,false); });
test("support rejects card numbers, invalid IDs, and product ordering categories",()=>{ assert.equal(supportSchema.safeParse({...support,description:"My card is 4111 1111 1111 1111"}).success,false); assert.equal(supportSchema.safeParse({...support,machine:"<script>"}).success,false); assert.equal(supportSchema.safeParse({...support,issue:"Product request"}).success,false); });
test("webhook delivery requires HTTPS, rejects failure, and supplies an idempotency key",async()=>{
 process.env.SUPPORT_WEBHOOK_URL="https://receiver.example.test";
 const record={reference:"RV-TEST",type:"support" as const,createdAt:new Date().toISOString(),status:"New" as const,data:support};
 try{
 await deliver(record,(async(url,init)=>{assert.equal(String(url),"https://receiver.example.test");assert.equal((init?.headers as Record<string,string>)["Idempotency-Key"],"RV-TEST");assert.equal(init?.redirect,"error");return new Response("{}",{status:202});}) as typeof fetch);
 await assert.rejects(deliver(record,(async()=>new Response("error",{status:500})) as typeof fetch));
 process.env.SUPPORT_WEBHOOK_URL="http://receiver.example.test";await assert.rejects(deliver(record));
 }finally{delete process.env.SUPPORT_WEBHOOK_URL;}
});
test("images are re-encoded, resized, stripped, and disguised files rejected",async()=>{
 const input=await sharp({create:{width:2000,height:1000,channels:3,background:"#fff"}}).jpeg().toBuffer();
 const attachment=await sanitizePhoto(new File([input],"private-name.jpg",{type:"image/jpeg"}));
 assert.equal(attachment.filename,"attachment.webp");
 const result=await sharp(Buffer.from(attachment.content,"base64")).metadata();assert.equal(result.width,1600);assert.equal(result.format,"webp");assert.equal(result.exif,undefined);
 await assert.rejects(sanitizePhoto(new File(["not an image"],"fake.png",{type:"image/png"})));
 await assert.rejects(sanitizePhoto(new File([new Uint8Array(4*1024*1024+1)],"big.png",{type:"image/png"})));
});
test("origin, format, schema, and spam checks reject invalid requests",async()=>{
 assert.equal((await handleSubmission(request(payload(),"https://untrusted.example"))).status,403);
 assert.equal((await handleSubmission(new Request("http://127.0.0.1:4317/api/support",{method:"POST",headers:{origin:"http://127.0.0.1:4317","content-type":"text/plain"},body:"{}"}))).status,415);
 assert.equal((await handleSubmission(request({...payload(),data:{}}))).status,422);
 assert.equal((await handleSubmission(request({...payload(),website:"spam.example"}))).status,400);
 assert.equal((await handleSubmission(request({...payload(),startedAt:Date.now()}))).status,400);
});
test("unconfigured delivery never issues a success receipt",async()=>{const response=await handleSubmission(request());assert.equal(response.status,503);assert.equal((await response.json()).ok,undefined);});

test("origin uses public configuration even if the internal hostname differs",async()=>{
 const data=payload();
 const internal=new Request("http://localhost:4317/api/support",{method:"POST",headers:{origin:"http://127.0.0.1:4317","content-type":"application/json"},body:JSON.stringify(data)});
 assert.equal((await handleSubmission(internal)).status,503);
 process.env.SITE_ORIGIN="https://support.example.test";
 try { assert.equal((await handleSubmission(request())).status,403); assert.equal((await handleSubmission(request(data,"https://support.example.test"))).status,503); }
 finally { delete process.env.SITE_ORIGIN; }
});
test("successful delivery deduplicates identical retries and rejects changed data",async()=>{
 const oldFetch=globalThis.fetch;process.env.SUPPORT_WEBHOOK_URL="https://receiver.example.test";let calls=0;
 globalThis.fetch=(async()=>{calls++;return new Response("{}",{status:202});}) as typeof fetch;
 const data=payload();
 try{const first=await handleSubmission(request(data));assert.equal(first.status,200);const receipt=await first.json();assert.equal(receipt.ok,true);const second=await handleSubmission(request(data));assert.equal((await second.json()).reference,receipt.reference);assert.equal(calls,1);assert.equal((await handleSubmission(request({...data,data:{...support,location:"Different lobby"}}))).status,409);}
 finally{globalThis.fetch=oldFetch;delete process.env.SUPPORT_WEBHOOK_URL;}
});
test("failed delivery retry keeps the same reference and does not confirm failure",async()=>{
 const oldFetch=globalThis.fetch;process.env.SUPPORT_WEBHOOK_URL="https://receiver.example.test";const references:string[]=[];
 globalThis.fetch=(async(_url,init)=>{references.push((init?.headers as Record<string,string>)["Idempotency-Key"]);return new Response("{}",{status:references.length===1?500:202});}) as typeof fetch;
 const data=payload();
 try{assert.equal((await handleSubmission(request(data))).status,503);assert.equal((await handleSubmission(request(data))).status,200);assert.equal(references[0],references[1]);}
 finally{globalThis.fetch=oldFetch;delete process.env.SUPPORT_WEBHOOK_URL;}
});
test("rate limiting blocks requests after the allowed burst",async()=>{const key="test:"+crypto.randomUUID();for(let i=0;i<5;i++)assert.equal(await rateLimit(key),true);assert.equal(await rateLimit(key),false);});
