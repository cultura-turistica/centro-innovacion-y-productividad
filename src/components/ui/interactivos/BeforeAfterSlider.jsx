"use client";
import React, { useState, useRef } from 'react';
import Image from 'next/image';

export default function BeforeAfterSlider({
  title,
  imageBefore,
  imageAfter,
  labelBefore = "Antes",
  labelAfter = "Después",
  themeColor = "#4f46e5",
  effectBefore = null // e.g. "noise", "blur"
}) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef(null);

  const updatePositionFromClientX = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width <= 0) return;
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPosition((x / rect.width) * 100);
  };

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = (e) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  if (!imageBefore || !imageAfter) return null;

  return (
    <div className="w-full max-w-4xl mx-auto my-12">
      {title && (
        <h3 className="text-lg sm:text-xl font-bold text-slate-800 mb-4 text-center">
          {title}
        </h3>
      )}

      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative w-full aspect-video rounded-3xl overflow-hidden cursor-ew-resize select-none touch-pan-y shadow-xl shadow-slate-200/50 bg-slate-100"
      >
        {/* After Image (Background) */}
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src={imageAfter}
            alt={labelAfter}
            fill
            draggable={false}
            className="object-cover select-none"
            sizes="(max-width: 1200px) 100vw, 1200px"
          />
        </div>

        {/* Before Image (Clipped overlay) */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <Image
            src={imageBefore}
            alt={labelBefore}
            fill
            draggable={false}
            className={`object-cover select-none ${
              effectBefore === 'blur' ? 'blur-md' :
              effectBefore === 'noise' ? 'brightness-[1.1] contrast-[0.8] saturate-[0.6]' : ''
            }`}
            sizes="(max-width: 1200px) 100vw, 1200px"
          />

          {/* Noise Overlay Effect */}
          {effectBefore === 'noise' && (
            <>
              <div
                className="absolute inset-0 mix-blend-hard-light opacity-50 pointer-events-none"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='matrix' values='1 0 0 0 0, 1 0 0 0 0, 1 0 0 0 0, 0 0 0 1 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`
                }}
              />
              <div
                className="absolute inset-0 mix-blend-color opacity-40 pointer-events-none"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.2' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`
                }}
              />
            </>
          )}
        </div>

        {/* Slider Handle (z-20 para quedar SIEMPRE encima de ambas imágenes) */}
        <div
          className="absolute top-0 bottom-0 z-20 w-1 bg-white flex justify-center items-center pointer-events-none -translate-x-1/2"
          style={{ left: `${sliderPosition}%` }}
        >
          <div
            className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center border border-slate-200"
            style={{ color: themeColor }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="rotate-180 -ml-2" aria-hidden="true">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </div>
        </div>

        {/* Labels (z-20 para que la etiqueta izquierda nunca quede tapada) */}
        <div className="absolute bottom-4 left-4 z-20 pointer-events-none">
          <span className="bg-black/60 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
            {labelBefore}
          </span>
        </div>
        <div className="absolute bottom-4 right-4 z-20 pointer-events-none">
          <span className="bg-black/60 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
            {labelAfter}
          </span>
        </div>

        {/* Control accesible por teclado (flechas izquierda/derecha) */}
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={Math.round(sliderPosition)}
          onChange={(e) => setSliderPosition(Number(e.target.value))}
          aria-label={`Comparar ${labelBefore} frente a ${labelAfter}`}
          className="sr-only"
        />
      </div>
    </div>
  );
}
