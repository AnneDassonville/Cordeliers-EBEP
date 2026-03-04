import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const data = await prisma.actionLog.findMany({ orderBy: { createdAt: 'desc' }, take: 500 });
  return NextResponse.json(data);
}
