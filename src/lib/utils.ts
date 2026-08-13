import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatXHandle(handle: string): string {
  if (!handle) return "";
  return handle.startsWith("@") ? handle : `@${handle}`;
}

export function formatGithub(github: string): string {
  if (!github) return "";
  if (github.startsWith("github.com/")) return github;
  if (github.startsWith("https://github.com/")) return github.replace("https://", "");
  if (github.startsWith("https://")) return github.replace("https://", "");
  return `github.com/${github}`;
}

export async function convertHeicToJpeg(file: File): Promise<Blob> {
  if (
    file.type === "image/heic" ||
    file.type === "image/heif" ||
    file.name.toLowerCase().endsWith(".heic") ||
    file.name.toLowerCase().endsWith(".heif")
  ) {
    try {
      const heic2any = (await import("heic2any")).default;
      const blob = await heic2any({
        blob: file,
        toType: "image/jpeg",
        quality: 0.9,
      }) as Blob | Blob[];
      return Array.isArray(blob) ? blob[0] : blob;
    } catch (error) {
      console.error("HEIC conversion failed:", error);
      throw new Error("Failed to convert HEIC image. Please use JPG or PNG.");
    }
  }
  return file;
}

export async function fileToDataUrl(file: File): Promise<string> {
  const blob = await convertHeicToJpeg(file);
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result;
      if (typeof result === "string") {
        resolve(result);
      } else {
        reject(new Error("Failed to read file"));
      }
    };
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(blob);
  });
}
