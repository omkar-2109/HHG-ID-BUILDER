"use client";

import { motion } from "framer-motion";

export default function SocialFooter() {
  const socials = [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/omkarsaroj/",
      icon: "💼",
      color: "#0A66C2",
      handle: "@omkarsaroj",
    },
    {
      name: "X / Twitter",
      url: "https://x.com/Omkar__2109",
      icon: "𝕏",
      color: "#00FFFF",
      handle: "@Omkar__2109",
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/Omkar_2109/",
      icon: "📸",
      color: "#E4405F",
      handle: "@Omkar_2109",
    },
  ];

  return (
    <div
      style={{
        marginTop: 60,
        padding: "32px 24px",
        background: "rgba(2, 10, 20, 0.85)",
        border: "1.5px solid rgba(0, 255, 255, 0.25)",
        borderRadius: 20,
        textAlign: "center",
        boxShadow: "0 0 30px rgba(0, 255, 255, 0.1)",
        backdropFilter: "blur(12px)",
      }}
    >
      <div style={{ marginBottom: 12 }}>
        <span
          style={{
            fontSize: 11,
            fontWeight: 800,
            letterSpacing: "0.3em",
            color: "#F7C600",
            textTransform: "uppercase",
          }}
        >
          ✦ CREATED FOR HH GOA 2026 ✦
        </span>
      </div>

      <h3
        style={{
          fontSize: 22,
          fontWeight: 900,
          color: "#FFFFFF",
          marginBottom: 8,
          fontFamily: "'Impact', 'Arial Black', sans-serif",
          letterSpacing: "0.03em",
        }}
      >
        Connect With The Builder
      </h3>

      <p
        style={{
          fontSize: 14,
          color: "rgba(255, 255, 255, 0.6)",
          marginBottom: 24,
          maxWidth: 420,
          margin: "0 auto 24px",
        }}
      >
        Designed & Built by <strong style={{ color: "#00FFFF" }}>Omkar Saroj</strong> for Hacker House Goa 2026.
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 16,
          flexWrap: "wrap",
        }}
      >
        {socials.map((s) => (
          <motion.a
            key={s.name}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.06, y: -2 }}
            whileTap={{ scale: 0.96 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 20px",
              background: "rgba(0, 20, 35, 0.9)",
              border: `1.5px solid ${s.color}66`,
              borderRadius: 12,
              color: "#FFFFFF",
              textDecoration: "none",
              fontSize: 13,
              fontWeight: 700,
              boxShadow: `0 0 16px ${s.color}33`,
              transition: "border-color 0.2s, box-shadow 0.2s",
            }}
          >
            <span style={{ fontSize: 16, color: s.color }}>{s.icon}</span>
            <span>{s.name}</span>
            <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 11 }}>
              {s.handle}
            </span>
          </motion.a>
        ))}
      </div>
    </div>
  );
}
