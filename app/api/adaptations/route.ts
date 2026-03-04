import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const discipline = searchParams.get('discipline');
  const taskType = searchParams.get('taskType');
  const need = searchParams.get('need');
  const level = searchParams.get('level');

  const data = await prisma.adaptation.findMany({
    where: {
      discipline: discipline || undefined,
      taskType: taskType || undefined,
      need: need || undefined,
      level: level || undefined
    },
    orderBy: { updatedAt: 'desc' }
  });

  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const payload = await request.json();
  const data = await prisma.adaptation.upsert({
    where: {
      discipline_taskType_need_level: {
        discipline: payload.discipline,
        taskType: payload.taskType,
        need: payload.need,
        level: payload.level
      }
    },
    update: { content: payload.content },
    create: payload
  });
  await prisma.actionLog.create({ data: { action: 'bloc modifié' } });
  return NextResponse.json(data);
}
