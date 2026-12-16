"use client";

import { useEffect, useRef } from "react";

/**
 * Drop-in replacement for <MatchaScene /> once you have real art.
 *
 * Render your Blender animation (or scan hand-drawn frames) as
 *   public/frames/matcha_000.webp … matcha_179.webp
 * then in MatchaHero.tsx set SCENE_MODE = "frames".
 * Scroll progress picks the frame; the canvas covers the viewport.
 */
export default function ImageSequenceScene({
  progress,
  frameCount = 180,
  path = (i: number) => `/frames/matcha_${String(i).padStart(3, "0")}.webp`,
}: {
  progress: number;
  frameCount?: number;
  path?: (i: number) => string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const lastFrame = useRef(-1);

  useEffect(() => {
    imagesRef.current = Array.from({ length: frameCount }, (_, i) => {
      const img = new Image();
      img.src = path(i);
      return img;
    });
  }, [frameCount, path]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const frame = Math.min(frameCount - 1, Math.floor(progress * frameCount));
    const img = imagesRef.current[frame];
    if (frame === lastFrame.current || !img) return;

    const draw = () => {
      const dpr = window.devicePixelRatio || 1;
      const { clientWidth: w, clientHeight: h } = canvas;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const scale = Math.max((w * dpr) / img.naturalWidth, (h * dpr) / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      ctx.drawImage(img, (w * dpr - dw) / 2, (h * dpr - dh) / 2, dw, dh);
      lastFrame.current = frame;
    };
    if (img.complete) draw();
    else img.onload = draw;
  }, [progress, frameCount]);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}
