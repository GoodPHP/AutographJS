import type { Point, BrushType, StrokeData, SignaturePadOptions, SignaturePadInstance } from "./types";
import { drawStrokeWithBrush } from "./brushes";

export class SignaturePad implements SignaturePadInstance {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private strokes: StrokeData[] = [];
  private redoStack: StrokeData[] = [];
  private currentStroke: Point[] = [];
  private isDrawing = false;
  private _readOnly = false;

  private strokeColor: string;
  private strokeWidth: number;
  private backgroundColor: string;
  private brushType: BrushType;

  constructor(canvas: HTMLCanvasElement, options: SignaturePadOptions = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d")!;

    const {
      width = 600,
      height = 200,
      strokeColor = "#1a1a2e",
      strokeWidth = 2.5,
      backgroundColor = "#ffffff",
      brushType = "pen",
      readOnly = false,
    } = options;

    this.canvas.width = width;
    this.canvas.height = height;
    this.strokeColor = strokeColor;
    this.strokeWidth = strokeWidth;
    this.backgroundColor = backgroundColor;
    this.brushType = brushType;
    this._readOnly = readOnly;

    this.bindEvents();
    this.redraw();
  }

  private bindEvents() {
    this.canvas.addEventListener("pointerdown", this.handlePointerDown);
    this.canvas.addEventListener("pointermove", this.handlePointerMove);
    this.canvas.addEventListener("pointerup", this.handlePointerUp);
    this.canvas.addEventListener("pointerleave", this.handlePointerUp);
  }

  destroy() {
    this.canvas.removeEventListener("pointerdown", this.handlePointerDown);
    this.canvas.removeEventListener("pointermove", this.handlePointerMove);
    this.canvas.removeEventListener("pointerup", this.handlePointerUp);
    this.canvas.removeEventListener("pointerleave", this.handlePointerUp);
  }

  private getPoint = (e: PointerEvent): Point => {
    const rect = this.canvas.getBoundingClientRect();
    const scaleX = this.canvas.width / rect.width;
    const scaleY = this.canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
      pressure: e.pressure || 0.5,
    };
  };

  private handlePointerDown = (e: PointerEvent) => {
    if (this._readOnly) return;
    e.preventDefault();
    (e.target as HTMLCanvasElement).setPointerCapture(e.pointerId);
    this.isDrawing = true;
    this.currentStroke = [this.getPoint(e)];
  };

  private handlePointerMove = (e: PointerEvent) => {
    if (!this.isDrawing || this._readOnly) return;
    const point = this.getPoint(e);
    this.currentStroke.push(point);
    drawStrokeWithBrush(
      this.ctx,
      this.currentStroke.slice(-2),
      this.strokeColor,
      this.strokeWidth,
      this.brushType
    );
  };

  private handlePointerUp = () => {
    if (!this.isDrawing) return;
    this.isDrawing = false;
    if (this.currentStroke.length > 1) {
      this.strokes.push({
        points: this.currentStroke,
        brush: this.brushType,
        color: this.strokeColor,
        width: this.strokeWidth,
      });
      this.redoStack = [];
    }
    this.currentStroke = [];
  };

  private redraw() {
    if (this.backgroundColor === "transparent") {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    } else {
      this.ctx.fillStyle = this.backgroundColor;
      this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }
    this.strokes.forEach((s) =>
      drawStrokeWithBrush(this.ctx, s.points, s.color, s.width, s.brush)
    );
  }

  clear() {
    this.strokes = [];
    this.redoStack = [];
    this.redraw();
  }

  undo() {
    if (this.strokes.length === 0) return;
    const last = this.strokes.pop()!;
    this.redoStack.unshift(last);
    this.redraw();
  }

  redo() {
    if (this.redoStack.length === 0) return;
    const first = this.redoStack.shift()!;
    this.strokes.push(first);
    this.redraw();
  }

  disable() {
    this._readOnly = true;
  }

  enable() {
    this._readOnly = false;
  }

  toBase64(type = "image/png"): string {
    return this.canvas.toDataURL(type);
  }

  toPNG(): string {
    return this.canvas.toDataURL("image/png");
  }

  toJPEG(): string {
    return this.canvas.toDataURL("image/jpeg");
  }

  toSVG(): string {
    const w = this.canvas.width;
    const h = this.canvas.height;

    const paths = this.strokes.map((s) => {
      if (s.points.length < 2) return "";
      let d = `M ${s.points[0].x.toFixed(2)} ${s.points[0].y.toFixed(2)}`;
      for (let i = 1; i < s.points.length; i++) {
        d += ` L ${s.points[i].x.toFixed(2)} ${s.points[i].y.toFixed(2)}`;
      }
      const sw = s.brush === "marker" ? s.width * 4 : s.brush === "calligraphy" ? s.width * 2 : s.width;
      const opacity = s.brush === "marker" ? 0.4 : 1;
      return `<path d="${d}" stroke="${s.color}" stroke-width="${sw}" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${opacity}"/>`;
    });

    const bg =
      this.backgroundColor !== "transparent"
        ? `<rect width="${w}" height="${h}" fill="${this.backgroundColor}"/>`
        : "";

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${bg}${paths.join("")}</svg>`;
  }

  async toBlob(type = "image/png"): Promise<Blob> {
    return new Promise((resolve) => {
      this.canvas.toBlob((blob) => resolve(blob!), type);
    });
  }

  isEmpty(): boolean {
    return this.strokes.length === 0;
  }

  getStrokeCount(): number {
    return this.strokes.length;
  }
}
