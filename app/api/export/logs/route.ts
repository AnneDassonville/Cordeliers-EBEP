import { prisma } from '@/lib/prisma';

export async function GET() {
  const logs = await prisma.actionLog.findMany({ orderBy: { createdAt: 'desc' } });
  const csv = ['date,action', ...logs.map((l) => `${l.createdAt.toISOString()},"${l.action}"`)].join('\n');

  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="journal-actions.csv"'
    }
  });
}
