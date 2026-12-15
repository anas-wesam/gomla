"use client";

import { useState, useEffect } from "react";
import { User, Mail, Phone, ArrowLeft } from "lucide-react";

export default function RegisterModal() {
  const [show, setShow] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [step, setStep] = useState<"form" | "success">("form");

  useEffect(() => {
    if (!localStorage.getItem("cc_registered")) {
      const t = setTimeout(() => setShow(true), 2700); // بعد الإنترو
      return () => clearTimeout(t);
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
      setStep("success");
      setTimeout(() => {
        localStorage.setItem("cc_registered", "1");
        setShow(false);
      }, 1800);
    } catch {
      setError("حدث خطأ، حاول مرة أخرى");
    } finally {
      setLoading(false);
    }
  }

  if (!show) return null;

  return (
    <>
      <style>{`
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.95) translateY(16px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes checkIn {
          0%   { transform: scale(0) rotate(-10deg); opacity: 0; }
          70%  { transform: scale(1.15) rotate(3deg); }
          100% { transform: scale(1) rotate(0); opacity: 1; }
        }
        .modal-box { animation: modalIn 0.4s cubic-bezier(.4,0,.2,1) forwards; }
        .check-anim { animation: checkIn 0.5s cubic-bezier(.4,0,.2,1) forwards; }
        .reg-input {
          width: 100%;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 14px;
          padding: 14px 44px 14px 16px;
          color: #fff;
          font-size: 14px;
          outline: none;
          transition: border-color 0.2s, background 0.2s;
        }
        .reg-input:focus {
          border-color: rgba(255,255,255,0.25);
          background: rgba(255,255,255,0.05);
        }
        .reg-input::placeholder { color: #3a3a3a; }
      `}</style>

      {/* Backdrop */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 99998,
        background: "rgba(0,0,0,0.85)",
        backdropFilter: "blur(12px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: 16,
      }}>
        <div className="modal-box" style={{
          width: "100%", maxWidth: 400,
          background: "#0d0d0d",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 24,
          overflow: "hidden",
          direction: "rtl",
        }}>

          {step === "success" ? (
            /* ─── نجاح ─── */
            <div style={{ padding: "48px 32px", textAlign: "center" }}>
              <div className="check-anim" style={{
                width: 64, height: 64,
                background: "linear-gradient(135deg, #22c55e, #16a34a)",
                borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                margin: "0 auto 20px", fontSize: 28,
              }}>✓</div>
              <div style={{ fontWeight: 900, fontSize: 20, marginBottom: 8 }}>أهلاً {name}!</div>
              <div style={{ color: "#555", fontSize: 14 }}>جاري تحميل الأسعار...</div>
            </div>

          ) : (
            /* ─── الفورم ─── */
            <>
              {/* Top gradient bar */}
              <div style={{
                height: 3,
                background: "linear-gradient(90deg, #f5c842, #fff, #f5c842)",
              }} />

              <div style={{ padding: "32px 28px" }}>
                {/* Logo & title */}
                <div style={{ textAlign: "center", marginBottom: 28 }}>
                  <div style={{
                    width: 72, height: 52,
                    background: "#0a0a0a",
                    border: "1px solid rgba(245,200,66,0.4)",
                    borderRadius: 14,
                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                    marginBottom: 14,
                  }}>
                    <svg viewBox="0 0 64 52" width="64" height="52">
                      <defs>
                        <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f5c842" />
                          <stop offset="100%" stopColor="#c8960c" />
                        </linearGradient>
                      </defs>
                      <text x="2" y="38" fontFamily="Arial Black" fontSize="30" fontWeight="900" fill="url(#g1)">C</text>
                      <text x="30" y="38" fontFamily="Arial Black" fontSize="30" fontWeight="900" fill="#fff">C</text>
                    </svg>
                  </div>
                  <div style={{ fontWeight: 900, fontSize: 20, color: "#fff", marginBottom: 4 }}>
                    Cash Cow Wholesale
                  </div>
                  <div style={{ color: "#444", fontSize: 13 }}>
                    سجّل بياناتك للوصول لأسعار الجملة
                  </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {/* Name */}
                  <div style={{ position: "relative" }}>
                    <User size={16} style={{
                      position: "absolute", right: 15, top: "50%",
                      transform: "translateY(-50%)", color: "#333", pointerEvents: "none",
                    }} />
                    <input
                      className="reg-input"
                      type="text"
                      placeholder="الاسم"
                      value={name}
                      onChange={e => setName(e.target.value)}
                    />
                  </div>

                  {/* Email */}
                  <div style={{ position: "relative" }}>
                    <Mail size={16} style={{
                      position: "absolute", right: 15, top: "50%",
                      transform: "translateY(-50%)", color: "#333", pointerEvents: "none",
                    }} />
                    <input
                      className="reg-input"
                      type="email"
                      placeholder="البريد الإلكتروني"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                    />
                  </div>

                  {/* Phone */}
                  <div style={{ position: "relative" }}>
                    <Phone size={16} style={{
                      position: "absolute", right: 15, top: "50%",
                      transform: "translateY(-50%)", color: "#333", pointerEvents: "none",
                    }} />
                    <input
                      className="reg-input"
                      type="tel"
                      placeholder="رقم الموبايل"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                    />
                  </div>

                  {error && (
                    <div style={{
                      background: "rgba(239,68,68,0.08)",
                      border: "1px solid rgba(239,68,68,0.2)",
                      borderRadius: 10, padding: "10px 14px",
                      color: "#ef4444", fontSize: 13, textAlign: "center",
                    }}>{error}</div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    style={{
                      marginTop: 4,
                      background: loading ? "#1a1a1a" : "#fff",
                      color: loading ? "#555" : "#000",
                      border: "none", borderRadius: 14,
                      padding: "15px", fontWeight: 900,
                      fontSize: 15, cursor: loading ? "not-allowed" : "pointer",
                      display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                      transition: "all 0.2s",
                    }}
                  >
                    {loading ? (
                      <span>جاري التسجيل...</span>
                    ) : (
                      <>
                        <span>دخول</span>
                        <ArrowLeft size={16} />
                      </>
                    )}
                  </button>
                </form>

                <div style={{ color: "#2a2a2a", fontSize: 11, textAlign: "center", marginTop: 16 }}>
                  بياناتك آمنة ولن تُشارك مع أي طرف ثالث
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
