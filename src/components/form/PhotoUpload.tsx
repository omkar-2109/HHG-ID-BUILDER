"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fileToDataUrl } from "@/lib/utils";

interface PhotoUploadProps {
  onPhotoChange: (dataUrl: string | null) => void;
  currentPhoto: string | null;
  photoScale: number;
  photoOffsetX: number;
  photoOffsetY: number;
  onCropChange: (scale: number, offsetX: number, offsetY: number) => void;
}

const ACCEPTED_TYPES = [
  "image/jpeg", "image/jpg", "image/png", "image/webp", "image/heic", "image/heif",
];

export default function PhotoUpload({
  onPhotoChange,
  currentPhoto,
  photoScale,
  photoOffsetX,
  photoOffsetY,
  onCropChange,
}: PhotoUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showCropControls, setShowCropControls] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = useCallback(async (file: File) => {
    setError(null);
    setIsLoading(true);
    try {
      const isValidType =
        ACCEPTED_TYPES.includes(file.type) ||
        file.name.toLowerCase().endsWith(".heic") ||
        file.name.toLowerCase().endsWith(".heif");

      if (!isValidType) {
        throw new Error("Please upload a JPG, PNG, WEBP, or HEIC image.");
      }
      if (file.size > 30 * 1024 * 1024) {
        throw new Error("File too large. Please use an image under 30MB.");
      }

      const dataUrl = await fileToDataUrl(file);
      onPhotoChange(dataUrl);
      onCropChange(1, 0, 0); // Reset crop on new upload
      setShowCropControls(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to process image");
      onPhotoChange(null);
    } finally {
      setIsLoading(false);
    }
  }, [onPhotoChange, onCropChange]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  }, [processFile]);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
    e.target.value = "";
  }, [processFile]);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <label style={{
          fontSize: 10, fontWeight: 800,
          letterSpacing: "0.2em", textTransform: "uppercase",
          color: "#00FFFF",
        }}>
          Your Photo *
        </label>
        {currentPhoto && (
          <button
            type="button"
            onClick={() => setShowCropControls(!showCropControls)}
            style={{
              background: "rgba(0,255,255,0.1)",
              border: "1px solid rgba(0,255,255,0.4)",
              borderRadius: 6,
              padding: "2px 8px",
              color: "#00FFFF",
              fontSize: 10,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            ✂ {showCropControls ? "Hide Crop Controls" : "Adjust / Crop Photo"}
          </button>
        )}
      </div>

      <motion.div
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        animate={{ scale: isDragging ? 1.015 : 1 }}
        transition={{ duration: 0.2 }}
        style={{
          minHeight: 160, cursor: "pointer", borderRadius: 12,
          border: isDragging
            ? "2px solid #00FFFF"
            : currentPhoto
            ? "2px solid rgba(0,255,255,0.65)"
            : "2px dashed rgba(0,255,255,0.3)",
          background: isDragging
            ? "rgba(0,255,255,0.08)"
            : currentPhoto
            ? "rgba(0,20,30,0.5)"
            : "rgba(0,10,18,0.4)",
          boxShadow: isDragging ? "0 0 20px rgba(0,255,255,0.25)" : undefined,
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "border 0.2s, background 0.2s",
        }}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".jpg,.jpeg,.png,.webp,.heic,.heif,image/*"
          onChange={handleFileChange}
          style={{ display: "none" }}
        />

        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, padding: 20 }}
            >
              <div style={{
                width: 28, height: 28, border: "2px solid #00FFFF",
                borderTopColor: "transparent", borderRadius: "50%",
                animation: "spin 0.8s linear infinite",
              }} />
              <p style={{ color: "#00FFFF", fontSize: 13, fontWeight: 600 }}>Processing photo…</p>
              <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            </motion.div>
          ) : currentPhoto ? (
            <motion.div
              key="preview"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: 14, gap: 6 }}
            >
              <div style={{
                width: 100, height: 100, borderRadius: 10, overflow: "hidden",
                border: "2px solid rgba(0,255,255,0.7)",
                boxShadow: "0 0 18px rgba(0,255,255,0.35)",
                position: "relative",
              }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={currentPhoto}
                  alt="Uploaded"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transform: `scale(${photoScale}) translate(${photoOffsetX / 3}px, ${photoOffsetY / 3}px)`,
                    transition: "transform 0.1s",
                  }}
                />
              </div>
              <p style={{ color: "#00FFFF", fontSize: 12, fontWeight: 600 }}>✓ Photo uploaded (click to change)</p>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: 18, gap: 10 }}
            >
              <div style={{
                width: 50, height: 50, borderRadius: 12, display: "flex",
                alignItems: "center", justifyContent: "center", fontSize: 24,
                border: "2px dashed rgba(0,255,255,0.3)",
                background: "rgba(0,255,255,0.04)",
              }}>
                📷
              </div>
              <div style={{ textAlign: "center" }}>
                <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 13, fontWeight: 600 }}>
                  Drag & drop or click to upload photo
                </p>
                <p style={{ color: "rgba(255,255,255,0.38)", fontSize: 11, marginTop: 3 }}>
                  JPG · PNG · WEBP · HEIC · Any Aspect Ratio
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Interactive Crop Controls Panel */}
      {currentPhoto && showCropControls && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          style={{
            marginTop: 12,
            padding: 14,
            background: "rgba(0, 20, 35, 0.9)",
            border: "1px solid rgba(0, 255, 255, 0.3)",
            borderRadius: 10,
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ color: "#00FFFF", fontSize: 11, fontWeight: 800, textTransform: "uppercase" }}>
              ✂ Interactive Photo Cropper
            </span>
            <button
              type="button"
              onClick={() => onCropChange(1, 0, 0)}
              style={{
                background: "none", border: "none", color: "rgba(255,255,255,0.5)",
                fontSize: 10, cursor: "pointer", textDecoration: "underline",
              }}
            >
              Reset Crop
            </button>
          </div>

          {/* Zoom Slider */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "rgba(255,255,255,0.7)", marginBottom: 4 }}>
              <span>🔍 Zoom / Scale</span>
              <span>{Math.round(photoScale * 100)}%</span>
            </div>
            <input
              type="range"
              min="0.8"
              max="2.5"
              step="0.05"
              value={photoScale}
              onChange={(e) => onCropChange(parseFloat(e.target.value), photoOffsetX, photoOffsetY)}
              style={{ width: "100%", accentColor: "#00FFFF", cursor: "pointer" }}
            />
          </div>

          {/* Pan X (Horizontal Offset) Slider */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "rgba(255,255,255,0.7)", marginBottom: 4 }}>
              <span>↔ Move Left / Right</span>
              <span>{photoOffsetX}px</span>
            </div>
            <input
              type="range"
              min="-120"
              max="120"
              step="2"
              value={photoOffsetX}
              onChange={(e) => onCropChange(photoScale, parseInt(e.target.value), photoOffsetY)}
              style={{ width: "100%", accentColor: "#00FFFF", cursor: "pointer" }}
            />
          </div>

          {/* Pan Y (Vertical Offset) Slider */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "rgba(255,255,255,0.7)", marginBottom: 4 }}>
              <span>↕ Move Up / Down</span>
              <span>{photoOffsetY}px</span>
            </div>
            <input
              type="range"
              min="-120"
              max="120"
              step="2"
              value={photoOffsetY}
              onChange={(e) => onCropChange(photoScale, photoOffsetX, parseInt(e.target.value))}
              style={{ width: "100%", accentColor: "#00FFFF", cursor: "pointer" }}
            />
          </div>
        </motion.div>
      )}

      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ color: "#FF0A78", fontSize: 11, marginTop: 6, fontWeight: 500 }}
        >
          ⚠️ {error}
        </motion.p>
      )}
    </div>
  );
}
