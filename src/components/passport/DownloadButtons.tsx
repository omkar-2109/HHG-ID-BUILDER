"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { GeneratedPassport } from "@/types";
import { downloadBlob, exportPassportPdf, shareToTwitter } from "@/lib/export";

interface DownloadButtonsProps {
  passport: GeneratedPassport;
}

export default function DownloadButtons({ passport }: DownloadButtonsProps) {
  const [downloadingPassport, setDownloadingPassport] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [pdfSuccess, setPdfSuccess] = useState(false);

  const getFormattedFileName = (ext: string) => {
    const nameFormatted = passport.profile.fullName
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    return `${nameFormatted || "hh-goa-2026-passport"}.${ext}`;
  };

  const handleDownloadPassport = async () => {
    setDownloadingPassport(true);
    try {
      const canvas = document.querySelector("canvas") as HTMLCanvasElement;
      if (!canvas) {
        throw new Error("Passport canvas element not found");
      }

      // Convert Canvas to High Quality JPG
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            alert("Failed to export image. Please right-click the card above and save as image.");
            setDownloadingPassport(false);
            return;
          }
          const fileName = getFormattedFileName("jpg");

          downloadBlob(blob, fileName);
          setDownloadSuccess(true);
          setDownloadingPassport(false);
          setTimeout(() => setDownloadSuccess(false), 2500);
        },
        "image/jpeg",
        0.95
      );
    } catch (err) {
      console.error("Download failed:", err);
      alert("Download failed. Please right-click the card above and save image.");
      setDownloadingPassport(false);
    }
  };

  const handleDownloadPdf = async () => {
    setDownloadingPdf(true);
    try {
      const canvas = document.querySelector("canvas") as HTMLCanvasElement;
      if (!canvas) {
        throw new Error("Passport canvas element not found");
      }
      const fileName = getFormattedFileName("pdf");
      await exportPassportPdf(canvas, fileName);
      setPdfSuccess(true);
      setDownloadingPdf(false);
      setTimeout(() => setPdfSuccess(false), 2500);
    } catch (err) {
      console.error("PDF Download failed:", err);
      alert("PDF Export failed. Please try again.");
      setDownloadingPdf(false);
    }
  };

  const handleShare = () => {
    shareToTwitter(passport.profile.fullName, passport.builderClass.name);
  };

  const btnBase: React.CSSProperties = {
    borderRadius: 12,
    padding: "15px 24px",
    fontWeight: 900,
    fontSize: 14,
    cursor: "pointer",
    border: "none",
    letterSpacing: "0.1em",
    textTransform: "uppercase" as const,
    width: "100%",
    display: "block",
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {/* High-res JPG & PDF Buttons Row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {/* High-res JPG Download Button */}
        <motion.button
          whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(0,255,255,0.6)" }}
          whileTap={{ scale: 0.97 }}
          onClick={handleDownloadPassport}
          disabled={downloadingPassport}
          style={{
            ...btnBase,
            background: downloadSuccess
              ? "linear-gradient(135deg,#00BB55,#00FF88)"
              : downloadingPassport
              ? "rgba(0,255,255,0.15)"
              : "linear-gradient(135deg,#00FFFF 0%,#0088AA 100%)",
            color: downloadingPassport ? "rgba(0,255,255,0.6)" : "#060A13",
            boxShadow: downloadingPassport ? "none" : "0 0 24px rgba(0,255,255,0.4)",
            transition: "all 0.3s",
            fontSize: 13,
            padding: "14px 12px",
          }}
        >
          {downloadingPassport
            ? "⏳ JPG…"
            : downloadSuccess
            ? "✅ JPG Downloaded!"
            : "🖼 Download (.JPG)"}
        </motion.button>

        {/* High-res PDF Download Button */}
        <motion.button
          whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(247,198,0,0.6)" }}
          whileTap={{ scale: 0.97 }}
          onClick={handleDownloadPdf}
          disabled={downloadingPdf}
          style={{
            ...btnBase,
            background: pdfSuccess
              ? "linear-gradient(135deg,#00BB55,#00FF88)"
              : downloadingPdf
              ? "rgba(247,198,0,0.15)"
              : "linear-gradient(135deg,#F7C600 0%,#D4A000 100%)",
            color: downloadingPdf ? "rgba(247,198,0,0.6)" : "#060A13",
            boxShadow: downloadingPdf ? "none" : "0 0 24px rgba(247,198,0,0.4)",
            transition: "all 0.3s",
            fontSize: 13,
            padding: "14px 12px",
          }}
        >
          {downloadingPdf
            ? "⏳ PDF…"
            : pdfSuccess
            ? "✅ PDF Downloaded!"
            : "📄 Download (.PDF)"}
        </motion.button>
      </div>

      {/* Share to X */}
      <motion.button
        whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(255,10,120,0.6)" }}
        whileTap={{ scale: 0.97 }}
        onClick={handleShare}
        style={{
          ...btnBase,
          background: "linear-gradient(135deg,#FF0A78 0%,#CC0055 100%)",
          color: "#FFFFFF",
          boxShadow: "0 0 24px rgba(255,10,120,0.35)",
        }}
      >
        𝕏 Share Passport to X / Twitter
      </motion.button>

      <p style={{ textAlign: "center", fontSize: 11, color: "rgba(255,255,255,0.35)", marginTop: 2 }}>
        Or long-press / right-click the card above to save directly as image
      </p>
    </div>
  );
}
