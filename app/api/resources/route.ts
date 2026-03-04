import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const data = await prisma.resource.findMany({ orderBy: { updatedAt: 'desc' } });
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const payload = await request.json();
  const data = payload.id
    ? await prisma.resource.update({ where: { id: payload.id }, data: payload })
    : await prisma.resource.create({ data: payload });
  await prisma.actionLog.create({ data: { action: 'ressource modifiée' } });
  return NextResponse.json(data);
}
