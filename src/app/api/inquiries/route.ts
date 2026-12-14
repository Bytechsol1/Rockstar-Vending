/** Legacy placement endpoint. Equipment enquiries use the explicit Instagram contact flow. */
export async function POST() { return Response.json({ error:"Use /contact for machine enquiries or /support for an existing machine issue." }, { status:410, headers:{"Cache-Control":"no-store"} }); }
