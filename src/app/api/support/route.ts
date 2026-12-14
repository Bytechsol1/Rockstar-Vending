import { handleSubmission } from "@/lib/server/handler";
export const runtime = "nodejs";
export const maxDuration = 30;
export async function POST(request:Request) { return handleSubmission(request); }