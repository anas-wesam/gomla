"use client";

import { useState, useEffect } from "react";

export default function RegisterModal() {
  const [show, setShow] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!localStorage.getItem("cc_registered")) {
      setShow(true);
    }
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError("برجاء تعبئة جميع البيانات");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await fetch("/api/visitors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone }),
      });
      localStorage.setItem("cc_registered", "1");
      setShow(false);
    } catch {
      setError("حدث خطأ، حاول مرة أخرى");
    } finally {
      setLoading(false);
    }
  }

  if (!show) return null;

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 9999,
      background: "rgba(0,0,0,0.85)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "1rem",
    }}>
      <div style={{
        background: "#111", border: "1px solid #222",
        borderRadius: 20, padding: "2rem",
        width: "100%", maxWidth: 420,
        direction: "rtl",
      }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
          <div style={{
            width: 56, height: 56, background: "#f59e0b",
            borderRadius: 14, display: "inline-flex",
            alignItems: "center", justifyContent: "center",
            fontWeight: 900, fontSize: 20, color: "#000",
            marginBottom: "0.75rem",
          }}>CC</div>
          <div style={{ fontWeight: 900, fontSize: 20, color: "#fff" }}>Cash Cow</div>
          <div style={{ color: "#666", fontSize: 13, marginTop: 4 }}>
            سجّل بياناتك للوصول للأسعار
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
          <input
            type="text"
            placeholder="الاسم"
            value={name}
            onChange={e => setName(e.target.value)}
            style={{
              background: "#1a1a1a", border: "1px solid #2a2a2a",
              borderRadius: 12, padding: "0.85rem 1rem",
              color: "#fff", fontSize: 14, outline: "none", width: "100%",
            }}
          />
          <input
            type="email"
            placeholder="البريد الإلكتروني"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={{
              background: "#1a1a1a", border: "1px solid #2a2a2a",
              borderRadius: 12, padding: "0.85rem 1rem",
              color: "#fff", fontSize: 14, outline: "none", width: "100%",
            }}
          />
          <input
            type="tel"
            placeholder="رقم الموبايل"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            style={{
              background: "#1a1a1a", border: "1px solid #2a2a2a",
              borderRadius: 12, padding: "0.85rem 1rem",
              color: "#fff", fontSize: 14, outline: "none", width: "100%",
            }}
          />

          {error && (
            <div style={{ color: "#ef4444", fontSize: 13, textAlign: "center" }}>{error}</div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              background: "#f59e0b", color: "#000",
              border: "none", borderRadius: 12,
              padding: "0.9rem", fontWeight: 900,
              fontSize: 15, cursor: loading ? "not-allowed" : "pointer",
              opacity: loading ? 0.7 : 1, marginTop: "0.25rem",
            }}
          >
            {loading ? "جاري التسجيل..." : "دخول"}
          </button>
        </form>
      </div>
    </div>
  );
}
