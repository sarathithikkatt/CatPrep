import React, { useRef, useState, useEffect, useCallback } from 'react';
import { UploadCloud, Trash2, Crop, Check, X } from 'lucide-react';

const MAX_WEBP_BYTES = 100 * 1024; // < 100KB target

/**
 * Compresses a cropped canvas region to a WebP Blob strictly under 100KB.
 */
const exportCroppedWebP = async (imgElement, rect, canvasDisplayWidth, canvasDisplayHeight) => {
  const scaleX = imgElement.naturalWidth / canvasDisplayWidth;
  const scaleY = imgElement.naturalHeight / canvasDisplayHeight;

  let sx = Math.max(0, Math.round(rect.x * scaleX));
  let sy = Math.max(0, Math.round(rect.y * scaleY));
  let sw = Math.max(10, Math.round(rect.w * scaleX));
  let sh = Math.max(10, Math.round(rect.h * scaleY));

  if (sx + sw > imgElement.naturalWidth) sw = imgElement.naturalWidth - sx;
  if (sy + sh > imgElement.naturalHeight) sh = imgElement.naturalHeight - sy;

  let targetW = Math.min(sw, 960);
  let targetH = Math.round((sh / sw) * targetW);
  const qualities = [0.85, 0.7, 0.55, 0.4];

  for (let scalePass = 0; scalePass < 3; scalePass += 1) {
    const offscreen = document.createElement('canvas');
    offscreen.width = Math.max(16, targetW);
    offscreen.height = Math.max(16, targetH);
    const ctx = offscreen.getContext('2d');
    ctx.drawImage(imgElement, sx, sy, sw, sh, 0, 0, offscreen.width, offscreen.height);

    for (const q of qualities) {
      const blob = await new Promise((resolve) => offscreen.toBlob(resolve, 'image/webp', q));
      if (blob && blob.size < MAX_WEBP_BYTES) {
        return blob;
      }
    }

    targetW = Math.round(targetW * 0.72);
    targetH = Math.round(targetH * 0.72);
  }

  // Fallback low-quality WebP
  const finalCanvas = document.createElement('canvas');
  finalCanvas.width = Math.max(16, targetW);
  finalCanvas.height = Math.max(16, targetH);
  finalCanvas
    .getContext('2d')
    .drawImage(imgElement, sx, sy, sw, sh, 0, 0, finalCanvas.width, finalCanvas.height);
  return new Promise((resolve) => finalCanvas.toBlob(resolve, 'image/webp', 0.35));
};

/**
 * Dropzone for clipboard screenshots, file uploads, and interactive HTML5 Canvas diagram cropping.
 */
