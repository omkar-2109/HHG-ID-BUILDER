"use client";

import { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import BuilderForm, { FormValues } from "@/components/form/BuilderForm";
import TemplatePassportCanvas from "@/components/passport/TemplatePassportCanvas";
import DownloadButtons from "@/components/passport/DownloadButtons";
import SocialFooter from "@/components/ui/SocialFooter";
import {
  getRandomBuilderClass,
  getRandomBuilderRank,
  generatePassportId,
  detectTechBadge,
} from "@/lib/builders";
import { triggerConfetti } from "@/lib/export";
import { GeneratedPassport } from "@/types";

// ─── Animated Background ──────────────────────────────────────────
const AnimatedBg = () => (
  <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
    <div style={{ position: "absolute", inset: 0, background: "#060A13" }} />
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.07 }}>
      <defs>
        <pattern id="bg-circuit" width="80" height="80" patternUnits="userSpaceOnUse">
          <circle cx="40" cy="40" r="2" fill="#00FFFF" />
          <line x1="40" y1="40" x2="80" y2="40" stroke="#00FFFF" strokeWidth="0.6" />
          <line x1="40" y1="40" x2="40" y2="80" stroke="#00FFFF" strokeWidth="0.6" />
          <circle cx="80" cy="40" r="1.2" fill="#00FFFF" />
          <circle cx="40" cy="80" r="1.2" fill="#00FFFF" />
          <line x1="0" y1="20" x2="25" y2="20" stroke="#00FFFF" strokeWidth="0.3" />
          <line x1="60" y1="0" x2="60" y2="20" stroke="#00FFFF" strokeWidth="0.3" />
          <circle cx="25" cy="20" r="1" fill="#00FFFF" />
          <circle cx="60" cy="20" r="1" fill="#00FFFF" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#bg-circuit)" />
    </svg>
    <div
      style={{
        position: "absolute",
        top: "30%",
        left: "50%",
        transform: "translate(-50%,-50%)",
        width: 750,
        height: 750,
        background: "radial-gradient(circle, rgba(0,80,90,0.35) 0%, transparent 70%)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: -100,
        right: -100,
        width: 500,
        height: 500,
        background: "radial-gradient(circle, rgba(90,0,180,0.32) 0%, transparent 70%)",
        borderRadius: "50%",
      }}
    />
    {[
      { emoji: "🌴", x: "7%", delay: 0, dur: 7 },
      { emoji: "🌊", x: "88%", delay: 1.5, dur: 9 },
      { emoji: "⚡", x: "92%", delay: 0.8, dur: 6 },
      { emoji: "🏄", x: "4%", delay: 2, dur: 8 },
      { emoji: "🚀", x: "50%", delay: 3, dur: 10 },
    ].map((item, i) => (
      <motion.div
        key={i}
        style={{
          position: "absolute",
          left: item.x,
          top: `${15 + i * 15}%`,
          fontSize: 28,
          opacity: 0.2,
          userSelect: "none",
        }}
        animate={{
          y: [0, -22, -10, -22, 0],
          rotate: [0, 5, -3, 5, 0],
          opacity: [0.2, 0.32, 0.25, 0.32, 0.2],
        }}
        transition={{
          duration: item.dur,
          delay: item.delay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {item.emoji}
      </motion.div>
    ))}
  </div>
);

// ─── Hero Section ─────────────────────────────────────────────────
const Hero = ({
  onGenerate,
  onSample,
}: {
  onGenerate: () => void;
  onSample: () => void;
}) => (
  <motion.section
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    className="text-center"
    style={{ paddingTop: 40, paddingBottom: 40, position: "relative", zIndex: 10 }}
  >
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.2 }}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        border: "1px solid rgba(0,255,255,0.45)",
        borderRadius: 40,
        padding: "6px 18px",
        marginBottom: 20,
        background: "rgba(0,255,255,0.06)",
        backdropFilter: "blur(8px)",
      }}
    >
      <span style={{ fontSize: 14 }}>🌴</span>
      <span
        style={{
          color: "#00FFFF",
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
        }}
      >
        Hacker House Goa 2026
      </span>
      <span style={{ fontSize: 14 }}>🚀</span>
    </motion.div>

    <motion.h1
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.7 }}
      style={{
        fontSize: "clamp(30px, 6vw, 64px)",
        fontWeight: 900,
        lineHeight: 1.08,
        marginBottom: 16,
      }}
    >
      <span
        style={{
          display: "block",
          color: "#FFFFFF",
          textShadow: "0 0 40px rgba(255,255,255,0.3)",
          fontFamily: "'Impact', 'Arial Black', sans-serif",
          letterSpacing: "0.02em",
        }}
      >
        Frame Yourself
      </span>
      <span
        style={{
          display: "block",
          background: "linear-gradient(135deg, #F7C600 0%, #FF0A78 50%, #00FFFF 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          fontFamily: "'Impact', 'Arial Black', sans-serif",
          letterSpacing: "0.02em",
        }}
      >
        For HH Goa 2026
      </span>
    </motion.h1>

    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      style={{
        fontSize: "clamp(14px, 2vw, 17px)",
        color: "rgba(255,255,255,0.65)",
        maxWidth: 520,
        margin: "0 auto 28px",
        lineHeight: 1.6,
      }}
    >
      Generate your official <span style={{ color: "#F7C600", fontWeight: 700 }}>HH Goa Builder Passport</span> in under 10 seconds. No signup required.
    </motion.p>

    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      style={{ display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}
    >
      <motion.button
        whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(0,255,255,0.6)" }}
        whileTap={{ scale: 0.97 }}
        onClick={onGenerate}
        style={{
          background: "linear-gradient(135deg, #00FFFF, #0088AA)",
          color: "#060A13",
          border: "none",
          borderRadius: 12,
          padding: "14px 30px",
          fontWeight: 900,
          fontSize: 14,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          cursor: "pointer",
          boxShadow: "0 0 24px rgba(0,255,255,0.4)",
        }}
      >
        🚀 Generate My Builder ID
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        onClick={onSample}
        style={{
          background: "transparent",
          color: "#FFFFFF",
          border: "2px solid rgba(255,255,255,0.25)",
          borderRadius: 12,
          padding: "14px 30px",
          fontWeight: 700,
          fontSize: 14,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          cursor: "pointer",
        }}
      >
        👁 See Sample Passport
      </motion.button>
    </motion.div>
  </motion.section>
);

