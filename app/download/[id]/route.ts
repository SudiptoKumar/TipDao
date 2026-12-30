import { readDb } from "@/lib/db";
import { sha256 } from "@/lib/auth";
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const token = new URL(req.url).searchParams.get("token") || "";
  const db = await readDb();
  const p = db.payments.find((x) => x.id === id);
  if (!p || p.status !== "approved" || sha256(token) !== p.accessTokenHash) return new Response("Not available", { status: 404 });
  if (p.approvedAt && Date.now() - new Date(p.approvedAt).getTime() > 7 * 86400 * 1000) return new Response("Download link expired. Ask admin to reissue.", { status: 410 });
  const product = db.products.find((x) => x.id === p.productId);
  if (!product) return new Response("Not found", { status: 404 });
  return new Response(product.title + "\n\n" + product.delivery + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8", "Content-Disposition": "attachment; filename=tipdao-download.txt" } });
}
