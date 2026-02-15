import type { Point, BrushType } from "./types";

export const drawStrokeWithBrush = (
  ctx: CanvasRenderingContext2D,
  points: Point[],
  strokeColor: string,
  strokeWidth: number,
  brushType: BrushType
): void => {
  if (points.length < 2) return;
  ctx.strokeStyle = strokeColor;
  ctx.fillStyle = strokeColor;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  switch (brushType) {
    case "pen": {
      ctx.beginPath();
      for (let i = 0; i < points.length - 1; i++) {
        const p = points[i];
        const next = points[i + 1];
        ctx.lineWidth = strokeWidth * (0.5 + p.pressure * 0.5);
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(next.x, next.y);
      }
      ctx.stroke();
      break;
    }
    case "marker": {
      ctx.globalAlpha = 0.4;
      ctx.lineWidth = strokeWidth * 4;
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y);
      }
      ctx.stroke();
      ctx.globalAlpha = 1;
      break;
    }
    case "calligraphy": {
      ctx.beginPath();
      for (let i = 0; i < points.length - 1; i++) {
        const p = points[i];
        const next = points[i + 1];
        const angle = Math.atan2(next.y - p.y, next.x - p.x);
        const widthFactor = Math.abs(Math.sin(angle)) * 0.8 + 0.2;
        ctx.lineWidth = strokeWidth * 3 * widthFactor * (0.5 + p.pressure * 0.5);
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(next.x, next.y);
      }
      ctx.stroke();
      break;
    }
    case "dotted": {
      for (let i = 0; i < points.length; i += 2) {
        const p = points[i];
        const radius = strokeWidth * (0.4 + p.pressure * 0.6);
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
  }
};
