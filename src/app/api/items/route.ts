import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";
import { serializeItem } from "../../../lib/serialize";
import { itemInputSchema } from "../../../lib/validation";

export async function GET() {
  const items = await prisma.item.findMany({
    orderBy: [{ completed: "asc" }, { completedAt: "asc" }, { createdAt: "asc" }],
  });
  return NextResponse.json(items.map(serializeItem));
}

export async function POST(request: Request) {
  const parsed = itemInputSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues }, { status: 400 });
  }
  const item = await prisma.item.create({ data: parsed.data });
  return NextResponse.json(serializeItem(item));
}
