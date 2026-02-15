type BrushType = "pen" | "marker" | "calligraphy" | "dotted";
interface Point {
    x: number;
    y: number;
    pressure: number;
}
interface StrokeData {
    points: Point[];
    brush: BrushType;
    color: string;
    width: number;
}
interface SignaturePadOptions {
    width?: number;
    height?: number;
    strokeColor?: string;
    strokeWidth?: number;
    backgroundColor?: string;
    brushType?: BrushType;
    pressure?: boolean;
    readOnly?: boolean;
}
interface SignaturePadInstance {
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
interface SendToAPIOptions {
    url: string;
    method?: string;
    format?: "png" | "jpeg" | "svg" | "base64";
    headers?: Record<string, string>;
    metadata?: Record<string, unknown>;
}
interface SignaturePadProps extends SignaturePadOptions {
    onChange?: () => void;
    className?: string;
}
type SignaturePadRef = SignaturePadInstance;

export type { BrushType as B, Point as P, SignaturePadInstance as S, SignaturePadOptions as a, SendToAPIOptions as b, SignaturePadProps as c, SignaturePadRef as d, StrokeData as e };
