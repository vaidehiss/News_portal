"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";

const contactSchema = z.object({
  name: z.string().min(1, "Name is required").min(2, "Name must be at least 2 characters"),
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  subject: z.string().min(1, "Please select a subject"),
  message: z.string().min(20, "Message must be at least 20 characters").max(1000, "Message too long"),
});

type ContactFormData = z.infer<typeof contactSchema>;

function InputField({
  label, error, required, children,
  charCount, maxChars,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
  charCount?: number;
  maxChars?: number;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <label style={{ fontSize: "13px", fontWeight: "600", color: "#1a1a2e" }}>
          {label} {required && <span style={{ color: "#e94560" }}>*</span>}
        </label>
        {charCount !== undefined && maxChars && (
          <span style={{ fontSize: "11px", color: charCount > maxChars * 0.9 ? "#e94560" : "#9494b0" }}>
            {charCount}/{maxChars}
          </span>
        )}
      </div>
      {children}
      {error && (
        <p style={{ fontSize: "12px", color: "#e94560", display: "flex", alignItems: "center", gap: "4px" }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

const fieldStyle = (hasError: boolean, focused: boolean) => ({
  width: "100%", padding: "11px 14px",
  border: `1.5px solid ${hasError ? "#e94560" : focused ? "#1a1a2e" : "#e2e2ee"}`,
  borderRadius: "10px", fontSize: "14px",
  color: "#1a1a2e", background: "#fff",
  outline: "none", fontFamily: "inherit",
  transition: "border-color 200ms ease",
  boxSizing: "border-box" as const,
});

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
  });

  const messageValue = watch("message") || "";

  const onSubmit = async (data: ContactFormData) => {
    await new Promise((r) => setTimeout(r, 1500));
    console.log("Form submitted:", data);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ maxWidth: "560px", margin: "80px auto", padding: "0 24px", textAlign: "center" }}>
        <div style={{
          width: "72px", height: "72px", borderRadius: "50%",
          background: "rgba(16,185,129,0.1)", margin: "0 auto 24px",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "32px", color: "#1a1a2e", marginBottom: "12px" }}>
          Message Sent!
        </h2>
        <p style={{ color: "#5a5a7a", fontSize: "16px", marginBottom: "32px", lineHeight: "1.6" }}>
          Thank you for reaching out. We will get back to you within 24 hours.
        </p>
        <button
          onClick={() => { setSubmitted(false); reset(); }}
          style={{
            padding: "12px 28px", background: "#e94560", color: "#fff",
            border: "none", borderRadius: "10px", fontWeight: "600",
            fontSize: "14px", cursor: "pointer",
          }}>
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "640px", margin: "0 auto", padding: "48px 24px" }}>

      {/* Header */}
      <div style={{ marginBottom: "40px" }}>
        <p style={{ fontSize: "12px", fontWeight: "600", color: "#e94560", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "8px" }}>
          Get In Touch
        </p>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "40px", fontWeight: "700", color: "#1a1a2e", marginBottom: "12px" }}>
          Contact Us
        </h1>
        <p style={{ color: "#5a5a7a", fontSize: "16px", lineHeight: "1.6" }}>
          Have a story tip or feedback? We would love to hear from you.
        </p>
      </div>

      {/* Info cards */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "32px" }}>
        {[
          { icon: "📧", label: "Email", value: "hello@newsportal.com" },
          { icon: "⚡", label: "Response time", value: "Within 24 hours" },
        ].map((item) => (
          <div key={item.label} style={{
            padding: "16px", background: "#f6f6fb",
            borderRadius: "12px", border: "1px solid #e2e2ee",
          }}>
            <div style={{ fontSize: "20px", marginBottom: "6px" }}>{item.icon}</div>
            <p style={{ fontSize: "11px", color: "#9494b0", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "4px" }}>{item.label}</p>
            <p style={{ fontSize: "13px", color: "#1a1a2e", fontWeight: "500" }}>{item.value}</p>
          </div>
        ))}
      </div>

      {/* Form */}
      <div style={{ background: "#ffffff", border: "1px solid #e2e2ee", borderRadius: "20px", padding: "36px" }}>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }}>
            <InputField label="Full Name" error={errors.name?.message} required>
              <input
                {...register("name")}
                placeholder="Your name"
                onFocus={() => setFocused("name")}
                onBlur={() => setFocused(null)}
                style={fieldStyle(!!errors.name, focused === "name")}
              />
            </InputField>

            <InputField label="Email Address" error={errors.email?.message} required>
              <input
                {...register("email")}
                type="email"
                placeholder="you@example.com"
                onFocus={() => setFocused("email")}
                onBlur={() => setFocused(null)}
                style={fieldStyle(!!errors.email, focused === "email")}
              />
            </InputField>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <InputField label="Subject" error={errors.subject?.message} required>
              <select
                {...register("subject")}
                onFocus={() => setFocused("subject")}
                onBlur={() => setFocused(null)}
                style={{
                  ...fieldStyle(!!errors.subject, focused === "subject"),
                  cursor: "pointer",
                }}>
                <option value="">Select a subject</option>
                <option value="story-tip">Story Tip</option>
                <option value="feedback">Feedback</option>
                <option value="partnership">Partnership</option>
                <option value="correction">Correction Request</option>
                <option value="other">Other</option>
              </select>
            </InputField>
          </div>

          <div style={{ marginBottom: "28px" }}>
            <InputField
              label="Message" error={errors.message?.message} required
              charCount={messageValue.length} maxChars={1000}>
              <textarea
                {...register("message")}
                placeholder="Write your message here (minimum 20 characters)..."
                rows={5}
                onFocus={() => setFocused("message")}
                onBlur={() => setFocused(null)}
                style={{ ...fieldStyle(!!errors.message, focused === "message"), resize: "vertical" }}
              />
            </InputField>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              width: "100%", padding: "14px",
              background: isSubmitting ? "#9494b0" : "#e94560",
              color: "#fff", border: "none", borderRadius: "10px",
              fontWeight: "600", fontSize: "15px",
              cursor: isSubmitting ? "not-allowed" : "pointer",
              transition: "background 200ms ease",
              display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
            }}>
            {isSubmitting ? (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ animation: "spin 1s linear infinite" }}>
                  <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                </svg>
                Sending...
              </>
            ) : "Send Message →"}
          </button>
        </form>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
