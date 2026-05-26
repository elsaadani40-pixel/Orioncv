import { renderToStream } from '@react-pdf/renderer';
import { PDFRenderer } from '../renderer/pdf';
import { RenderNode } from '../engine/types';

export async function exportToPDF(renderTree: RenderNode): Promise<Buffer> {
  const document = await PDFRenderer.render(renderTree);
  const stream = await renderToStream(document);
  const buffer = await new Promise<Buffer>((resolve, reject) => {
    const chunks: Uint8Array[] = [];
    stream.on('data', (chunk) => chunks.push(chunk));
    stream.on('end', () => resolve(Buffer.concat(chunks)));
    stream.on('error', reject);
  });
  return buffer;
}
