import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';

export async function POST(request: Request) {
  const { content } = (await request.json()) as { content: string };

  const pdf = await PDFDocument.create();
  const page = pdf.addPage([595, 842]);
  const font = await pdf.embedFont(StandardFonts.Helvetica);

  page.drawText('Bloc d’adaptations EBEP/ULIS', { x: 50, y: 790, size: 18, font, color: rgb(0.1, 0.2, 0.6) });

  let y = 760;
  for (const line of content.split('\n')) {
    page.drawText(line, { x: 60, y, size: 12, font });
    y -= 20;
    if (y < 50) break;
  }

  const bytes = await pdf.save();

  return new Response(Buffer.from(bytes), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="adaptation-ebep.pdf"'
    }
  });
}
