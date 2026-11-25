import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { SITE } from "@data/site";

export interface ExamListItem {
  slug: string;
  title: string;
  category: string;
  delivery: string;
  ayuno: boolean;
}

export interface SingleExamPdfInput {
  slug: string;
  title: string;
  description: string;
  category: string;
  tipoExamen: string;
  deliveryTime: string;
  needsFasting: boolean;
  sampleSchedule: string;
  sections: Array<{
    type: "h2" | "h3" | "p" | "li";
    text: string;
  }>;
}

const COLORS = {
  navy: [30, 27, 109] as [number, number, number],
  crimson: [200, 30, 30] as [number, number, number],
  blue: [37, 99, 235] as [number, number, number],
  blueSoft: [239, 246, 255] as [number, number, number],
  slate900: [15, 23, 42] as [number, number, number],
  slate700: [51, 65, 85] as [number, number, number],
  slate500: [100, 116, 139] as [number, number, number],
  slate200: [226, 232, 240] as [number, number, number],
  surface: [248, 250, 252] as [number, number, number],
  amberBg: [255, 251, 235] as [number, number, number],
  amberBorder: [253, 230, 138] as [number, number, number],
  amberText: [146, 64, 14] as [number, number, number],
  white: [255, 255, 255] as [number, number, number],
};

let cachedLogoDataUrl: { dataUrl: string; aspect: number } | null = null;

async function loadLogoPng(): Promise<{ dataUrl: string; aspect: number } | null> {
  if (cachedLogoDataUrl) return cachedLogoDataUrl;
  try {
    const img = new Image();
    img.crossOrigin = "anonymous";
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error("No se pudo cargar el logotipo"));
      img.src = "/images/logo-idi-solo.webp";
    });
    const canvas = document.createElement("canvas");
    canvas.width = img.naturalWidth || 320;
    canvas.height = img.naturalHeight || 160;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0);
    cachedLogoDataUrl = {
      dataUrl: canvas.toDataURL("image/png"),
      aspect: canvas.width / canvas.height,
    };
    return cachedLogoDataUrl;
  } catch {
    return null;
  }
}

function drawTopAccentAndHeader(
  doc: jsPDF,
  logo: { dataUrl: string; aspect: number } | null,
  docLabel: string,
  subtitleRight: string
): number {
  const pageWidth = doc.internal.pageSize.getWidth();
  const marginX = 14;

  // Franja institucional superior a color
  doc.setFillColor(...COLORS.navy);
  doc.rect(0, 0, pageWidth, 3, "F");
  doc.setFillColor(...COLORS.crimson);
  doc.rect(0, 0, 42, 3, "F");

  const headerY = 11;
  let textStartX = marginX;

  if (logo) {
    const logoH = 11;
    const logoW = logoH * logo.aspect;
    doc.addImage(logo.dataUrl, "PNG", marginX, headerY, logoW, logoH);
    textStartX = marginX + logoW + 4;

    // Separador vertical
    doc.setDrawColor(...COLORS.slate200);
    doc.setLineWidth(0.35);
    doc.line(textStartX - 2, headerY + 1, textStartX - 2, headerY + logoH - 1);
  }

  // Nombre institucional
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(...COLORS.navy);
  doc.text('INSTITUTO DE INMUNOLOGÍA', textStartX, headerY + 3.8);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...COLORS.slate700);
  doc.text('"Dr. Nicolás E. Bianco Colmenares" (IDI - UCV)', textStartX, headerY + 7.6);

  doc.setFontSize(7.2);
  doc.setTextColor(...COLORS.slate500);
  doc.text(SITE.tagline, textStartX, headerY + 11);

  // Bloque derecho: Título del documento y fecha
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(...COLORS.navy);
  doc.text(docLabel, pageWidth - marginX, headerY + 4.2, { align: "right" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.8);
  doc.setTextColor(...COLORS.slate500);
  doc.text(subtitleRight, pageWidth - marginX, headerY + 8.5, { align: "right" });

  // Línea divisoria con acento carmesí
  const lineY = headerY + 14.5;
  doc.setDrawColor(...COLORS.navy);
  doc.setLineWidth(0.5);
  doc.line(marginX, lineY, pageWidth - marginX, lineY);
  doc.setFillColor(...COLORS.crimson);
  doc.rect(marginX, lineY - 0.5, 24, 1, "F");

  return lineY + 5;
}

