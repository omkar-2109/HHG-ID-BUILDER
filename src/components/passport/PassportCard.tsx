"use client";

import React from "react";
import { GeneratedPassport } from "@/types";
import { formatXHandle, formatGithub } from "@/lib/utils";

interface PassportCardProps {
  passport: GeneratedPassport;
  cardRef?: React.RefObject<HTMLDivElement | null>;
}

const CircuitDots = () => (
  <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.18 }}>
    <defs>
      <pattern id="circuit-bg" width="60" height="60" patternUnits="userSpaceOnUse">
        <circle cx="30" cy="30" r="1.5" fill="#00FFFF" />
        <line x1="30" y1="30" x2="60" y2="30" stroke="#00FFFF" strokeWidth="0.5" />
        <line x1="30" y1="30" x2="30" y2="60" stroke="#00FFFF" strokeWidth="0.5" />
        <circle cx="60" cy="30" r="1" fill="#00FFFF" />
        <circle cx="30" cy="60" r="1" fill="#00FFFF" />
        <line x1="0" y1="15" x2="15" y2="15" stroke="#00FFFF" strokeWidth="0.3" />
        <line x1="45" y1="0" x2="45" y2="15" stroke="#00FFFF" strokeWidth="0.3" />
        <circle cx="15" cy="15" r="0.8" fill="#00FFFF" />
        <circle cx="45" cy="15" r="0.8" fill="#00FFFF" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#circuit-bg)" />
  </svg>
);

const HexDecor = ({ x, y, size = 48, color = "#00FFFF" }: { x: number; y: number; size?: number; color?: string }) => {
  const h = size;
  const w = size * 0.866;
  const cx = w / 2;
  const cy = h / 2;
  const r = h / 2 - 2;
  const hexPoints = (radius: number) => {
    return Array.from({ length: 6 }, (_, i) => {
      const angle = (Math.PI / 3) * i - Math.PI / 6;
      return `${cx + radius * Math.cos(angle)},${cy + radius * Math.sin(angle)}`;
    }).join(" ");
  };
  return (
    <svg width={w} height={h} style={{ position: "absolute", left: x, top: y, opacity: 0.7 }} fill="none">
      <polygon points={hexPoints(r)} stroke={color} strokeWidth="1.5" fill="none" />
      <polygon points={hexPoints(r * 0.65)} stroke={color} strokeWidth="0.8" fill="none" opacity={0.5} />
      <circle cx={cx} cy={cy} r={r * 0.3} stroke={color} strokeWidth="1" fill="none" opacity={0.6} />
    </svg>
  );
};

const EthDiamond = () => (
  <svg width="36" height="54" style={{ opacity: 0.75, display: "block" }} fill="none">
    <polygon points="18,0 36,27 18,36 0,27" fill="#9B59B6" />
    <polygon points="18,36 36,27 18,54 0,27" fill="#6C3483" />
    <polygon points="18,0 36,27 18,30 0,27" fill="#BB8FCE" opacity={0.5} />
  </svg>
);

const PalmTreeSvg = () => (
  <svg width="38" height="58" style={{ display: "block" }} fill="none">
    <rect x="17" y="22" width="4" height="34" rx="2" fill="#00FFFF" opacity={0.8} />
    <path d="M19 22 C4 17 1 7 7 4 C13 1 17 12 19 22" fill="#00FF88" opacity={0.85} />
    <path d="M19 22 C34 17 37 7 31 4 C25 1 21 12 19 22" fill="#00DD77" opacity={0.75} />
    <path d="M19 22 C9 12 4 20 9 24 C14 28 17 22 19 22" fill="#00CC66" opacity={0.65} />
    <path d="M19 22 C29 12 34 20 29 24 C24 28 21 22 19 22" fill="#00BB55" opacity={0.65} />
  </svg>
);

