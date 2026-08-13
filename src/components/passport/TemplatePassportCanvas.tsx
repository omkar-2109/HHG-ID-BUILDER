"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { GeneratedPassport } from "@/types";

interface TemplatePassportCanvasProps {
  passport: GeneratedPassport;
  photoScale?: number;
  photoOffsetX?: number;
  photoOffsetY?: number;
  onCanvasReady?: (canvas: HTMLCanvasElement) => void;
}

export default function TemplatePassportCanvas({
  passport,
  photoScale = 1,
  photoOffsetX = 0,
  photoOffsetY = 0,
  onCanvasReady,
}: TemplatePassportCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [templateImage, setTemplateImage] = useState<HTMLImageElement | null>(null);
  const [photoImage, setPhotoImage] = useState<HTMLImageElement | null>(null);

  // Load blank template image on mount
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = "/passport-template.png";
    img.onload = () => {
      setTemplateImage(img);
    };
    img.onerror = (e) => {
      console.error("Failed to load template image", e);
    };
  }, []);

  // Load user photo image whenever photoUrl changes
  useEffect(() => {
    if (!passport.profile.photoUrl) {
      setPhotoImage(null);
      return;
    }
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = passport.profile.photoUrl;
    img.onload = () => {
      setPhotoImage(img);
    };
    img.onerror = () => {
      setPhotoImage(null);
    };
  }, [passport.profile.photoUrl]);

  // Main Canvas Render function
  const renderCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Standard 1080 x 1350 portrait canvas
    const W = 1080;
    const H = 1350;

    canvas.width = W;
    canvas.height = H;

    ctx.clearRect(0, 0, W, H);

    // 1. Draw Blank Template Frame Background
    if (templateImage) {
      ctx.drawImage(templateImage, 0, 0, W, H);
    } else {
      ctx.fillStyle = "#060A13";
      ctx.fillRect(0, 0, W, H);
    }

    const { profile, builderClass, passportId } = passport;

    // 2. Draw User Photo into Photo Frame Area (Top Y=285 to Y=725, Height=440, Width=370)
    const pX = 160;
    const pY = 300;
    const pW = 380;
    const pH = 440;
    const pR = 24;

    if (photoImage) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(pX + pR, pY);
      ctx.lineTo(pX + pW - pR, pY);
      ctx.quadraticCurveTo(pX + pW, pY, pX + pW, pY + pR);
      ctx.lineTo(pX + pW, pY + pH - pR);
      ctx.quadraticCurveTo(pX + pW, pY + pH, pX + pW - pR, pY + pH);
      ctx.lineTo(pX + pR, pY + pH);
      ctx.quadraticCurveTo(pX, pY + pH, pX, pY + pH - pR);
      ctx.lineTo(pX, pY + pR);
      ctx.quadraticCurveTo(pX, pY, pX + pR, pY);
      ctx.closePath();
      ctx.clip();

      const imgRatio = photoImage.width / photoImage.height;
      const targetRatio = pW / pH;
      let baseW = pW;
      let baseH = pH;
      let baseStartX = pX;
      let baseStartY = pY;

      if (imgRatio > targetRatio) {
        baseW = pH * imgRatio;
        baseStartX = pX - (baseW - pW) / 2;
      } else {
        baseH = pW / imgRatio;
        baseStartY = pY - (baseH - pH) / 2;
      }

      // Apply User Zoom & Pan Offsets
      const renderW = baseW * photoScale;
      const renderH = baseH * photoScale;
      const renderX = baseStartX - (renderW - baseW) / 2 + photoOffsetX;
      const renderY = baseStartY - (renderH - baseH) / 2 + photoOffsetY;

      ctx.drawImage(photoImage, renderX, renderY, renderW, renderH);
      ctx.restore();

      // Glowing Cyan Border around user photo
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(pX + pR, pY);
      ctx.lineTo(pX + pW - pR, pY);
      ctx.quadraticCurveTo(pX + pW, pY, pX + pW, pY + pR);
      ctx.lineTo(pX + pW, pY + pH - pR);
      ctx.quadraticCurveTo(pX + pW, pY + pH, pX + pW - pR, pY + pH);
      ctx.lineTo(pX + pR, pY + pH);
      ctx.quadraticCurveTo(pX, pY + pH, pX, pY + pH - pR);
      ctx.lineTo(pX, pY + pR);
      ctx.quadraticCurveTo(pX, pY, pX + pR, pY);
      ctx.closePath();
      ctx.strokeStyle = "#00FFFF";
      ctx.lineWidth = 4;
      ctx.shadowColor = "#00FFFF";
      ctx.shadowBlur = 12;
      ctx.stroke();
      ctx.restore();
    } else {
      // Placeholder photo prompt if no photo uploaded
      ctx.save();
      ctx.fillStyle = "rgba(0, 30, 45, 0.95)";
      ctx.beginPath();
      ctx.moveTo(pX + pR, pY);
      ctx.lineTo(pX + pW - pR, pY);
      ctx.quadraticCurveTo(pX + pW, pY, pX + pW, pY + pR);
      ctx.lineTo(pX + pW, pY + pH - pR);
      ctx.quadraticCurveTo(pX + pW, pY + pH, pX + pW - pR, pY + pH);
      ctx.lineTo(pX + pR, pY + pH);
      ctx.quadraticCurveTo(pX, pY + pH, pX, pY + pH - pR);
      ctx.lineTo(pX, pY + pR);
      ctx.quadraticCurveTo(pX, pY, pX + pR, pY);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "rgba(0, 255, 255, 0.7)";
      ctx.textAlign = "center";
      ctx.font = "bold 22px Inter, sans-serif";
      ctx.fillText("📷 Upload Photo", pX + pW / 2, pY + pH / 2 - 20);
      ctx.restore();
    }

    // 2.5 High-Contrast Passport ID Pill Badge (100% visible on any photo/background)
    ctx.save();
    ctx.textAlign = "center";
    const pillW = 200;
    const pillH = 36;
    const pillX = pX + (pW - pillW) / 2;
    const pillY = pY + pH - 52;

    ctx.fillStyle = "rgba(4, 12, 24, 0.92)";
    ctx.strokeStyle = "#00FFFF";
    ctx.lineWidth = 2;
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(pillX, pillY, pillW, pillH, 10);
    } else {
      ctx.rect(pillX, pillY, pillW, pillH);
    }
    ctx.fill();
    ctx.shadowColor = "#00FFFF";
    ctx.shadowBlur = 12;
    ctx.stroke();

    ctx.font = "bold 19px monospace";
    ctx.fillStyle = "#00FFFF";
    ctx.shadowColor = "#00FFFF";
    ctx.shadowBlur = 8;
    ctx.fillText(passportId, pX + pW / 2, pillY + 24);
    ctx.restore();

    // 3. Right Column Details (STACK, ROLE, FOCUS) - CENTERED IN INNER CREAM BOX AT X=755
    const rightCenterX = 755;

    // Box 1: STACK (Top Y=382, Bottom Y=437, Center Y=410, Center X=755)
    const stackTags = profile.stack
      .split(/[,\s•·|\/]+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 1);
    const stackLine1 = stackTags.slice(0, 2).join(" • ") || profile.stack.substring(0, 22);
    const stackLine2 = stackTags.slice(2, 5).join(" • ");

    ctx.save();
    ctx.textAlign = "center";
    ctx.font = "bold 18px Inter, Arial, sans-serif";
    ctx.fillStyle = "#FFFFFF";

    if (stackLine2) {
      ctx.fillText(
        stackLine1.length > 20 ? stackLine1.substring(0, 20) + "…" : stackLine1,
        rightCenterX,
        402
      );
      ctx.font = "600 13px Inter, Arial, sans-serif";
      ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
      ctx.fillText(
        stackLine2.length > 25 ? stackLine2.substring(0, 25) + "…" : stackLine2,
        rightCenterX,
        424
      );
    } else {
      ctx.fillText(
        stackLine1.length > 22 ? stackLine1.substring(0, 22) + "…" : stackLine1,
        rightCenterX,
        414
      );
    }
    ctx.restore();

    // Box 2: ROLE (Top Y=519, Bottom Y=574, Center Y=547, Center X=755)
    ctx.save();
    ctx.textAlign = "center";
    ctx.font = "bold 18px Inter, Arial, sans-serif";
    ctx.fillStyle = "#FFFFFF";
    ctx.fillText(
      profile.role.length > 18 ? profile.role.substring(0, 18) + "…" : profile.role,
      rightCenterX,
      540
    );

    ctx.font = "600 13px Inter, Arial, sans-serif";
    ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
    ctx.fillText("Ship • Solve • Scale", rightCenterX, 562);
    ctx.restore();

    // Box 3: FOCUS (Top Y=641, Bottom Y=696, Center Y=669, Center X=755)
    const focusVal = profile.focus || stackTags.slice(0, 3).join(" • ") || "DeFi • AI • Onchain UX";
    ctx.save();
    ctx.textAlign = "center";
    ctx.font = "bold 17px Inter, Arial, sans-serif";
    ctx.fillStyle = "#FFFFFF";
    ctx.fillText(
      focusVal.length > 24 ? focusVal.substring(0, 24) + "…" : focusVal,
      rightCenterX,
      674
    );
    ctx.restore();

    // 4. NAME SECTION (Top Y=750, Bottom Y=848, Center Y = 799, Center X = 540)
    const nameStr = profile.fullName.trim().toUpperCase();
    const nameLen = nameStr.length;

    let nameFontSize = 54;
    if (nameLen > 10) nameFontSize = 46;
    if (nameLen > 14) nameFontSize = 38;
    if (nameLen > 18) nameFontSize = 32;
    if (nameLen > 22) nameFontSize = 26;
    if (nameLen > 26) nameFontSize = 20;

    ctx.save();
    ctx.font = `900 ${nameFontSize}px Impact, "Arial Black", Arial, sans-serif`;
    ctx.textAlign = "center";
    ctx.fillStyle = "#FFFFFF";
    ctx.shadowColor = "rgba(255, 255, 255, 0.9)";
    ctx.shadowBlur = 24;
    ctx.fillText(nameStr, 540, 808);
    ctx.restore();

    // 5. GENERATED BUILDER TITLE SECTION (Top Y=963, Bottom Y=1039, Center Y = 1001)
    ctx.save();
    ctx.textAlign = "center";

    const titleText = `${builderClass.emoji} ${builderClass.name.toUpperCase()}`;
    ctx.font = '900 38px Impact, "Arial Black", Arial, sans-serif';

    const grad = ctx.createLinearGradient(300, 0, 780, 0);
    grad.addColorStop(0, "#FF0A78");
    grad.addColorStop(1, "#00FFFF");
    ctx.fillStyle = grad;
    ctx.shadowColor = "rgba(255, 10, 120, 0.4)";
    ctx.shadowBlur = 15;
    ctx.fillText(titleText, 540, 1010);
    ctx.restore();

    // 6. THIN SOCIAL LINE BOX (Top Y=1052, Bottom Y=1078, Center Y = 1065)
    ctx.save();
    ctx.textAlign = "center";
    ctx.font = "bold 14px Inter, monospace, sans-serif";
    ctx.fillStyle = "#00FFFF";
    ctx.shadowColor = "#00FFFF";
    ctx.shadowBlur = 8;

    // Format Social Handles + Icons
    const xPart = profile.xHandle ? `𝕏 ${profile.xHandle.startsWith("@") ? profile.xHandle : "@" + profile.xHandle}` : null;
    const ghPart = profile.github ? `⌂ ${profile.github}` : null;

    let socialLineText = "";
    if (xPart && ghPart) {
      socialLineText = `${xPart}   •   ${ghPart}`;
    } else if (xPart) {
      socialLineText = xPart;
    } else if (ghPart) {
      socialLineText = ghPart;
    } else {
      socialLineText = "𝕏 @Omkar__2109   •   ⌂ omkar-2109";
    }

    ctx.fillText(socialLineText, 540, 1070);
    ctx.restore();

    // NOTE: Bottom location and user socials REMOVED from card image as requested by user.

    // Notify parent if callback provided
    if (onCanvasReady) {
      onCanvasReady(canvas);
    }
  }, [passport, photoScale, photoOffsetX, photoOffsetY, templateImage, photoImage, onCanvasReady]);

  // Re-render when dependencies update
  useEffect(() => {
    renderCanvas();
  }, [renderCanvas]);

  return (
    <div style={{ position: "relative", width: "100%", maxWidth: 540, margin: "0 auto" }}>
      <canvas
        ref={canvasRef}
        style={{
          width: "100%",
          height: "auto",
          borderRadius: 18,
          boxShadow: "0 0 50px rgba(0, 255, 255, 0.35), 0 20px 60px rgba(0, 0, 0, 0.7)",
          display: "block",
        }}
      />
    </div>
  );
}
