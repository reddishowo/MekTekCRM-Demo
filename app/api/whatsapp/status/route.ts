import { isDemoMode } from "@/lib/demo/mode";
import { getWhatsAppClient, getWhatsAppState } from "@/lib/whatsapp/client";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  if (isDemoMode()) {
    return Response.json(
      {
        status: "ready",
        sessionPhone: "6281290011100",
        qrDataUrl: null,
        lastError: null,
        demo: true,
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }

  getWhatsAppClient();
  const state = getWhatsAppState();
  return Response.json(state, {
    headers: {
      "Cache-Control": "no-store",
    },
  });
}
