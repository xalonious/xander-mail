import { getThread, trashThread } from "@/lib/gmail/threads";
import { errorResponse, requireSameOrigin } from "@/lib/http";
import { gmailId } from "@/lib/validation";

export const runtime = "nodejs";
export async function GET(_: Request, { params }: { params: Promise<{ threadId: string }> }) {
  try {
    const { threadId } = await params;
    return Response.json(await getThread(gmailId.parse(threadId)), { headers: { "Cache-Control": "no-store" } });
  } catch (error) { return errorResponse(error, "get-thread"); }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ threadId: string }> }) {
  try {
    requireSameOrigin(request);
    const { threadId } = await params;
    await trashThread(gmailId.parse(threadId));
    return Response.json({ ok: true });
  } catch (error) { return errorResponse(error, "trash-thread"); }
}
