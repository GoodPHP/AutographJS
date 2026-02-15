export type BrushType = "pen" | "marker" | "calligraphy" | "dotted";

export interface Point {
  x: number;
  y: number;
  pressure: number;
}

export interface StrokeData {
  points: Point[];
  brush: BrushType;
  color: string;
  width: number;
}

export interface SignaturePadOptions {
  width?: number;
  height?: number;
  strokeColor?: string;
  strokeWidth?: number;
  backgroundColor?: string;
  brushType?: BrushType;
  pressure?: boolean;
  readOnly?: boolean;
}

export interface SignaturePadInstance {
  clear(): void;
  undo(): void;
  redo(): void;
  toBase64(type?: string): string;
  toPNG(): string;
  toJPEG(): string;
  toSVG(): string;
  isEmpty(): boolean;
  getStrokeCount(): number;
}

export interface SendToAPIOptions {
  url: string;
  method?: string;
  format?: "png" | "jpeg" | "svg" | "base64";
  headers?: Record<string, string>;
  metadata?: Record<string, unknown>;
}

export interface SignaturePadProps extends SignaturePadOptions {
  onChange?: () => void;
  className?: string;
}

export type SignaturePadRef = SignaturePadInstance;