function drawFooterOnAllPages(doc: jsPDF) {
  const totalPages = doc.getNumberOfPages();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 14;

  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    const footerTopY = pageHeight - 23;

    // Caja institucional inferior
    doc.setFillColor(...COLORS.surface);
    doc.setDrawColor(...COLORS.slate200);
    doc.setLineWidth(0.25);
    doc.roundedRect(marginX, footerTopY, pageWidth - marginX * 2, 16.5, 2, 2, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.2);
    doc.setTextColor(...COLORS.navy);
    doc.text("Contacto, Pagos y Retiro de Resultados", marginX + 3, footerTopY + 4.3);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);
    doc.setTextColor(...COLORS.slate700);
    doc.text(
      `Teléfonos locales (sin WhatsApp): ${SITE.contact.phones.map((p) => p.display).join(" / ")}   ·   Correo: ${SITE.contact.email}`,
      marginX + 3,
      footerTopY + 8.2
    );
    doc.text(
      `Pagos: ${SITE.paymentMethods.join(", ")} (Tasa oficial BCV)   ·   Retiro: Lun – Vie, 7:00 AM – 12:00 PM`,
      marginX + 3,
      footerTopY + 11.7
    );

    doc.setFontSize(6.6);
    doc.setTextColor(...COLORS.slate500);
    doc.text(
      `${SITE.address.line1}, ${SITE.address.line2} · Documento informativo (no sustituye la orden médica original).`,
      marginX + 3,
      footerTopY + 15
    );

    // Numeración limpia
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.2);
    doc.setTextColor(...COLORS.navy);
    doc.text(`Página ${i} de ${totalPages}`, pageWidth - marginX - 3, footerTopY + 4.3, {
      align: "right",
    });
  }
}

function drawSummaryCards(
  doc: jsPDF,
  startY: number,
  cards: Array<{ label: string; value: string; highlight?: "navy" | "amber" }>
): number {
  const pageWidth = doc.internal.pageSize.getWidth();
  const marginX = 14;
  const gap = 3;
  const totalW = pageWidth - marginX * 2;
  const cardW = (totalW - gap * (cards.length - 1)) / cards.length;
  const cardH = 15.5;

  cards.forEach((card, idx) => {
    const x = marginX + idx * (cardW + gap);
    const isAmber = card.highlight === "amber";

    doc.setFillColor(...(isAmber ? COLORS.amberBg : COLORS.surface));
    doc.setDrawColor(...(isAmber ? COLORS.amberBorder : COLORS.slate200));
    doc.setLineWidth(0.3);
    doc.roundedRect(x, startY, cardW, cardH, 2, 2, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(6.6);
    doc.setTextColor(...(isAmber ? COLORS.amberText : COLORS.slate500));
    doc.text(card.label.toUpperCase(), x + 2.8, startY + 4.6);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.2);
    doc.setTextColor(
      ...(isAmber
        ? COLORS.amberText
        : card.highlight === "navy"
          ? COLORS.navy
          : COLORS.slate900)
    );
    const wrapped = doc.splitTextToSize(card.value, cardW - 5.6);
    doc.text(wrapped.slice(0, 2), x + 2.8, startY + 9.2);
  });

  return startY + cardH + 5;
}

