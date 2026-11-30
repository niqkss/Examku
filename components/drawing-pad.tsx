"use client";

import { useEffect, useRef, useState } from "react";

import { Eraser, Grid, Pen, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type StrokePoint = {
  x: number;
  y: number;
};

export type DrawingMetrics = {
  hasStroke: boolean;
  strokeCount: number;
  inkLength: number;
  coveragePct: number;
};

export type DrawingData = {
  strokes: StrokePoint[][];
  metrics: DrawingMetrics;
  dataUrl: string;
  width: number;
  height: number;
};

const EMPTY_METRICS: DrawingMetrics = {
  hasStroke: false,
  strokeCount: 0,
  inkLength: 0,
  coveragePct: 0,
};

type DrawingPadProps = {
  lang?: "en" | "ms";
  disabled?: boolean;
  onDrawChange?: (hasDrawing: boolean) => void;
  onMetricsChange?: (metrics: DrawingMetrics) => void;
  onDataChange?: (data: DrawingData) => void;
};

const COLORS = [
  { name: "Black", hex: "#0f172a" },
  { name: "Blue", hex: "#2563eb" },
  { name: "Red", hex: "#dc2626" },
  { name: "Green", hex: "#16a34a" },
];

export const DrawingPad = ({
  lang = "en",
  disabled = false,
  onDrawChange,
  onMetricsChange,
  onDataChange,
}: DrawingPadProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState(COLORS[1].hex);
  const [isEraser, setIsEraser] = useState(false);
  const [showGrid, setShowGrid] = useState(true);
  const [metrics, setMetrics] = useState<DrawingMetrics>(EMPTY_METRICS);

  const strokesRef = useRef<StrokePoint[][]>([]);
  const currentStrokeRef = useRef<StrokePoint[] | null>(null);

  const statsRef = useRef({
    strokeCount: 0,
    inkLength: 0,
    currentStrokeDist: 0,
    lastX: 0,
    lastY: 0,
    minX: Infinity,
    maxX: -Infinity,
    minY: Infinity,
    maxY: -Infinity,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  }, []);

  const exportWhiteBgPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return "";
    const tmp = document.createElement("canvas");
    tmp.width = canvas.width;
    tmp.height = canvas.height;
    const tctx = tmp.getContext("2d");
    if (!tctx) return "";
    tctx.fillStyle = "#ffffff";
    tctx.fillRect(0, 0, tmp.width, tmp.height);
    tctx.drawImage(canvas, 0, 0);
    return tmp.toDataURL("image/png");
  };

  const publishMetrics = (includeDataUrl = true) => {
    const canvas = canvasRef.current;
    const s = statsRef.current;
    const width = canvas?.width ?? 640;
    const height = canvas?.height ?? 240;
    const spanW = s.maxX > s.minX ? Math.max(0, s.maxX - s.minX) : 0;
    const spanH = s.maxY > s.minY ? Math.max(0, s.maxY - s.minY) : 0;
    const coveragePct = Math.min(
      100,
      Math.round(((spanW * spanH) / (width * height)) * 100)
    );
    const next: DrawingMetrics = {
      hasStroke: s.strokeCount > 0 && s.inkLength > 12,
      strokeCount: s.strokeCount,
      inkLength: Math.round(s.inkLength),
      coveragePct,
    };
    setMetrics(next);
    onDrawChange?.(next.hasStroke);
    onMetricsChange?.(next);
    if (includeDataUrl) {
      onDataChange?.({
        strokes: strokesRef.current.map((st) => [...st]),
        metrics: next,
        dataUrl: next.hasStroke ? exportWhiteBgPng() : "",
        width,
        height,
      });
    }
  };

  const getCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const startDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (disabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.setPointerCapture(e.pointerId);
    const { x, y } = getCoords(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = isEraser ? "#ffffff" : color;
    ctx.lineWidth = isEraser ? 16 : 3;

    const s = statsRef.current;
    s.lastX = x;
    s.lastY = y;
    s.currentStrokeDist = 0;

    if (!isEraser) {
      // Draw immediate dot cap so single-click electron dots (●) render and register cleanly
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x, y);

      currentStrokeRef.current = [{ x, y }];
      s.minX = Math.min(s.minX, x);
      s.maxX = Math.max(s.maxX, x);
      s.minY = Math.min(s.minY, y);
      s.maxY = Math.max(s.maxY, y);
      s.inkLength += 4;
    } else {
      currentStrokeRef.current = null;
    }
    setIsDrawing(true);
  };

  const draw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing || disabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { x, y } = getCoords(e);
    ctx.lineTo(x, y);
    ctx.stroke();

    if (!isEraser) {
      const s = statsRef.current;
      const dist = Math.hypot(x - s.lastX, y - s.lastY);
      s.currentStrokeDist += dist;
      s.inkLength += dist;
      s.lastX = x;
      s.lastY = y;
      s.minX = Math.min(s.minX, x);
      s.maxX = Math.max(s.maxX, x);
      s.minY = Math.min(s.minY, y);
      s.maxY = Math.max(s.maxY, y);
      if (currentStrokeRef.current && dist >= 2) {
        currentStrokeRef.current.push({ x, y });
      }
      if (s.currentStrokeDist >= 6 && s.strokeCount === 0) {
        s.strokeCount = 1;
        publishMetrics(false);
      }
    }
  };

  const endDraw = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    const s = statsRef.current;
    if (!isEraser && currentStrokeRef.current) {
      strokesRef.current.push(currentStrokeRef.current);
      s.strokeCount = strokesRef.current.length;
    }
    currentStrokeRef.current = null;
    publishMetrics(true);
  };

  const clearCanvas = () => {
    if (disabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    strokesRef.current = [];
    currentStrokeRef.current = null;
    statsRef.current = {
      strokeCount: 0,
      inkLength: 0,
      currentStrokeDist: 0,
      lastX: 0,
      lastY: 0,
      minX: Infinity,
      maxX: -Infinity,
      minY: Infinity,
      maxY: -Infinity,
    };
    setMetrics(EMPTY_METRICS);
    onDrawChange?.(false);
    onMetricsChange?.(EMPTY_METRICS);
    onDataChange?.({
      strokes: [],
      metrics: EMPTY_METRICS,
      dataUrl: "",
      width: canvas.width,
      height: canvas.height,
    });
  };

  return (
    <div className="space-y-2 rounded-xl border-2 border-sky-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-[#131f24]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-extrabold text-sky-700 dark:text-sky-400">
            ✏️{" "}
            {lang === "ms"
              ? "Ruang Lukisan Rajah / Graf Kertas 2"
              : "Paper 2 Diagram / Graph Drawing Pad"}
          </span>
          {metrics.strokeCount > 0 && (
            <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-bold text-sky-700 dark:bg-sky-900/50 dark:text-sky-300">
              {metrics.strokeCount} {lang === "ms" ? "garisan" : "strokes"}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {COLORS.map((c) => (
            <button
              key={c.hex}
              type="button"
              disabled={disabled}
              onClick={() => {
                setColor(c.hex);
                setIsEraser(false);
              }}
              aria-label={c.name}
              className={cn(
                "h-6 w-6 rounded-full border-2 transition disabled:opacity-50",
                !isEraser && color === c.hex
                  ? "scale-110 border-sky-500 ring-2 ring-sky-200"
                  : "border-white"
              )}
              style={{ backgroundColor: c.hex }}
            />
          ))}

          <Button
            type="button"
            size="sm"
            disabled={disabled}
            variant={!isEraser ? "secondary" : "ghost"}
            onClick={() => setIsEraser(false)}
            className="h-7 px-2 text-xs"
          >
            <Pen className="h-3.5 w-3.5" />
          </Button>
          <Button
            type="button"
            size="sm"
            disabled={disabled}
            variant={isEraser ? "secondary" : "ghost"}
            onClick={() => setIsEraser(true)}
            className="h-7 px-2 text-xs"
          >
            <Eraser className="h-3.5 w-3.5" />
          </Button>
          <Button
            type="button"
            size="sm"
            variant={showGrid ? "primaryOutline" : "ghost"}
            onClick={() => setShowGrid((g) => !g)}
            className="h-7 px-2 text-xs"
            title="Toggle graph grid"
          >
            <Grid className="h-3.5 w-3.5" />
          </Button>
          <Button
            type="button"
            size="sm"
            disabled={disabled}
            variant="dangerOutline"
            onClick={clearCanvas}
            className="h-7 px-2 text-xs"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      <div
        className="relative overflow-hidden rounded-lg border-2 border-slate-200 bg-white"
        style={
          showGrid
            ? {
                backgroundImage:
                  "linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }
            : undefined
        }
      >
        <canvas
          ref={canvasRef}
          width={640}
          height={240}
          onPointerDown={startDraw}
          onPointerMove={draw}
          onPointerUp={endDraw}
          onPointerLeave={endDraw}
          className={cn(
            "h-[200px] w-full touch-none",
            disabled ? "cursor-not-allowed opacity-90" : "cursor-crosshair"
          )}
        />
      </div>
    </div>
  );
};
