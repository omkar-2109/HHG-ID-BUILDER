import { BuilderClass, BuilderRank } from "@/types";

export const BUILDER_CLASSES: BuilderClass[] = [
  { name: "Wave Rider", subtitle: "Building The Next Wave", emoji: "🌊" },
  { name: "Ocean Builder", subtitle: "Sailing The Digital Seas", emoji: "🌊" },
  { name: "Startup Sailor", subtitle: "Charting Uncharted Waters", emoji: "⛵" },
  { name: "Prompt Pathfinder", subtitle: "Exploring AI Frontiers", emoji: "🤖" },
  { name: "Terminal Wizard", subtitle: "Commanding The Stack", emoji: "💻" },
  { name: "Cloud Nomad", subtitle: "Scaling Beyond Limits", emoji: "☁️" },
  { name: "Ship Captain", subtitle: "Launching Into The Future", emoji: "🚢" },
  { name: "Builder In Residence", subtitle: "Crafting With Purpose", emoji: "🏗️" },
  { name: "AI Voyager", subtitle: "Navigating Neural Seas", emoji: "🧠" },
  { name: "Code Surfer", subtitle: "Riding Every Commit", emoji: "🏄" },
  { name: "Product Pirate", subtitle: "Pillaging Bland Products", emoji: "🏴‍☠️" },
  { name: "Open Source Explorer", subtitle: "Mapping The Open Web", emoji: "🗺️" },
  { name: "Stack Architect", subtitle: "Designing The Digital Sky", emoji: "🏛️" },
  { name: "Neural Navigator", subtitle: "Guiding Intelligence Forward", emoji: "🔮" },
  { name: "Goa Pathfinder", subtitle: "Discovering New Shores", emoji: "🌴" },
  { name: "Innovation Nomad", subtitle: "Wandering Into Tomorrow", emoji: "🧳" },
];

export const BUILDER_RANKS: BuilderRank[] = [
  { emoji: "🌴", name: "Explorer", tier: 1 },
  { emoji: "🏄", name: "Wave Rider", tier: 2 },
  { emoji: "⚡", name: "Pathfinder", tier: 3 },
  { emoji: "🚀", name: "Shipper", tier: 4 },
  { emoji: "🔥", name: "Builder Elite", tier: 5 },
  { emoji: "👑", name: "Goa Legend", tier: 6 },
];

export const ROLE_OPTIONS = [
  "Full Stack Developer",
  "AI Engineer",
  "Product Builder",
  "Founder",
  "Designer",
  "Security Researcher",
  "DevOps Engineer",
  "Web3 Developer",
  "Backend Developer",
  "Frontend Developer",
  "Mobile Developer",
  "Data Scientist",
  "ML Engineer",
  "Blockchain Developer",
  "Open Source Contributor",
];

export function getRandomBuilderClass(): BuilderClass {
  return BUILDER_CLASSES[Math.floor(Math.random() * BUILDER_CLASSES.length)];
}

export function getRandomBuilderRank(): BuilderRank {
  return BUILDER_RANKS[Math.floor(Math.random() * BUILDER_RANKS.length)];
}

export function generatePassportId(): string {
  const randNum = Math.floor(100000 + Math.random() * 900000);
  return `HH26-${randNum}`;
}

export function detectTechBadge(role: string, stack: string): string {
  const combined = (role + " " + stack).toLowerCase();
  if (combined.includes("web3") || combined.includes("blockchain") || combined.includes("solidity") || combined.includes("crypto")) return "WEB3";
  if (combined.includes("ai") || combined.includes("ml") || combined.includes("machine") || combined.includes("neural") || combined.includes("llm")) return "AI";
  if (combined.includes("cloud") || combined.includes("devops") || combined.includes("aws") || combined.includes("gcp") || combined.includes("azure")) return "CLOUD";
  if (combined.includes("mobile") || combined.includes("ios") || combined.includes("android") || combined.includes("react native") || combined.includes("flutter")) return "MOBILE";
  if (combined.includes("data") || combined.includes("analytics") || combined.includes("sql")) return "DATA";
  if (combined.includes("security") || combined.includes("hacking") || combined.includes("ctf")) return "SECURITY";
  if (combined.includes("design") || combined.includes("ui") || combined.includes("ux") || combined.includes("figma")) return "DESIGN";
  if (combined.includes("full stack") || combined.includes("fullstack")) return "FULLSTACK";
  if (combined.includes("backend") || combined.includes("server")) return "BACKEND";
  if (combined.includes("frontend") || combined.includes("react") || combined.includes("vue") || combined.includes("angular")) return "FRONTEND";
  return "BUILDER";
}
