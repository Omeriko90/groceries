import { NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";
import { bulkListSchema } from "../../../../lib/validation";

export async function POST(request: Request) {
  const parsed = bulkListSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues }, { status: 400 });
  }
  const { ids, onList } = parsed.data;
  await prisma.item.updateMany({
    where: { id: { in: ids } },
    data: {
      onList,
      listedAt: onList ? new Date() : null,
      completed: false,
      completedAt: null,
    },
  });
  return NextResponse.json({ ok: true });
}
