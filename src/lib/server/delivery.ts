import { randomUUID } from "node:crypto";
export type Attachment = { filename:string; content:string; contentType:"image/webp" };
export type Submission = { reference:string; type:"support"; createdAt:string; status:"New"; data:unknown; timezone?:string; attachment?:Attachment };
export function deliveryConfigured() { return Boolean(process.env.SUPPORT_WEBHOOK_URL || (process.env.RESEND_API_KEY && process.env.MAIL_FROM && process.env.SUPPORT_EMAIL)); }
function assertHttps(value:string) { const url = new URL(value); if (url.protocol !== "https:" || url.username || url.password) throw new Error("Invalid delivery configuration"); }
export async function deliver(submission:Submission,fetcher:typeof fetch = fetch) {
  const endpoint = process.env.SUPPORT_WEBHOOK_URL;
  if (endpoint) {
    assertHttps(endpoint);
    const response = await fetcher(endpoint,{method:"POST",redirect:"error",headers:{"Content-Type":"application/json","Idempotency-Key":submission.reference,...(process.env.WEBHOOK_BEARER_TOKEN ? {Authorization:"Bearer "+process.env.WEBHOOK_BEARER_TOKEN} : {})},body:JSON.stringify(submission),signal:AbortSignal.timeout(12000)});
    if (!response.ok) throw new Error("Delivery not accepted"); return;
  }
  if (!process.env.RESEND_API_KEY || !process.env.MAIL_FROM || !process.env.SUPPORT_EMAIL) throw new Error("Delivery unavailable");
  const {attachment,...record} = submission;
  const response = await fetcher("https://api.resend.com/emails",{method:"POST",redirect:"error",headers:{Authorization:"Bearer "+process.env.RESEND_API_KEY,"Content-Type":"application/json","Idempotency-Key":submission.reference},body:JSON.stringify({from:process.env.MAIL_FROM,to:[process.env.SUPPORT_EMAIL],subject:"Rockstar Vending support: "+submission.reference,text:JSON.stringify(record,null,2),...(attachment ? {attachments:[{filename:attachment.filename,content:attachment.content}]} : {})}),signal:AbortSignal.timeout(12000)});
  if (!response.ok) throw new Error("Delivery not accepted");
}
export function newReference() { return "RV-"+randomUUID().toUpperCase(); }