// ─── Default Sample Data ──────────────────────────────────────────
const getSamplePassport = (): GeneratedPassport => ({
  profile: {
    fullName: "Omkar Saroj",
    role: "Full Stack Developer",
    stack: "React • Next.js • AI • TypeScript",
    focus: "DeFi • AI • Onchain UX",
    city: "GOA",
    country: "INDIA",
    xHandle: "@Omkar__2109",
    github: "omkar-2109",
  },
  builderClass: { name: "Wave Rider", subtitle: "Building The Next Wave", emoji: "🌊" },
  builderRank: { emoji: "🚀", name: "Shipper", tier: 4 },
  passportId: generatePassportId(),
  techBadge: "WEB3",
});

// ─── Main Page ────────────────────────────────────────────────────
export default function Home() {
  const [passport, setPassport] = useState<GeneratedPassport>(getSamplePassport);
  const [photo, setPhoto] = useState<string | null>(null);
  const [photoScale, setPhotoScale] = useState<number>(1);
  const [photoOffsetX, setPhotoOffsetX] = useState<number>(0);
  const [photoOffsetY, setPhotoOffsetY] = useState<number>(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  const scrollToForm = useCallback(() => {
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const handleShowSample = useCallback(() => {
    setPassport(getSamplePassport());
    scrollToForm();
  }, [scrollToForm]);

  const handleCropChange = useCallback((scale: number, offsetX: number, offsetY: number) => {
    setPhotoScale(scale);
    setPhotoOffsetX(offsetX);
    setPhotoOffsetY(offsetY);
  }, []);

  const handleLiveFormChange = useCallback((values: Partial<FormValues>) => {
    setPassport((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        fullName: values.fullName?.trim() ? values.fullName : prev.profile.fullName,
        role: values.role ? (values.role === "custom" && values.stack ? values.stack.split(",")[0].trim() : values.role) : prev.profile.role,
        stack: values.stack?.trim() ? values.stack : prev.profile.stack,
        focus: values.focus !== undefined ? values.focus : prev.profile.focus,
        xHandle: values.xHandle !== undefined ? values.xHandle : prev.profile.xHandle,
        github: values.github !== undefined ? values.github : prev.profile.github,
      },
    }));
  }, []);

  const handleGenerate = useCallback(async (values: FormValues, photoUrl: string | null) => {
    setIsGenerating(true);
    try {
      await new Promise((r) => setTimeout(r, 150));

      const builderClass = getRandomBuilderClass();
      const builderRank = getRandomBuilderRank();
      const passportId = generatePassportId();
      const techBadge = detectTechBadge(values.role, values.stack);

      const newPassport: GeneratedPassport = {
        profile: {
          fullName: values.fullName,
          role: values.role === "custom" ? values.stack.split(",")[0].trim() : values.role,
          stack: values.stack,
          focus: values.focus || undefined,
          city: values.city || undefined,
          country: values.country || undefined,
          xHandle: values.xHandle || undefined,
          github: values.github || undefined,
          linkedin: values.linkedin || undefined,
          photoUrl: photoUrl || undefined,
        },
        builderClass,
        builderRank,
        passportId,
        techBadge,
      };

      setPassport(newPassport);

      setTimeout(async () => {
        await triggerConfetti();
      }, 250);
    } finally {
      setIsGenerating(false);
    }
  }, []);

  const handleRegenClass = useCallback(() => {
    if (!passport) return;
    setPassport({
      ...passport,
      builderClass: getRandomBuilderClass(),
      builderRank: getRandomBuilderRank(),
      passportId: generatePassportId(),
    });
  }, [passport]);

  return (
    <div style={{ minHeight: "100vh", position: "relative" }}>
      <AnimatedBg />

      {/* Main Container */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 16px 60px",
        }}
      >
        {/* NAV */}
        <nav
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "16px 0",
            borderBottom: "1px solid rgba(0,255,255,0.12)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 22 }}>🌴</span>
            <span
              style={{
                fontWeight: 900,
                fontSize: 17,
                color: "#FFFFFF",
                letterSpacing: "0.08em",
                fontFamily: "'Impact', 'Arial Black', sans-serif",
              }}
            >
              HH<span style={{ color: "#F7C600" }}>GOA</span>
              <span style={{ color: "#00FFFF", fontSize: 12 }}> 2026</span>
            </span>
          </div>
          <div>
            <span
              style={{
                color: "rgba(255,255,255,0.55)",
                fontSize: 10,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
              }}
            >
              Goa, India • 28-31 Oct 2026
            </span>
          </div>
        </nav>

        {/* HERO */}
        <Hero onGenerate={scrollToForm} onSample={handleShowSample} />

        {/* FORM + LIVE PASSPORT GENERATOR SECTION */}
        <div ref={formRef} style={{ paddingTop: 10 }}>
          {/* Section Header */}
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <h2
              style={{
                fontSize: "clamp(22px, 4vw, 34px)",
                fontWeight: 900,
                color: "#FFFFFF",
                fontFamily: "'Impact', 'Arial Black', sans-serif",
                textShadow: "0 0 20px rgba(255,255,255,0.2)",
              }}
            >
              🛂 Real-Time Builder Passport Generator
            </h2>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, marginTop: 6 }}>
              Type your details on the left — watch your passport update live with pixel precision!
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 28,
              alignItems: "start",
            }}
          >
            {/* LEFT: Builder Form */}
            <div
              style={{
                background: "rgba(0,14,24,0.75)",
                border: "1.5px solid rgba(0,255,255,0.28)",
                borderRadius: 20,
                padding: 24,
                backdropFilter: "blur(14px)",
                boxShadow: "0 0 30px rgba(0,0,0,0.5)",
              }}
            >
              <BuilderForm
                onSubmit={handleGenerate}
                isGenerating={isGenerating}
                photo={photo}
                onPhotoChange={(newPhoto) => {
                  setPhoto(newPhoto);
                  setPassport((prev) => ({
                    ...prev,
                    profile: {
                      ...prev.profile,
                      photoUrl: newPhoto || undefined,
                    },
                  }));
                }}
                photoScale={photoScale}
                photoOffsetX={photoOffsetX}
                photoOffsetY={photoOffsetY}
                onCropChange={handleCropChange}
                onValuesChange={handleLiveFormChange}
              />
            </div>

            {/* RIGHT: Live Template Canvas Preview & Download */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 16,
                alignItems: "center",
                width: "100%",
              }}
            >
              {/* Template Canvas */}
              <TemplatePassportCanvas
                passport={passport}
                photoScale={photoScale}
                photoOffsetX={photoOffsetX}
                photoOffsetY={photoOffsetY}
              />

              {/* Action Buttons */}
              <div style={{ width: "100%", maxWidth: 540 }}>
                <DownloadButtons passport={passport} />

                {/* Regenerate Class */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleRegenClass}
                  style={{
                    width: "100%",
                    marginTop: 10,
                    padding: "11px 20px",
                    background: "rgba(247,198,0,0.08)",
                    border: "1.5px solid rgba(247,198,0,0.4)",
                    borderRadius: 12,
                    color: "#F7C600",
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                >
                  🎲 Regenerate Builder Title & Rank
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        {/* CREATOR SOCIAL LINKS FOOTER */}
        <SocialFooter />

        {/* FOOTER BAR */}
        <footer
          style={{
            borderTop: "1px solid rgba(0,255,255,0.15)",
            padding: "24px 0",
            textAlign: "center",
            marginTop: 36,
          }}
        >
          <div
            style={{
              color: "rgba(255,255,255,0.35)",
              fontSize: 11,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            <span style={{ color: "#00FFFF" }}>#FrameInGoa</span> · Hacker House Goa 2026 · Goa,
            India · 28–31 October 2026
          </div>
          <div
            style={{
              color: "rgba(255,255,255,0.2)",
              fontSize: 10,
              marginTop: 6,
              letterSpacing: "0.15em",
            }}
          >
            GOOD VIBES | GREAT BUILDERS | GLOBAL IMPACT
          </div>
        </footer>
      </div>
    </div>
  );
}
