"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const MESSAGE =
  "The frontend serves as the citizen-facing interface. It contains the feedback form, rating mechanism, and a responsive UI that adjusts to mobile and desktop devices. The design focuses on simplicity and accessibility.";

export function ImageComposer() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [dataUrl, setDataUrl] = useState<string>("");
  const [background, setBackground] = useState("#0b4f6c");
  const [textColor, setTextColor] = useState("#ffffff");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    const width = canvas.width;
    const height = canvas.height;

    ctx.fillStyle = background;
    ctx.fillRect(0, 0, width, height);

    const padding = 60;
    const maxWidth = width - padding * 2;

    ctx.fillStyle = textColor;
    ctx.font = "bold 48px 'Inter', 'Segoe UI', sans-serif";
    ctx.textBaseline = "top";

    wrapText(ctx, MESSAGE, padding, padding, maxWidth, 60);

    const url = canvas.toDataURL("image/png");
    setDataUrl(url);
  }, [background, textColor]);

  const handleDownload = () => {
    if (!dataUrl) return;
    const link = document.createElement("a");
    link.download = "citizen-feedback-text.png";
    link.href = dataUrl;
    link.click();
  };

  return (
    <section className="card">
      <header className="card__header">
        <h2>Generate visual summary</h2>
        <p>
          Export the program vision as a social-ready image. Customize colors to match your civic brand,
          then download instantly.
        </p>
      </header>

      <div className="composer">
        <div className="composer__controls">
          <label className="form__field">
            <span className="form__label">Background color</span>
            <input type="color" value={background} onChange={(event) => setBackground(event.target.value)} />
          </label>
          <label className="form__field">
            <span className="form__label">Text color</span>
            <input type="color" value={textColor} onChange={(event) => setTextColor(event.target.value)} />
          </label>
          <button type="button" className="secondary-button" onClick={handleDownload} disabled={!dataUrl}>
            Download image
          </button>
        </div>

        <div className="composer__preview">
          <canvas ref={canvasRef} width={1200} height={630} style={{ display: "none" }} aria-hidden="true" />
          {dataUrl && (
            <Image
              src={dataUrl}
              alt="Text transformed into a civic program explainer image"
              width={1200}
              height={630}
              priority
              unoptimized
              className="composer__image"
            />
          )}
        </div>
      </div>
    </section>
  );
}

function wrapText(
  context: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
) {
  const paragraphs = text.split(/\n+/);
  let cursorY = y;

  paragraphs.forEach((paragraph, index) => {
    const words = paragraph.split(" ");
    let line = "";

    words.forEach((word) => {
      const testLine = `${line}${word} `;
      const { width } = context.measureText(testLine);
      if (width > maxWidth && line !== "") {
        context.fillText(line.trim(), x, cursorY);
        line = `${word} `;
        cursorY += lineHeight;
      } else {
        line = testLine;
      }
    });

    if (line.trim() !== "") {
      context.fillText(line.trim(), x, cursorY);
      cursorY += lineHeight;
    }

    if (index < paragraphs.length - 1) {
      cursorY += lineHeight;
    }
  });
}
