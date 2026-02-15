import { useRef, useEffect, useState, useCallback, forwardRef, useImperativeHandle } from "react";
import type { Point, StrokeData, SignaturePadRef, SignaturePadProps } from "./types";
import { drawStrokeWithBrush } from "./brushes";

export const SignaturePad = forwardRef<SignaturePadRef, SignaturePadProps>(
  (
    {
      width = 600,
      height = 200,
      strokeColor = "#1a1a2e",
      strokeWidth = 2.5,
      backgroundColor = "#ffffff",
      brushType = "pen",
      className,
      onChange,
    },
    ref
  ) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isDrawing, setIsDrawing] = useState(false);
    const [strokes, setStrokes] = useState<StrokeData[]>([]);
    const [redoStack, setRedoStack] = useState<StrokeData[]>([]);
    const currentStroke = useRef<Point[]>([]);

    const getCtx = useCallback(() => canvasRef.current?.getContext("2d"), []);

    const redraw = useCallback(() => {
      const ctx = getCtx();
      const canvas = canvasRef.current;
      if (!ctx || !canvas) return;

      if (backgroundColor === "transparent") {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      } else {
        ctx.fillStyle = backgroundColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      strokes.forEach((s) => drawStrokeWithBrush(ctx, s.points, s.color, s.width, s.brush));
    }, [strokes, backgroundColor, getCtx]);

    useEffect(() => {
      redraw();
    }, [redraw]);

    const getPoint = (e: React.PointerEvent<HTMLCanvasElement>): Point => {
      const canvas = canvasRef.current!;
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      return {
        x: (e.clientX - rect.left) * scaleX,
        y: (e.clientY - rect.top) * scaleY,
        pressure: e.pressure || 0.5,
      };
    };

    const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
      e.preventDefault();
      (e.target as HTMLCanvasElement).setPointerCapture(e.pointerId);
      setIsDrawing(true);
      currentStroke.current = [getPoint(e)];
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (!isDrawing) return;
      const point = getPoint(e);
      currentStroke.current.push(point);
      const ctx = getCtx();
      if (ctx) {
        drawStrokeWithBrush(ctx, currentStroke.current.slice(-2), strokeColor, strokeWidth, brushType);
      }
    };

    const handlePointerUp = () => {
      if (!isDrawing) return;
      setIsDrawing(false);
      if (currentStroke.current.length > 1) {
        setStrokes((prev) => [
          ...prev,
          { points: currentStroke.current, brush: brushType, color: strokeColor, width: strokeWidth },
        ]);
        setRedoStack([]);
        onChange?.();
      }
      currentStroke.current = [];
    };

    const buildSVG = useCallback((): string => {
      const paths = strokes.map((s) => {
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
        backgroundColor !== "transparent"
          ? `<rect width="${width}" height="${height}" fill="${backgroundColor}"/>`
          : "";

      return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${bg}${paths.join("")}</svg>`;
    }, [strokes, width, height, backgroundColor]);

    useImperativeHandle(ref, () => ({
      clear: () => {
        setStrokes([]);
        setRedoStack([]);
        onChange?.();
      },
      undo: () => {
        setStrokes((prev) => {
          if (prev.length === 0) return prev;
          const last = prev[prev.length - 1];
          setRedoStack((r) => [last, ...r]);
          return prev.slice(0, -1);
        });
        onChange?.();
      },
      redo: () => {
        setRedoStack((prev) => {
          if (prev.length === 0) return prev;
          const [first, ...rest] = prev;
          setStrokes((s) => [...s, first]);
          onChange?.();
          return rest;
        });
      },
      toBase64: (type = "image/png") => canvasRef.current?.toDataURL(type) ?? "",
      toPNG: () => canvasRef.current?.toDataURL("image/png") ?? "",
      toJPEG: () => canvasRef.current?.toDataURL("image/jpeg") ?? "",
      toSVG: () => buildSVG(),
      isEmpty: () => strokes.length === 0,
      getStrokeCount: () => strokes.length,
    }));

    return (
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        className={className}
        style={{ width: "100%", maxWidth: width, height: "auto", aspectRatio: `${width}/${height}` }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      />
    );
  }
);

SignaturePad.displayName = "SignaturePad";