export async function downloadExamListPDF(list: ExamListItem[]): Promise<void> {
  if (!list.length) return;

  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "letter" });
  const logo = await loadLogoPng();
  const pageWidth = doc.internal.pageSize.getWidth();
  const marginX = 14;

  const today = new Date().toLocaleDateString("es-VE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  let y = drawTopAccentAndHeader(
    doc,
    logo,
    "GUÍA DE PREPARACIÓN",
    `Emitido: ${today}  ·  ${list.length} ${list.length === 1 ? "estudio" : "estudios"}`
  );

  // Línea sutil para datos opcionales del paciente
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...COLORS.slate700);
  doc.text("Paciente:", marginX, y + 3);
  doc.setDrawColor(...COLORS.slate200);
  doc.setLineWidth(0.3);
  doc.line(marginX + 16, y + 3.5, marginX + 125, y + 3.5);

  doc.text("C.I.:", marginX + 131, y + 3);
  doc.line(marginX + 139, y + 3.5, pageWidth - marginX, y + 3.5);
  y += 8.5;

  // Cálculo del resumen consolidado
  const needsFasting = list.some((i) => i.ayuno);
  const hasCytometry = list.some(
    (i) =>
      (i.category || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "") === "citometria"
  );
  const maxDays = list.reduce((max, i) => {
    const d = (i.delivery || "").includes("5") ? 5 : 10;
    return Math.max(max, d);
  }, 5);

  y = drawSummaryCards(doc, y, [
    {
      label: "Ayuno Requerido",
      value: needsFasting ? "Sí · 8 horas de ayuno" : "Sin ayuno estricto",
      highlight: needsFasting ? "amber" : undefined,
    },
    {
      label: "Toma de Muestra",
      value: hasCytometry ? "Lun – Jue\n7:00 – 10:00 AM" : "Lun – Vie\n7:00 – 10:00 AM",
      highlight: "navy",
    },
    {
      label: "Entrega Estimada",
      value: `Hasta ${maxDays} días hábiles`,
      highlight: "navy",
    },
    {
      label: "Documentos",
      value: "Cédula laminada y orden médica",
    },
  ]);

  // Agrupar exámenes por Área Diagnóstica
  const grouped: Record<string, ExamListItem[]> = {};
  list.forEach((item) => {
    const cat = item.category || "General";
    if (!grouped[cat]) grouped[cat] = [];
    grouped[cat].push(item);
  });

  const sortedCategories = Object.keys(grouped).sort((a, b) => a.localeCompare(b, "es"));
  const bodyRows: any[] = [];
  let counter = 0;

  sortedCategories.forEach((cat) => {
    const items = grouped[cat].sort((a, b) => a.title.localeCompare(b.title, "es"));
    bodyRows.push([
      {
        content: `${cat.toUpperCase()} (${items.length})`,
        colSpan: 5,
        styles: {
          fillColor: COLORS.blueSoft,
          textColor: COLORS.navy,
          fontStyle: "bold",
          fontSize: 7.8,
          cellPadding: { top: 2.2, right: 3, bottom: 2.2, left: 3 },
        },
      },
    ]);

    items.forEach((item) => {
      counter++;
      bodyRows.push([
        { content: "", styles: { halign: "center" } },
        { content: String(counter), styles: { halign: "center", textColor: COLORS.slate500 } },
        { content: item.title, styles: { fontStyle: "bold", textColor: COLORS.slate900 } },
        { content: item.delivery || "10 Días Hábiles", styles: { textColor: COLORS.slate700 } },
        {
          content: item.ayuno ? "Sí (8 h)" : "No estricto",
          styles: {
            halign: "center",
            fontStyle: item.ayuno ? "bold" : "normal",
            textColor: item.ayuno ? COLORS.amberText : COLORS.slate500,
          },
        },
      ]);
    });
  });

  autoTable(doc, {
    startY: y,
    margin: { left: marginX, right: marginX, top: 14, bottom: 28 },
    head: [["", "#", "Estudio / Prueba Solicitada", "Entrega Aprox.", "Ayuno"]],
    body: bodyRows,
    theme: "grid",
    styles: {
      font: "helvetica",
      fontSize: 8.3,
      cellPadding: { top: 2, right: 2.6, bottom: 2, left: 2.6 },
      lineColor: COLORS.slate200,
      lineWidth: 0.2,
      valign: "middle",
    },
    headStyles: {
      fillColor: COLORS.navy,
      textColor: COLORS.white,
      fontStyle: "bold",
      fontSize: 7.8,
      cellPadding: { top: 2.5, right: 2.6, bottom: 2.5, left: 2.6 },
    },
    columnStyles: {
      0: { cellWidth: 8 },
      1: { cellWidth: 9 },
      2: { cellWidth: "auto" },
      3: { cellWidth: 31 },
      4: { cellWidth: 23 },
    },
    alternateRowStyles: {
      fillColor: [252, 253, 255],
    },
    didDrawCell: (data) => {
      // Dibujar casilla de verificación vectorial en la primera columna de filas de datos
      if (data.section === "body" && data.column.index === 0 && data.row.cells[0]?.colSpan !== 5) {
        const size = 2.8;
        const cx = data.cell.x + (data.cell.width - size) / 2;
        const cy = data.cell.y + (data.cell.height - size) / 2;
        doc.setDrawColor(...COLORS.slate500);
        doc.setLineWidth(0.28);
        doc.roundedRect(cx, cy, size, size, 0.4, 0.4, "S");
      }
    },
  });

  drawFooterOnAllPages(doc);
  doc.save("Guia-Preparacion-IDI-UCV.pdf");
}

