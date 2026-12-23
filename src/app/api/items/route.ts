import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";
import { serializeItem } from "../../../lib/serialize";
import { itemInputSchema } from "../../../lib/validation";

export async function GET() {
  const items = await prisma.item.findMany({ orderBy: { name: "asc" } });
  return NextResponse.json(items.map(serializeItem));
}

export async function POST(request: Request) {
  const parsed = itemInputSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues }, { status: 400 });
  }
  const { onList, ...fields } = parsed.data;
  const existing = await prisma.item.findFirst({
    where: { name: { equals: fields.name, mode: "insensitive" } },
  });
  if (existing) {
    return NextResponse.json({ error: "duplicate", id: existing.id }, { status: 409 });
  }
  const goesOnList = onList !== false;
  const item = await prisma.item.create({
    data: {
      ...fields,
      onList: goesOnList,
      listedAt: goesOnList ? new Date() : null,
    },
  });
  return NextResponse.json(serializeItem(item));
}