const BeachHutSvg = () => (
  <svg width="72" height="58" fill="none" style={{ flexShrink: 0 }}>
    <polygon points="36,4 66,30 6,30" fill="#FF6B35" />
    <polygon points="22,11 50,11 66,30 6,30" fill="#CC4A1E" />
    <rect x="11" y="30" width="50" height="24" fill="#8B4513" rx="1" />
    <rect x="27" y="36" width="18" height="18" fill="#5D2E0A" rx="2" />
    <rect x="14" y="34" width="10" height="9" fill="#87CEEB" rx="1" opacity={0.85} />
    <rect x="48" y="34" width="10" height="9" fill="#87CEEB" rx="1" opacity={0.85} />
    <rect x="1" y="40" width="3" height="14" fill="#8B7355" />
    <path d="M2.5 40 C-2 34 -3 27 1 25 C4 23 6 31 2.5 40" fill="#00CC66" opacity={0.85} />
    <path d="M2.5 40 C7 34 8 27 5 25 C3 23 1 31 2.5 40" fill="#00AA55" opacity={0.75} />
    <rect x="68" y="40" width="3" height="14" fill="#8B7355" />
    <path d="M69.5 40 C65 34 64 27 67 25 C70 23 72 31 69.5 40" fill="#00CC66" opacity={0.85} />
    <path d="M69.5 40 C74 34 75 27 72 25 C70 23 68 31 69.5 40" fill="#00AA55" opacity={0.75} />
  </svg>
);

const WaveformLine = () => (
  <svg height="18" viewBox="0 0 300 18" style={{ width: "100%", display: "block" }} fill="none">
    <path
      d="M0,9 L15,9 L20,3 L25,15 L30,3 L35,15 L40,9 L55,9 L60,3 L65,15 L70,3 L75,15 L80,9 L95,9 L100,5 L105,13 L110,5 L115,13 L120,9 L140,9 L145,3 L150,15 L155,3 L160,15 L165,9 L180,9 L185,5 L190,13 L195,5 L200,13 L205,9 L225,9 L230,3 L235,15 L240,3 L245,15 L250,9 L265,9 L270,5 L275,13 L280,5 L285,13 L290,9 L300,9"
      stroke="#00FFFF"
      strokeWidth="1.5"
      opacity={0.6}
    />
  </svg>
);

const InfoPill = ({
  icon,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub?: string;
}) => (
  <div
    style={{
      background: "rgba(0,20,30,0.9)",
      border: "1px solid rgba(0,255,255,0.4)",
      borderRadius: 8,
      padding: "7px 10px",
      marginBottom: 7,
      boxShadow: "0 0 8px rgba(0,255,255,0.08)",
    }}
  >
    <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
      <span style={{ color: "#00FFFF", fontSize: 14, marginTop: 1, flexShrink: 0 }}>{icon}</span>
      <div style={{ minWidth: 0 }}>
        <div
          style={{
            color: "#FF0A78",
            fontSize: 8,
            fontWeight: 800,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            fontFamily: "monospace",
            marginBottom: 1,
          }}
        >
          {label}
        </div>
        <div
          style={{
            color: "#FFFFFF",
            fontSize: 12,
            fontWeight: 700,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            maxWidth: 130,
          }}
        >
          {value}
        </div>
        {sub && (
          <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 9, marginTop: 1 }}>{sub}</div>
        )}
      </div>
    </div>
  </div>
);

