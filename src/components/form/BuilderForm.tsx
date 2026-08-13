"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { ROLE_OPTIONS } from "@/lib/builders";
import PhotoUpload from "./PhotoUpload";

import { useEffect } from "react";

const schema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters").max(40, "Name too long"),
  role: z.string().min(2, "Please select or enter a role"),
  stack: z.string().min(2, "Please enter your tech stack"),
  focus: z.string().optional(),
  city: z.string().optional(),
  country: z.string().optional(),
  xHandle: z.string().optional(),
  github: z.string().optional(),
  linkedin: z.string().optional(),
});

export type FormValues = z.infer<typeof schema>;

interface BuilderFormProps {
  onSubmit: (values: FormValues, photo: string | null) => void;
  isGenerating: boolean;
  photo: string | null;
  onPhotoChange: (dataUrl: string | null) => void;
  photoScale: number;
  photoOffsetX: number;
  photoOffsetY: number;
  onCropChange: (scale: number, offsetX: number, offsetY: number) => void;
  onValuesChange?: (values: Partial<FormValues>) => void;
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: "rgba(0,15,25,0.8)",
  border: "1.5px solid rgba(0,255,255,0.3)",
  borderRadius: 8,
  padding: "9px 12px",
  color: "#FFFFFF",
  fontSize: 13,
  fontFamily: "inherit",
  outline: "none",
  boxSizing: "border-box",
};