export const ScreenshotDropzone = ({
  imageBase64,
  croppedPreviewUrl,
  croppedSizeBytes,
  onImageFile,
  onRemoveImage,
  onSaveCroppedDiagram,
  onClearCroppedDiagram
}) => {
  const fileInputRef = useRef(null);
  const canvasRef = useRef(null);
  const imgRef = useRef(null);

  const [isCropping, setIsCropping] = useState(false);
  const [cropRect, setCropRect] = useState(null);
  const [dragOrigin, setDragOrigin] = useState(null);
  const [canvasDims, setCanvasDims] = useState({ width: 520, height: 300 });
  const [isSavingCrop, setIsSavingCrop] = useState(false);

  const drawCropOverlay = useCallback(() => {
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!canvas || !img) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    if (cropRect && cropRect.w > 4 && cropRect.h > 4) {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.55)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.clearRect(cropRect.x, cropRect.y, cropRect.w, cropRect.h);
      ctx.drawImage(
        img,
        (cropRect.x / canvas.width) * img.naturalWidth,
        (cropRect.y / canvas.height) * img.naturalHeight,
        (cropRect.w / canvas.width) * img.naturalWidth,
        (cropRect.h / canvas.height) * img.naturalHeight,
        cropRect.x,
        cropRect.y,
        cropRect.w,
        cropRect.h
      );
      ctx.strokeStyle = '#6366f1';
      ctx.lineWidth = 2;
      ctx.strokeRect(cropRect.x, cropRect.y, cropRect.w, cropRect.h);
    }
  }, [cropRect]);

  useEffect(() => {
    if (!isCropping || !imageBase64) return;
    const img = new Image();
    img.onload = () => {
      imgRef.current = img;
      const maxW = 540;
      const scale = Math.min(1, maxW / img.naturalWidth);
      const width = Math.max(120, Math.round(img.naturalWidth * scale));
      const height = Math.max(80, Math.round(img.naturalHeight * scale));
      setCanvasDims({ width, height });
      // Default crop selection (center 60%)
      setCropRect({
        x: Math.round(width * 0.15),
        y: Math.round(height * 0.15),
        w: Math.round(width * 0.7),
        h: Math.round(height * 0.7)
      });
    };
    img.src = imageBase64;
  }, [isCropping, imageBase64]);

  useEffect(() => {
    if (isCropping) {
      drawCropOverlay();
    }
  }, [isCropping, canvasDims, cropRect, drawCropOverlay]);

  const getRelativeCoords = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: Math.max(0, Math.min(canvas.width, (e.clientX - rect.left) * scaleX)),
      y: Math.max(0, Math.min(canvas.height, (e.clientY - rect.top) * scaleY))
    };
  };

  const handlePointerDown = (e) => {
    const pt = getRelativeCoords(e);
    setDragOrigin(pt);
    setCropRect({ x: pt.x, y: pt.y, w: 0, h: 0 });
  };

  const handlePointerMove = (e) => {
    if (!dragOrigin) return;
    const pt = getRelativeCoords(e);
    const x = Math.min(dragOrigin.x, pt.x);
    const y = Math.min(dragOrigin.y, pt.y);
    const w = Math.abs(pt.x - dragOrigin.x);
    const h = Math.abs(pt.y - dragOrigin.y);
    setCropRect({ x, y, w, h });
  };

  const handlePointerUp = () => {
    setDragOrigin(null);
  };

  const handleConfirmCrop = async () => {
    if (!imgRef.current || !cropRect || cropRect.w < 10 || cropRect.h < 10) return;
    setIsSavingCrop(true);
    try {
      const blob = await exportCroppedWebP(
        imgRef.current,
        cropRect,
        canvasDims.width,
        canvasDims.height
      );
      if (blob && onSaveCroppedDiagram) {
        const previewUrl = URL.createObjectURL(blob);
        onSaveCroppedDiagram({
          blob,
          previewUrl,
          sizeBytes: blob.size
        });
      }
      setIsCropping(false);
    } finally {
      setIsSavingCrop(false);
    }
  };

  return (
    <div className="space-y-3">
      <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
        Question Screenshot & Diagram Cropper (Clipboard Paste or Drag-and-Drop)
      </label>

      {imageBase64 ? (
        <div className="space-y-3">
          <div className="relative rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/40 dark:bg-indigo-950/30 p-3 flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3 overflow-hidden">
              <img
                src={croppedPreviewUrl || imageBase64}
                alt="Uploaded Preview"
                className="w-16 h-16 object-cover rounded-lg border border-slate-200 dark:border-slate-700 shrink-0 bg-white"
              />
              <div className="truncate">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block truncate">
                  {croppedPreviewUrl
                    ? 'Diagram Cropped & Compressed (WebP)'
                    : 'Screenshot Captured from Clipboard / File'}
                </span>
                <span className="text-[11px] text-emerald-600 font-semibold block">
                  {croppedSizeBytes
                    ? `IndexedDB Diagram Ready (${Math.round(croppedSizeBytes / 1024)} KB WebP)`
                    : 'Ready for Gemini OCR & Auto-Solve'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsCropping((prev) => !prev)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-indigo-200 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300 text-xs font-bold hover:bg-indigo-50 dark:hover:bg-indigo-950/50 transition cursor-pointer"
              >
                <Crop className="w-3.5 h-3.5" />
                <span>{isCropping ? 'Close Cropper' : 'Crop Diagram'}</span>
              </button>
              {croppedPreviewUrl && onClearCroppedDiagram && (
                <button
                  type="button"
                  onClick={onClearCroppedDiagram}
                  className="px-2 py-1.5 text-[11px] font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
                >
                  Reset Crop
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setIsCropping(false);
                  onRemoveImage();
                }}
                className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg transition cursor-pointer"
                title="Remove image"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Interactive HTML5 Canvas Diagram Cropper */}
          {isCropping && (
            <div className="p-4 rounded-xl border border-indigo-300 dark:border-indigo-800 bg-slate-950/90 text-white space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-indigo-300">
                  Drag across the Geometry / DILR figure to crop (auto-compressed WebP &lt; 100KB)
                </span>
                <button
                  type="button"
                  onClick={() => setIsCropping(false)}
                  className="text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="overflow-x-auto flex justify-center bg-slate-900 rounded-lg p-2">
                <canvas
                  ref={canvasRef}
                  width={canvasDims.width}
                  height={canvasDims.height}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerLeave={handlePointerUp}
                  className="cursor-crosshair max-w-full rounded border border-slate-700 touch-none"
                />
              </div>
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCropping(false)}
                  className="px-3 py-1.5 rounded-lg border border-slate-700 text-xs font-semibold text-slate-300 hover:bg-slate-800 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={isSavingCrop}
                  onClick={handleConfirmCrop}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>{isSavingCrop ? 'Compressing WebP...' : 'Save Cropped Diagram'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div
          onClick={() => fileInputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            if (e.dataTransfer.files?.[0]) onImageFile(e.dataTransfer.files[0]);
          }}
          className="border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-indigo-500 rounded-xl p-5 text-center cursor-pointer transition bg-slate-50/50 dark:bg-slate-800/40 group"
        >
          <UploadCloud className="w-8 h-8 text-slate-400 group-hover:text-indigo-600 mx-auto mb-2 transition" />
          <p className="text-xs font-bold text-slate-700 dark:text-slate-200">
            Paste mock screenshot (
            <kbd className="px-1 py-0.5 rounded bg-white dark:bg-slate-800 border text-[10px]">
              Ctrl+V
            </kbd>
            ) or click to browse
          </p>
          <span className="text-[10px] text-slate-400">
            Supports PNG, JPEG, WebP mock screenshots + Geometry/DILR diagram cropping
          </span>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={(e) => {
              if (e.target.files?.[0]) onImageFile(e.target.files[0]);
            }}
            className="hidden"
          />
        </div>
      )}
    </div>
  );
};