export default function PassportCard({ passport, cardRef }: PassportCardProps) {
  const { profile, builderClass, builderRank, passportId, techBadge } = passport;

  const nameLen = profile.fullName.length;
  const nameFontSize =
    nameLen <= 8 ? 44 : nameLen <= 12 ? 38 : nameLen <= 16 ? 32 : nameLen <= 20 ? 27 : nameLen <= 24 ? 23 : 19;

  const stackTags = profile.stack
    .split(/[,\s•·|\/]+/)
    .map((s: string) => s.trim())
    .filter((s: string) => s.length > 1)
    .slice(0, 5);

  const stackLine1 = stackTags.slice(0, 3).join(" • ");
  const stackLine2 = stackTags.slice(3).join(" • ") || undefined;

  const focusLine = profile.focus
    ? profile.focus
    : stackTags.slice(0, 3).join(" • ");

  const locationStr =
    profile.city && profile.country
      ? `${profile.city}, ${profile.country}`
      : profile.city || profile.country || "";

  return (
    <div
      id="passport-card"
      ref={cardRef}
      style={{
        width: 540,
        height: 680,
        position: "relative",
        overflow: "hidden",
        fontFamily: "'Inter', 'Segoe UI', Arial, sans-serif",
        background: "#060A13",
        borderRadius: 18,
        boxSizing: "border-box",
        flexShrink: 0,
      }}
    >
      {/* Circuit background */}
      <CircuitDots />

      {/* Glow center */}
      <div style={{
        position: "absolute", top: "38%", left: "50%",
        transform: "translate(-50%,-50%)", width: 420, height: 420,
        background: "radial-gradient(circle, rgba(0,80,80,0.28) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* Top-right glow */}
      <div style={{
        position: "absolute", top: -80, right: -80, width: 260, height: 260,
        background: "radial-gradient(circle, rgba(100,0,200,0.32) 0%, transparent 70%)",
        borderRadius: "50%", pointerEvents: "none",
      }} />

      {/* Hex decorations */}
      <HexDecor x={6} y={8} size={46} color="#00FFFF" />
      <HexDecor x={8} y={66} size={30} color="#00FFFF" />
      <HexDecor x={6} y={420} size={44} color="#00FFFF" />

      {/* Ethereum icon */}
      <div style={{
        position: "absolute", top: 14, right: 18, zIndex: 5,
        border: "1px solid rgba(150,0,255,0.55)", borderRadius: 9,
        padding: 7, background: "rgba(80,0,120,0.22)",
      }}>
        <EthDiamond />
      </div>

      {/* ═══ HEADER ═══ */}
      <div style={{ position: "relative", zIndex: 10, textAlign: "center", paddingTop: 14, paddingBottom: 6 }}>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 3, lineHeight: 1 }}>
          <span style={{
            fontSize: 40, fontWeight: 900, color: "#FFFFFF", letterSpacing: "0.03em",
            textShadow: "0 0 18px rgba(255,255,255,0.6)",
            fontFamily: "'Impact','Arial Black',Arial,sans-serif",
          }}>HH</span>
          <span style={{
            fontSize: 40, fontWeight: 900, color: "#F7C600", letterSpacing: "0.03em",
            textShadow: "0 0 18px rgba(247,198,0,0.7)",
            fontFamily: "'Impact','Arial Black',Arial,sans-serif",
          }}>GOA</span>
          <div style={{ position: "relative", marginLeft: 6 }}>
            <span style={{ fontSize: 26 }}>🌴</span>
            <span style={{
              position: "absolute", top: -10, right: -8,
              fontSize: 19, fontWeight: 900, color: "#F7C600",
              fontFamily: "'Impact','Arial Black',Arial,sans-serif",
              textShadow: "0 0 10px rgba(247,198,0,0.8)",
            }}>2026</span>
          </div>
        </div>
        <div style={{
          fontSize: 9.5, color: "rgba(255,255,255,0.72)", letterSpacing: "0.28em",
          textTransform: "uppercase", fontWeight: 600, marginTop: 3,
        }}>
          HACKER HOUSE <span style={{ color: "#00FFFF" }}>|</span> BUILD BEYOND BOUNDARIES
        </div>
      </div>

      {/* ═══ MAIN CARD ═══ */}
      <div style={{
        margin: "0 14px", background: "rgba(0,14,24,0.88)",
        border: "2px solid rgba(0,255,255,0.65)", borderRadius: 16, padding: 11,
        position: "relative", zIndex: 10,
        boxShadow: "0 0 28px rgba(0,255,255,0.18), inset 0 0 28px rgba(0,20,40,0.4)",
      }}>
        <div style={{ display: "flex", gap: 11, alignItems: "flex-start" }}>

          {/* LEFT STRIP */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, width: 50, flexShrink: 0 }}>
            <div style={{
              border: "2px solid #00FFFF", borderRadius: 7, padding: "3px 5px",
              background: "rgba(0,40,60,0.85)", textAlign: "center",
              boxShadow: "0 0 10px rgba(0,255,255,0.45)",
            }}>
              <div style={{ color: "#00FFFF", fontSize: 8, fontWeight: 800, letterSpacing: "0.1em" }}>
                {techBadge}
              </div>
            </div>
            <PalmTreeSvg />
            {/* Vertical text */}
            <div style={{
              writingMode: "vertical-rl", textOrientation: "mixed",
              transform: "rotate(180deg)", color: "#00FFFF",
              fontSize: 8, fontWeight: 700, letterSpacing: "0.12em",
              textAlign: "center", lineHeight: 1.9,
              textShadow: "0 0 6px rgba(0,255,255,0.55)",
            }}>
              BUILD • CONNECT • CREATE
            </div>
          </div>

          {/* PHOTO */}
          <div style={{ flexShrink: 0 }}>
            <div style={{
              width: 142, height: 142, border: "3px solid #00FFFF", borderRadius: 10,
              overflow: "hidden", background: "linear-gradient(135deg,#001828 0%,#002a44 100%)",
              boxShadow: "0 0 22px rgba(0,255,255,0.65), 0 0 44px rgba(0,255,255,0.18)",
            }}>
              {profile.photoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={profile.photoUrl}
                  alt={profile.fullName}
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }}
                  crossOrigin="anonymous"
                />
              ) : (
                <div style={{
                  width: "100%", height: "100%", display: "flex",
                  alignItems: "center", justifyContent: "center", fontSize: 52, opacity: 0.35,
                }}>
                  👤
                </div>
              )}
            </div>
            <div style={{
              textAlign: "center", marginTop: 5, color: "#00FFFF",
              fontSize: 9, fontFamily: "monospace", letterSpacing: "0.1em", opacity: 0.85,
            }}>
              {passportId}
            </div>
          </div>

          {/* RIGHT INFO */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <InfoPill
              icon={<span style={{ fontFamily: "monospace", fontWeight: 900 }}>&lt;/&gt;</span>}
              label="STACK"
              value={stackLine1}
              sub={stackLine2}
            />
            <InfoPill
              icon="💼"
              label="ROLE"
              value={profile.role}
              sub="Ship • Solve • Scale"
            />
            <InfoPill
              icon="⚡"
              label="FOCUS"
              value={focusLine.length > 24 ? focusLine.substring(0, 24) + "…" : focusLine}
            />
          </div>
        </div>
      </div>

      {/* ═══ NAME ═══ */}
      <div style={{
        position: "relative", zIndex: 10, textAlign: "center",
        padding: "9px 14px 4px",
      }}>
        <div style={{
          fontSize: nameFontSize, fontWeight: 900, color: "#FFFFFF",
          letterSpacing: "0.09em", textTransform: "uppercase",
          textShadow: "0 0 22px rgba(255,255,255,0.85), 0 0 44px rgba(0,255,255,0.3)",
          lineHeight: 1.1, fontFamily: "'Impact','Arial Black',Arial,sans-serif",
          wordBreak: "break-word",
        }}>
          {profile.fullName.toUpperCase()}
        </div>
        <div style={{ margin: "5px auto", maxWidth: 310 }}>
          <WaveformLine />
        </div>
      </div>

      {/* ═══ BUILDER TITLE ═══ */}
      <div style={{
        margin: "0 14px 7px", background: "rgba(0,8,18,0.92)",
        border: "1.5px solid rgba(0,255,255,0.55)", borderRadius: 12,
        padding: "7px 14px", position: "relative", zIndex: 10, textAlign: "center",
        boxShadow: "0 0 18px rgba(255,10,120,0.12)",
      }}>
        <div style={{
          fontSize: 9, color: "rgba(255,255,255,0.55)", letterSpacing: "0.32em",
          textTransform: "uppercase", marginBottom: 3,
        }}>
          ✦ GENERATED BUILDER TITLE ✦
        </div>
        <div style={{
          fontSize: 30, fontWeight: 900, letterSpacing: "0.04em", textTransform: "uppercase",
          fontFamily: "'Impact','Arial Black',Arial,sans-serif",
          background: "linear-gradient(135deg,#FF0A78 0%,#00FFFF 100%)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          backgroundClip: "text", lineHeight: 1.1,
        }}>
          {builderClass.emoji} {builderClass.name.toUpperCase()}
        </div>
        <div style={{
          fontSize: 10, color: "#F7C600", letterSpacing: "0.22em",
          textTransform: "uppercase", fontWeight: 700, marginTop: 2,
        }}>
          {builderClass.subtitle.toUpperCase()}
        </div>
      </div>

      {/* ═══ LOCATION ═══ */}
      <div style={{
        margin: "0 14px 6px", background: "rgba(0,4,12,0.92)",
        border: "1.5px solid rgba(0,255,255,0.45)", borderRadius: 10,
        padding: "7px 14px", position: "relative", zIndex: 10,
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <BeachHutSvg />
        <div style={{ textAlign: "center" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 5 }}>
            <span style={{ color: "#00FFFF", fontSize: 11 }}>📍</span>
            <span style={{ color: "#FFFFFF", fontSize: 15, fontWeight: 800, letterSpacing: "0.1em" }}>
              {locationStr || "GOA INDIA"}
            </span>
          </div>
          <div style={{ color: "#FF0A78", fontSize: 13, fontWeight: 700, letterSpacing: "0.06em" }}>
            28-31 OCT 2026
          </div>
        </div>
        <div style={{ color: "#00FFFF", fontSize: 10, fontWeight: 700, letterSpacing: "0.06em", textAlign: "right" }}>
          #FRAMEINGOA
        </div>
      </div>

      {/* ═══ SOCIALS + RANK ═══ */}
      <div style={{
        margin: "0 14px", display: "flex", justifyContent: "space-between",
        alignItems: "center", position: "relative", zIndex: 10,
      }}>
        <div style={{ display: "flex", gap: 10 }}>
          {profile.xHandle && (
            <span style={{ color: "#00FFFF", fontSize: 9.5, fontFamily: "monospace", opacity: 0.9 }}>
              𝕏 {formatXHandle(profile.xHandle)}
            </span>
          )}
          {profile.github && (
            <span style={{ color: "#00FFFF", fontSize: 9.5, fontFamily: "monospace", opacity: 0.9 }}>
              ⌂ {formatGithub(profile.github)}
            </span>
          )}
        </div>
        <div style={{
          background: "rgba(0,18,38,0.85)", border: "1px solid rgba(0,255,255,0.4)",
          borderRadius: 6, padding: "3px 8px", color: "#00FFFF",
          fontSize: 9.5, fontWeight: 700, letterSpacing: "0.1em",
        }}>
          {builderRank.emoji} {builderRank.name.toUpperCase()}
        </div>
      </div>

      {/* ═══ FOOTER ═══ */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0,
        padding: "5px 14px", textAlign: "center",
        borderTop: "1px solid rgba(0,255,255,0.22)",
        background: "rgba(0,3,8,0.88)", zIndex: 10,
      }}>
        <div style={{
          color: "rgba(255,255,255,0.38)", fontSize: 7.5,
          letterSpacing: "0.32em", textTransform: "uppercase",
        }}>
          GOOD VIBES | GREAT BUILDERS | GLOBAL IMPACT
        </div>
      </div>
    </div>
  );
}
