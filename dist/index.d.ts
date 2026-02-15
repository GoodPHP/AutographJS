import { S as SignaturePadInstance, a as SignaturePadOptions, b as SendToAPIOptions, P as Point, B as BrushType } from './types-BF6Iky__.js';
export { c as SignaturePadProps, d as SignaturePadRef, e as StrokeData } from './types-BF6Iky__.js';

declare class SignaturePad implements SignaturePadInstance {
    private canvas;
    private ctx;
    private strokes;
    private redoStack;
    private currentStroke;
    private isDrawing;
    private _readOnly;
    private strokeColor;
    private strokeWidth;
    private backgroundColor;
    private brushType;
    constructor(canvas: HTMLCanvasElement, options?: SignaturePadOptions);
    private bindEvents;
    destroy(): void;
    private getPoint;
    private handlePointerDown;
    private handlePointerMove;
    private handlePointerUp;
    private redraw;
    clear(): void;
    undo(): void;
    redo(): void;
    disable(): void;
    enable(): void;
    toBase64(type?: string): string;
    toPNG(): string;
    toJPEG(): string;
    toSVG(): string;
    toBlob(type?: string): Promise<Blob>;
    isEmpty(): boolean;
    getStrokeCount(): number;
}

declare function sendToAPI(pad: SignaturePadInstance, options: SendToAPIOptions): Promise<Response>;

declare const drawStrokeWithBrush: (ctx: CanvasRenderingContext2D, points: Point[], strokeColor: string, strokeWidth: number, brushType: BrushType) => void;

export { BrushType, Point, SendToAPIOptions, SignaturePad, SignaturePadInstance, SignaturePadOptions, drawStrokeWithBrush, sendToAPI };
