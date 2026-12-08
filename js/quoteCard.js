/**
 * Renderizador de Cartão Literário em PNG (1080x1350) com 3 estilos: Vinho, Papel e Ébano
 */

const CARD_THEMES = {
  wine: {
    bgTop: "#2B1115",
    bgBottom: "#13080A",
    borderOuter: "rgba(197, 164, 114, 0.45)",
    borderInner: "rgba(197, 164, 114, 0.16)",
    eyebrow: "#C5A472",
    text: "#EFE8DD",
    source: "#C5A472",
    sig: "#EFE8DD"
  },
  paper: {
    bgTop: "#F6F1E7",
    bgBottom: "#E7DEC9",
    borderOuter: "rgba(92, 66, 38, 0.35)",
    borderInner: "rgba(92, 66, 38, 0.14)",
    eyebrow: "#7D5B34",
    text: "#221814",
    source: "#6D4D2B",
    sig: "#221814"
  },
  ebony: {
    bgTop: "#171616",
    bgBottom: "#090909",
    borderOuter: "rgba(197, 164, 114, 0.35)",
    borderInner: "rgba(255, 255, 255, 0.08)",
    eyebrow: "#C5A472",
    text: "#E8E2D7",
    source: "#B89A6C",
    sig: "#E8E2D7"
  }
};

export function renderQuoteCardCanvas(quoteText, sourceTitle, themeKey = "wine", authorSig = "Leonan Freitas") {
  const canvas = document.getElementById("quote-card-canvas");
  if (!canvas) return null;
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  const t = CARD_THEMES[themeKey] || CARD_THEMES.wine;

  // Fundo
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, t.bgTop);
  grad.addColorStop(1, t.bgBottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Molduras finas
  ctx.strokeStyle = t.borderOuter;
  ctx.lineWidth = 2;
  ctx.strokeRect(64, 64, W - 128, H - 128);

  ctx.strokeStyle = t.borderInner;
  ctx.lineWidth = 1;
  ctx.strokeRect(82, 82, W - 164, H - 164);

  // Cabeçalho
  ctx.fillStyle = t.eyebrow;
  ctx.font = "500 20px 'Plus Jakarta Sans', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("GABINETE LITERÁRIO", W / 2, 165);

  // Quebra inteligente do texto selecionado
  ctx.fillStyle = t.text;
  const isLong = quoteText.length > 260;
  const fontSize = isLong ? 36 : 44;
  const lineHeight = isLong ? 56 : 68;
  ctx.font = `italic ${fontSize}px Lora, Georgia, serif`;

  const maxWidth = W - 230;
  const rawLines = quoteText.split("\n");
  const wrappedLines = [];

  rawLines.forEach((rawLine) => {
    const words = rawLine.split(" ");
    let currentLine = "";
    words.forEach((word) => {
      const testLine = currentLine ? `${currentLine} ${word}` : word;
      if (ctx.measureText(testLine).width > maxWidth) {
        wrappedLines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    });
    wrappedLines.push(currentLine);
  });

  const maxLines = isLong ? 14 : 11;
  const displayLines = wrappedLines.slice(0, maxLines);
  if (wrappedLines.length > maxLines) {
    displayLines[maxLines - 1] = displayLines[maxLines - 1].replace(/[.,;]?$/, "...");
  }

  const totalTextHeight = displayLines.length * lineHeight;
  let startY = (H - totalTextHeight) / 2 + 12;

  displayLines.forEach((line) => {
    ctx.fillText(line, W / 2, startY);
    startY += lineHeight;
  });

  // Linha divisória
  ctx.strokeStyle = t.borderOuter;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 75, H - 265);
  ctx.lineTo(W / 2 + 75, H - 265);
  ctx.stroke();

  // Obra & Assinatura
  ctx.fillStyle = t.source;
  ctx.font = "400 26px Lora, Georgia, serif";
  ctx.fillText(sourceTitle, W / 2, H - 208);

  ctx.fillStyle = t.sig;
  ctx.font = "400 48px 'Bilbo Swash Caps', Georgia, cursive";
  ctx.fillText(authorSig, W / 2, H - 140);

  return canvas;
}

export function downloadQuoteCard(quoteText, sourceTitle, themeKey = "wine") {
  const canvas = renderQuoteCardCanvas(quoteText, sourceTitle, themeKey);
  if (!canvas) return;
  const link = document.createElement("a");
  link.download = `citacao-${sourceTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${themeKey}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}
