import { NextRequest, NextResponse } from 'next/server';
import { renderToStream } from '@react-pdf/renderer';
import { CVPDFDocument, CVPDFData } from '@/lib/pdf/CVPDFDocument';
import React from 'react';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = body.data as CVPDFData;

    if (!data || !data.fullName) {
      return NextResponse.json(
        { success: false, error: 'بيانات السيرة الذاتية غير مكتملة' }, 
        { status: 400 }
      );
    }

    const stream = await renderToStream(<CVPDFDocument data={data} />);
    
    const buffer = await new Promise<Buffer>((resolve, reject) => {
      const chunks: Uint8Array[] = [];
      stream.on('data', chunk => chunks.push(chunk));
      stream.on('end', () => resolve(Buffer.concat(chunks)));
      stream.on('error', reject);
    });

    const safeName = data.fullName.replace(/[^a-z0-9\u0600-\u06FF]/gi, '_');

    return new NextResponse(buffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="CV_${safeName}.pdf"`,
        'Cache-Control': 'private, max-age=3600',
      },
    });
  } catch (error: any) {
    console.error('[PDF_EXPORT_ROUTE_ERROR]:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'فشل إنشاء ملف PDF' }, 
      { status: 500 }
    );
  }
}
