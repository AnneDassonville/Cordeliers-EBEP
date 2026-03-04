import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { buildAdaptationText } from '@/lib/generator';
import { AdaptationInput } from '@/lib/types';

export async function POST(request: Request) {
  const input = (await request.json()) as AdaptationInput;

  const adaptation = await prisma.adaptation.findUnique({
    where: {
      discipline_taskType_need_level: {
        discipline: input.discipline,
        taskType: input.taskType,
        need: input.need,
        level: input.level
      }
    }
  });

  const resources = input.resourceIds?.length
    ? await prisma.resource.findMany({ where: { id: { in: input.resourceIds } } })
    : [];

  const content = buildAdaptationText(adaptation, input, resources);

  await prisma.actionLog.create({ data: { action: 'bloc généré' } });
  return NextResponse.json({ content });
}
