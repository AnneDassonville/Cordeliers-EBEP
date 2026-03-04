import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  await prisma.resource.delete({ where: { id: Number(params.id) } });
  await prisma.actionLog.create({ data: { action: 'ressource supprimée' } });
  return NextResponse.json({ ok: true });
}