export async function downloadSingleExamPDF(data: SingleExamPdfInput): Promise<void> {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "letter" });
  const logo = await loadLogoPng();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 14;
  const maxWidth = pageWidth - marginX * 2;
  const bottomLimit = pageHeight - 30;

  let y = drawTopAccentAndHeader(doc, logo, "FICHA DE EXAMEN", data.category);

  // Badge de categoría
  doc.setFillColor(...COLORS.blueSoft);
  doc.setDrawColor(191, 219, 254);
  doc.setLineWidth(0.25);
  const badgeText = data.category.toUpperCase();
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.2);
  const badgeW = doc.getTextWidth(badgeText) + 6;
  doc.roundedRect(marginX, y, badgeW, 5.5, 2.5, 2.5, "FD");
  doc.setTextColor(...COLORS.navy);
  doc.text(badgeText, marginX + 3, y + 3.8);
  y += 9.5;

  // Título y descripción
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.setTextColor(...COLORS.slate900);
  const titleLines = doc.splitTextToSize(data.title, maxWidth);
  doc.text(titleLines, marginX, y);
  y += titleLines.length * 6.5 + 1;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(...COLORS.slate700);
  const descLines = doc.splitTextToSize(data.description, maxWidth);
  doc.text(descLines, marginX, y);
  y += descLines.length * 4.6 + 5;

  // Tarjetas de ficha técnica
  y = drawSummaryCards(doc, y, [
    { label: "Tipo / Metodología", value: data.tipoExamen },
    { label: "Entrega Estimada", value: data.deliveryTime, highlight: "navy" },
    {
      label: "Preparación",
      value: data.needsFasting ? "Requiere ayuno (8 h)" : "Sin ayuno estricto",
      highlight: data.needsFasting ? "amber" : undefined,
    },
    { label: "Toma de Muestra", value: data.sampleSchedule, highlight: "navy" },
  ]);

  const ensureSpace = (needed: number) => {
    if (y + needed > bottomLimit) {
      doc.addPage();
      y = drawTopAccentAndHeader(doc, logo, "FICHA DE EXAMEN", data.category);
    }
  };

  // Secciones clínicas del contenido Markdown
  for (const block of data.sections) {
    if (!block.text.trim()) continue;

    if (block.type === "h2") {
      ensureSpace(12);
      y += 2;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.setTextColor(...COLORS.navy);
      doc.text(block.text, marginX, y);
      y += 1.8;
      doc.setDrawColor(...COLORS.slate200);
      doc.setLineWidth(0.3);
      doc.line(marginX, y, pageWidth - marginX, y);
      y += 4.5;
    } else if (block.type === "h3") {
      ensureSpace(9);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9.5);
      doc.setTextColor(...COLORS.slate900);
      doc.text(block.text, marginX, y);
      y += 4.5;
    } else if (block.type === "li") {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.2);
      const lines = doc.splitTextToSize(block.text, maxWidth - 6);
      ensureSpace(lines.length * 4.4 + 2);
      doc.setFillColor(...COLORS.blue);
      doc.circle(marginX + 2, y - 1.1, 0.85, "F");
      doc.setTextColor(...COLORS.slate700);
      doc.text(lines, marginX + 5.5, y);
      y += lines.length * 4.4 + 1.2;
    } else {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.2);
      const lines = doc.splitTextToSize(block.text, maxWidth);
      ensureSpace(lines.length * 4.4 + 3);
      doc.setTextColor(...COLORS.slate700);
      doc.text(lines, marginX, y);
      y += lines.length * 4.4 + 2.5;
    }
  }

  // Caja de requisitos de preparación si requiere ayuno
  if (data.needsFasting) {
    ensureSpace(24);
    y += 3;
    doc.setFillColor(...COLORS.amberBg);
    doc.setDrawColor(...COLORS.amberBorder);
    doc.setLineWidth(0.35);
    doc.roundedRect(marginX, y, maxWidth, 21, 2, 2, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.8);
    doc.setTextColor(...COLORS.amberText);
    doc.text("Requisitos de Preparación Importantes", marginX + 3.5, y + 5.5);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.3);
    doc.text("• Asistir en ayunas (8 horas) para este estudio.", marginX + 3.5, y + 10.2);
    doc.text(`• Horario de toma de muestra: ${data.sampleSchedule}.`, marginX + 3.5, y + 14.2);
    doc.text("• Presentar cédula de identidad laminada y orden médica original.", marginX + 3.5, y + 18.2);
  }

  drawFooterOnAllPages(doc);
  doc.save(`IDI-UCV-${data.slug}.pdf`);
}
