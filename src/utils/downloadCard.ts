import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { weddingConfig } from '../config/weddingConfig';

/**
 * Generates a royal printable PDF invitation completely inside the browser.
 * Zero backend or server calls required.
 */
export async function downloadInvitationPdf(element: HTMLElement): Promise<void> {
  const canvas = await html2canvas(element, {
    scale: 2,
    backgroundColor: '#2B040A',
    useCORS: true,
    logging: false,
  });

  const imgData = canvas.toDataURL('image/jpeg', 0.95);
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 8;
  const maxWidth = pageWidth - margin * 2;
  const maxHeight = pageHeight - margin * 2;

  const imgRatio = canvas.width / canvas.height;
  let renderW = maxWidth;
  let renderH = renderW / imgRatio;
  if (renderH > maxHeight) {
    renderH = maxHeight;
    renderW = renderH * imgRatio;
  }

  const offsetX = (pageWidth - renderW) / 2;
  const offsetY = (pageHeight - renderH) / 2;

  pdf.setFillColor(29, 3, 7);
  pdf.rect(0, 0, pageWidth, pageHeight, 'F');
  pdf.addImage(imgData, 'JPEG', offsetX, offsetY, renderW, renderH);

  const safeCouple = `${weddingConfig.groom.name.split(' ')[0]}-${weddingConfig.bride.name.split(' ')[0]}`
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '');
  pdf.save(`${safeCouple}-bengali-wedding-invitation.pdf`);
}