function StyledInput({
  hasError,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { hasError?: boolean }) {
  const [focused, setFocused] = useState(false);
  return (
    <input
      {...props}
      style={{
        ...inputStyle,
        borderColor: hasError
          ? "rgba(255,10,120,0.7)"
          : focused
          ? "rgba(0,255,255,0.8)"
          : "rgba(0,255,255,0.3)",
        boxShadow: focused ? "0 0 12px rgba(0,255,255,0.15)" : undefined,
      }}
      onFocus={(e) => { setFocused(true); props.onFocus?.(e); }}
      onBlur={(e) => { setFocused(false); props.onBlur?.(e); }}
    />
  );
}

function StyledSelect({
  hasError,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & { hasError?: boolean }) {
  const [focused, setFocused] = useState(false);
  return (
    <select
      {...props}
      style={{
        ...inputStyle,
        appearance: "none",
        WebkitAppearance: "none",
        borderColor: hasError
          ? "rgba(255,10,120,0.7)"
          : focused
          ? "rgba(0,255,255,0.8)"
          : "rgba(0,255,255,0.3)",
        boxShadow: focused ? "0 0 12px rgba(0,255,255,0.15)" : undefined,
        cursor: "pointer",
      }}
      onFocus={(e) => { setFocused(true); props.onFocus?.(e); }}
      onBlur={(e) => { setFocused(false); props.onBlur?.(e); }}
    />
  );
}

const InputField = ({
  label,
  error,
  required,
  hint,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) => (
  <div>
    <label
      style={{
        display: "block", fontSize: 10, fontWeight: 800,
        letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 6,
        color: error ? "#FF0A78" : "#00FFFF",
      }}
    >
      {label} {required && <span style={{ color: "#FF0A78" }}>*</span>}
    </label>
    {children}
    {hint && !error && (
      <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 10, marginTop: 4 }}>{hint}</p>
    )}
    {error && (
      <p style={{ color: "#FF0A78", fontSize: 10, marginTop: 4 }}>⚠ {error}</p>
    )}
  </div>
);

export default function BuilderForm({
  onSubmit,
  isGenerating,
  photo,
  onPhotoChange,
  photoScale,
  photoOffsetX,
  photoOffsetY,
  onCropChange,
  onValuesChange,
}: BuilderFormProps) {
  const [showOptional, setShowOptional] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: "",
      role: "",
      stack: "",
      focus: "",
      city: "",
      country: "",
      xHandle: "",
      github: "",
      linkedin: "",
    },
  });

  useEffect(() => {
    const subscription = watch((values) => {
      if (onValuesChange) {
        onValuesChange(values);
      }
    });
    return () => subscription.unsubscribe();
  }, [watch, onValuesChange]);

  const handleFormSubmit = (values: FormValues) => {
    onSubmit(values, photo);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {/* Photo with Crop Controls */}
      <PhotoUpload
        onPhotoChange={onPhotoChange}
        currentPhoto={photo}
        photoScale={photoScale}
        photoOffsetX={photoOffsetX}
        photoOffsetY={photoOffsetY}
        onCropChange={onCropChange}
      />

      <div style={{ height: 1, background: "rgba(0,255,255,0.12)" }} />

      {/* Full Name */}
      <InputField label="Full Name" error={errors.fullName?.message} required>
        <StyledInput
          {...register("fullName")}
          placeholder="e.g. Omkar Saroj"
          autoComplete="name"
          hasError={!!errors.fullName}
        />
      </InputField>

      {/* Role */}
      <InputField label="Role / Stack" error={errors.role?.message} required>
        <StyledSelect {...register("role")} hasError={!!errors.role}>
          <option value="" disabled>Select your role…</option>
          {ROLE_OPTIONS.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </StyledSelect>
      </InputField>

      {/* Tech Stack */}
      <InputField
        label="Tech Stack"
        error={errors.stack?.message}
        required
        hint="Separate with commas · e.g. React, Next.js, AI, TypeScript"
      >
        <StyledInput
          {...register("stack")}
          placeholder="React • Next.js • AI • TypeScript"
          hasError={!!errors.stack}
        />
      </InputField>

      {/* Focus Area */}
      <InputField
        label="Focus Area"
        error={errors.focus?.message}
        hint="What you build · e.g. DeFi • AI • Onchain UX"
      >
        <StyledInput
          {...register("focus")}
          placeholder="DeFi • AI • Onchain UX"
        />
      </InputField>

      <div style={{ height: 1, background: "rgba(0,255,255,0.08)" }} />

      {/* Optional toggle */}
      <button
        type="button"
        onClick={() => setShowOptional((v) => !v)}
        style={{
          background: "none", border: "none", cursor: "pointer", padding: 0,
          display: "flex", alignItems: "center", gap: 8,
          color: "rgba(0,255,255,0.6)", fontSize: 11,
          fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase",
        }}
      >
        <span style={{
          display: "inline-block", fontSize: 9,
          transform: showOptional ? "rotate(90deg)" : "rotate(0deg)",
          transition: "transform 0.2s",
        }}>▶</span>
        {showOptional ? "Hide" : "Add"} Socials (Optional)
      </button>

      <AnimatePresence>
        {showOptional && (
          <motion.div
            key="optional"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            style={{ overflow: "hidden", display: "flex", flexDirection: "column", gap: 16 }}
          >
            <InputField label="X / Twitter Handle" error={errors.xHandle?.message}>
              <StyledInput {...register("xHandle")} placeholder="@yourhandle" />
            </InputField>
            <InputField label="GitHub Username" error={errors.github?.message}>
              <StyledInput {...register("github")} placeholder="your-username" />
            </InputField>
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ height: 1, background: "rgba(0,255,255,0.08)" }} />

      {/* Submit */}
      <motion.button
        type="submit"
        disabled={isGenerating}
        whileHover={{ scale: isGenerating ? 1 : 1.02 }}
        whileTap={{ scale: isGenerating ? 1 : 0.97 }}
        style={{
          width: "100%", padding: "15px 24px", borderRadius: 12,
          fontWeight: 900, fontSize: 14, letterSpacing: "0.12em",
          textTransform: "uppercase", border: "none", cursor: isGenerating ? "not-allowed" : "pointer",
          background: isGenerating
            ? "rgba(0,255,255,0.12)"
            : "linear-gradient(135deg,#00FFFF 0%,#0088AA 100%)",
          color: isGenerating ? "rgba(0,255,255,0.6)" : "#060A13",
          boxShadow: isGenerating ? "none" : "0 0 28px rgba(0,255,255,0.4)",
          transition: "all 0.3s",
        }}
      >
        {isGenerating ? (
          <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
            <span style={{
              width: 16, height: 16, border: "2px solid #00FFFF",
              borderTopColor: "transparent", borderRadius: "50%",
              display: "inline-block", animation: "spin 0.8s linear infinite",
            }} />
            Generating Passport…
          </span>
        ) : (
          "🚀 Generate My Builder Passport"
        )}
      </motion.button>
    </form>
  );
}
