export async function exportPassportCard(elementId: string): Promise<Blob> {
  const element = document.getElementById(elementId);
  if (!element) throw new Error("Passport card element not found");

  const html2canvas = (await import("html2canvas")).default;

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    allowTaint: true,
    backgroundColor: null,
    width: element.offsetWidth,
    height: element.offsetHeight,
    logging: false,
    imageTimeout: 10000,
  });

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error("Failed to create image blob"));
        } else {
          resolve(blob);
        }
      },
      "image/png",
      1.0
    );
  });
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function exportPassportPdf(canvas: HTMLCanvasElement, filename: string) {
  const { jsPDF } = await import("jspdf");
  const imgData = canvas.toDataURL("image/jpeg", 0.98);
  
  // Custom PDF page size matching 4:5 aspect ratio (e.g. 210mm x 262.5mm)
  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: [210, 262.5],
  });

  pdf.addImage(imgData, "JPEG", 0, 0, 210, 262.5, undefined, "FAST");
  pdf.save(filename);
}

export function shareToTwitter(name: string, builderClass: string) {
  const tweet = encodeURIComponent(
    `🌴 Just got my official Builder Passport for Hacker House Goa 2026!\n\nI'm a ${builderClass} — ready to build, ship, and connect with incredible builders in Goa 🚀\n\n#FrameInGoa #HHGoa2026`
  );
  const url = `https://twitter.com/intent/tweet?text=${tweet}`;
  window.open(url, "_blank");
}

export async function triggerConfetti() {
  try {
    const confetti = (await import("canvas-confetti")).default;
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#00FFFF", "#FF0A78", "#F7C600", "#FFFFFF", "#0F6B38"],
      gravity: 0.8,
    });
    setTimeout(() => {
      confetti({
        particleCount: 80,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: ["#00FFFF", "#FF0A78", "#F7C600"],
      });
      confetti({
        particleCount: 80,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: ["#00FFFF", "#FF0A78", "#F7C600"],
      });
    }, 300);
  } catch (err) {
    console.error("Confetti failed:", err);
  }
}
