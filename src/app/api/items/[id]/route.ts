import { NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";
import { serializeItem } from "../../../../lib/serialize";
import { itemPatchSchema } from "../../../../lib/validation";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: RouteContext) {
  const { id } = await params;
  const parsed = itemPatchSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues }, { status: 400 });
  }
  const { completed, ...fields } = parsed.data;
  const item = await prisma.item.update({
    where: { id },
    data: {
      ...fields,
      ...(completed === undefined
        ? {}
        : { completed, completedAt: completed ? new Date() : null }),
    },
  });
  return NextResponse.json(serializeItem(item));
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  const { id } = await params;
  await prisma.item.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
