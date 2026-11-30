"use client";

import { useEffect, useRef, useState } from "react";

import { Eraser, Grid, Pen, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type DrawingPadProps = {
  lang?: "en" | "ms";
  onDrawChange?: (hasDrawing: boolean) => void;
};

const COLORS = [
  { name: "Black", hex: "#0f172a" },
  { name: "Blue", hex: "#2563eb" },
  { name: "Red", hex: "#dc2626" },
  { name: "Green", hex: "#16a34a" },
];

export const DrawingPad = ({ lang = "en", onDrawChange }: DrawingPadProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState(COLORS[1].hex);
  const [isEraser, setIsEraser] = useState(false);
  const [showGrid, setShowGrid] = useState(true);
  const [hasStroke, setHasStroke] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  }, []);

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
    setIsDrawing(true);
  };

  const draw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { x, y } = getCoords(e);
    ctx.lineTo(x, y);
    ctx.stroke();
    if (!hasStroke) {
      setHasStroke(true);
      onDrawChange?.(true);
    }
  };

  const endDraw = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasStroke(false);
    onDrawChange?.(false);
  };

  return (
    <div className="space-y-2 rounded-xl border-2 border-sky-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-[#131f24]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-extrabold text-sky-700 dark:text-sky-400">
          ✏️{" "}
          {lang === "ms"
            ? "Ruang Lukisan Rajah / Graf Kertas 2"
            : "Paper 2 Diagram / Graph Drawing Pad"}
        </span>

        <div className="flex flex-wrap items-center gap-1.5">
          {COLORS.map((c) => (
            <button
              key={c.hex}
              type="button"
              onClick={() => {
                setColor(c.hex);
                setIsEraser(false);
              }}
              aria-label={c.name}
              className={cn(
                "h-6 w-6 rounded-full border-2 transition",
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
            variant={!isEraser ? "secondary" : "ghost"}
            onClick={() => setIsEraser(false)}
            className="h-7 px-2 text-xs"
          >
            <Pen className="h-3.5 w-3.5" />
          </Button>
          <Button
            type="button"
            size="sm"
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
          className="h-[200px] w-full cursor-crosshair touch-none"
        />
      </div>
    </div>
  );
};
