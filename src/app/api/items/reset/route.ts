import { NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";

export async function POST() {
  await prisma.item.updateMany({
    where: { completed: true },
    data: { completed: false, completedAt: null },
  });
  return NextResponse.json({ ok: true });
}
