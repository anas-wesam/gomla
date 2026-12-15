"use client";

import { useState, useMemo, useEffect } from "react";
import { categories } from "@/lib/products";
import { useProducts } from "@/lib/useProducts";
import RegisterModal from "@/components/RegisterModal";
import Image from "next/image";
import { MessageCircle, Phone, Search, Package, CheckCircle, XCircle, Star, Shield, Truck, ChevronDown } from "lucide-react";

/* ─── CC Logo animated ─── */
function CCLogo({ size = 48 }: { size?: number }) {
  return (
    <div style={{ width: size, height: size, position: "relative" }}>
      <svg viewBox="0 0 100 100" width={size} height={size}>
        <defs>
          <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f5c842" />
            <stop offset="50%" stopColor="#fff8dc" />
            <stop offset="100%" stopColor="#c8960c" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <rect width="100" height="100" rx="20" fill="#0a0a0a" stroke="url(#goldGrad)" strokeWidth="2" />
        <text x="10" y="72" fontFamily="Arial Black, sans-serif" fontSize="58" fontWeight="900"
          fill="url(#goldGrad)" filter="url(#glow)" style={{ userSelect: "none" }}>C</text>
        <text x="46" y="72" fontFamily="Arial Black, sans-serif" fontSize="58" fontWeight="900"
          fill="#fff" style={{ userSelect: "none" }}>C</text>
      </svg>
    </div>
  );
}

/* ─── Intro animation ─── */
function IntroScreen() {
  const [phase, setPhase] = useState<"in" | "hold" | "out" | "done">("in");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("hold"), 900);
    const t2 = setTimeout(() => setPhase("out"), 2000);
    const t3 = setTimeout(() => setPhase("done"), 2600);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  if (phase === "done") return null;

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 99999,
      background: "#000",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      opacity: phase === "out" ? 0 : 1,
      transition: "opacity 0.6s ease",
    }}>
      <style>{`
        @keyframes cLeft {
          0% { transform: translateX(-120px) rotateY(-45deg); opacity: 0; }
          70% { transform: translateX(5px) rotateY(5deg); }
          100% { transform: translateX(0) rotateY(0); opacity: 1; }
        }
        @keyframes cRight {
          0% { transform: translateX(120px) rotateY(45deg); opacity: 0; }
          70% { transform: translateX(-5px) rotateY(-5deg); }
          100% { transform: translateX(0) rotateY(0); opacity: 1; }
        }
        @keyframes flash {
          0% { opacity: 0; } 50% { opacity: 0.4; } 100% { opacity: 0; }
        }
        @keyframes brandUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .c-left { animation: cLeft 0.75s cubic-bezier(.4,0,.2,1) forwards; perspective: 600px; }
        .c-right { animation: cRight 0.75s cubic-bezier(.4,0,.2,1) forwards; perspective: 600px; }
        .impact-flash { animation: flash 0.3s ease forwards; animation-delay: 0.72s; }
        .brand-name { animation: brandUp 0.5s ease forwards; animation-delay: 1s; opacity: 0; }
        .shimmer-text {
          background: linear-gradient(90deg, #c8960c 0%, #fff8dc 40%, #f5c842 50%, #fff8dc 60%, #c8960c 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer 2s linear infinite;
          animation-delay: 1.2s;
        }
      `}</style>

      <div className="impact-flash" style={{
        position: "absolute", inset: 0, background: "#fff", pointerEvents: "none",
      }} />

      <div style={{ display: "flex", alignItems: "center", perspective: "600px" }}>
        <span className="c-left" style={{
          fontSize: "clamp(100px, 20vw, 160px)", fontWeight: 900,
          fontFamily: "Arial Black, sans-serif", lineHeight: 1,
          background: "linear-gradient(135deg, #f5c842, #fff8dc, #c8960c)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          display: "block", filter: "drop-shadow(0 0 20px rgba(245,200,66,0.5))",
        }}>C</span>
        <span className="c-right" style={{
          fontSize: "clamp(100px, 20vw, 160px)", fontWeight: 900,
          fontFamily: "Arial Black, sans-serif", lineHeight: 1,
          color: "#fff", display: "block",
          marginLeft: "-0.1em",
          filter: "drop-shadow(0 0 20px rgba(255,255,255,0.3))",
        }}>C</span>
      </div>

      <div className="brand-name" style={{ textAlign: "center", marginTop: 16 }}>
        <div className="shimmer-text" style={{
          fontSize: "clamp(14px, 3vw, 22px)", fontWeight: 800,
          letterSpacing: "0.3em", textTransform: "uppercase",
        }}>Cash Cow</div>
        <div style={{ color: "#555", fontSize: 13, letterSpacing: "0.15em", marginTop: 6 }}>
          W H O L E S A L E
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const { products } = useProducts();
  const [selectedCategory, setSelectedCategory] = useState("الكل");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);

  const filtered = useMemo(() => products.filter((p) => {
    const matchCat = selectedCategory === "الكل" || p.category === selectedCategory;
    const matchSearch = p.name.includes(searchQuery) || p.description?.includes(searchQuery);
    return matchCat && matchSearch;
  }), [selectedCategory, searchQuery, products]);

  const product = selectedProduct !== null ? products.find((p) => p.id === selectedProduct) : null;

  return (
    <div style={{ background: "#080808", color: "#fff", minHeight: "100vh", direction: "rtl" }}>
      <RegisterModal />
      <IntroScreen />

      <style>{`
        * { box-sizing: border-box; }
        .card-3d {
          transform-style: preserve-3d;
          transition: transform 0.4s ease, box-shadow 0.4s ease;
        }
        .card-3d:hover {
          transform: perspective(800px) rotateX(-4deg) translateY(-8px);
          box-shadow: 0 30px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.08);
        }
        .btn-primary {
          background: #fff; color: #000;
          transition: all 0.2s;
        }
        .btn-primary:hover { background: #e8e8e8; transform: translateY(-1px); }
        .cat-pill { transition: all 0.2s; cursor: pointer; }
        .cat-pill:hover { border-color: #fff !important; color: #fff !important; }
        .gold-border {
          position: relative;
        }
        .gold-border::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: inherit;
          padding: 1px;
          background: linear-gradient(135deg, #f5c842, #c8960c, #f5c842);
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          pointer-events: none;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .float { animation: float 4s ease-in-out infinite; }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-inner { animation: marquee 20s linear infinite; display: flex; gap: 3rem; white-space: nowrap; }
      `}</style>

      {/* ═══ HEADER ═══ */}
      <header style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "rgba(8,8,8,0.9)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}>
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <CCLogo size={40} />
            <div>
              <div style={{ fontWeight: 900, fontSize: 16, lineHeight: 1 }}>Cash Cow</div>
              <div style={{ color: "#555", fontSize: 11, letterSpacing: "0.1em" }}>WHOLESALE</div>
            </div>
          </div>
          <div className="flex gap-2">
            <a href="https://wa.me/201000000000" target="_blank" rel="noopener noreferrer"
              className="btn-primary flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold">
              <MessageCircle size={15} />
              <span className="hidden sm:inline">واتساب</span>
            </a>
            <a href="tel:+201000000000"
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium"
              style={{ border: "1px solid #222", color: "#888" }}>
              <Phone size={15} />
              <span className="hidden sm:inline">اتصل بنا</span>
            </a>
          </div>
        </div>
      </header>

      {/* ═══ HERO ═══ */}
      <section style={{
        background: "radial-gradient(ellipse at 50% 0%, rgba(245,200,66,0.08) 0%, transparent 70%)",
        padding: "80px 16px 60px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Background grid */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }} />

        <div className="float" style={{ display: "inline-block", marginBottom: 24 }}>
          <CCLogo size={90} />
        </div>

        <h1 style={{
          fontSize: "clamp(28px, 6vw, 56px)", fontWeight: 900,
          lineHeight: 1.1, marginBottom: 12,
          background: "linear-gradient(135deg, #fff 60%, #aaa)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>
          جملة الجملة بأفضل الأسعار
        </h1>
        <p style={{ color: "#666", fontSize: "clamp(14px, 2vw, 18px)", maxWidth: 500, margin: "0 auto 32px" }}>
          منتجات منزلية بالجملة لتجار التجزئة والموزعين — أسعار مباشرة من المصنع
        </p>

        <div className="flex justify-center gap-3 flex-wrap">
          <a href="#products"
            className="btn-primary flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm">
            تصفح المنتجات
            <ChevronDown size={16} />
          </a>
          <a href="https://wa.me/201000000000" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm"
            style={{ border: "1px solid #333", color: "#aaa" }}>
            <MessageCircle size={16} />
            استفسر الآن
          </a>
        </div>

        {/* Stats */}
        <div className="flex justify-center gap-8 mt-12 flex-wrap">
          {[
            { n: "500+", label: "منتج متاح" },
            { n: "200+", label: "تاجر موثوق" },
            { n: "5 سنين", label: "خبرة في السوق" },
          ].map(({ n, label }) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{
                fontSize: "clamp(22px, 4vw, 32px)", fontWeight: 900,
                background: "linear-gradient(135deg, #f5c842, #fff)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              }}>{n}</div>
              <div style={{ color: "#555", fontSize: 13 }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ TRUST BAR ═══ */}
      <div style={{
        borderTop: "1px solid #111", borderBottom: "1px solid #111",
        padding: "12px 0", overflow: "hidden",
      }}>
        <div className="marquee-inner">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-8" style={{ color: "#444", fontSize: 13 }}>
              <span className="flex items-center gap-2"><Shield size={14} style={{ color: "#f5c842" }} /> جودة مضمونة</span>
              <span>✦</span>
              <span className="flex items-center gap-2"><Truck size={14} style={{ color: "#f5c842" }} /> شحن سريع لكل مصر</span>
              <span>✦</span>
              <span className="flex items-center gap-2"><Star size={14} style={{ color: "#f5c842" }} /> أسعار الجملة الحقيقية</span>
              <span>✦</span>
              <span className="flex items-center gap-2"><CheckCircle size={14} style={{ color: "#f5c842" }} /> دفع عند الاستلام</span>
              <span>✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* ═══ PRODUCTS ═══ */}
      <section id="products" className="max-w-6xl mx-auto px-4 py-12">

        {/* Search */}
        <div style={{ position: "relative", marginBottom: 20 }}>
          <Search style={{
            position: "absolute", right: 16, top: "50%", transform: "translateY(-50%)",
            color: "#444",
          }} size={18} />
          <input
            type="text"
            placeholder="ابحث عن منتج..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            style={{
              width: "100%", paddingRight: 48, paddingLeft: 16,
              paddingTop: 14, paddingBottom: 14,
              background: "#0f0f0f", border: "1px solid #1a1a1a",
              borderRadius: 14, color: "#fff", fontSize: 14, outline: "none",
            }}
          />
        </div>

        {/* Category pills */}
        <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 8, marginBottom: 28 }}>
          {categories.map(cat => (
            <button
              key={cat}
              className="cat-pill"
              onClick={() => setSelectedCategory(cat)}
              style={{
                whiteSpace: "nowrap", padding: "8px 18px",
                borderRadius: 999, fontSize: 13, fontWeight: 600, border: "1px solid",
                ...(selectedCategory === cat
                  ? { background: "#fff", color: "#000", borderColor: "#fff" }
                  : { background: "transparent", color: "#555", borderColor: "#222" }
                ),
              }}
            >{cat}</button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0", color: "#333" }}>
            <Package size={48} style={{ margin: "0 auto 16px", opacity: 0.2 }} />
            <p>مفيش منتجات بهذا البحث</p>
          </div>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: 16,
          }}>
            {filtered.map(p => (
              <div
                key={p.id}
                className="card-3d gold-border"
                onClick={() => setSelectedProduct(p.id)}
                style={{
                  borderRadius: 20, overflow: "hidden", cursor: "pointer",
                  background: "#0d0d0d",
                }}
              >
                {/* Image */}
                <div style={{
                  background: "#111", minHeight: 180,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  position: "relative", overflow: "hidden",
                }}>
                  {p.image?.startsWith("http") ? (
                    <img src={p.image} alt={p.name} style={{ width: "100%", maxHeight: 220, objectFit: "contain" }} />
                  ) : (
                    <span style={{ fontSize: 60, padding: 32 }}>{p.image}</span>
                  )}
                  {p.discount && (
                    <span style={{
                      position: "absolute", top: 12, right: 12,
                      background: "linear-gradient(135deg, #f5c842, #c8960c)",
                      color: "#000", fontSize: 11, fontWeight: 900,
                      padding: "4px 10px", borderRadius: 999,
                    }}>-{p.discount}%</span>
                  )}
                  {!p.inStock && (
                    <div style={{
                      position: "absolute", inset: 0, background: "rgba(0,0,0,0.75)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <span style={{ background: "#dc2626", color: "#fff", fontSize: 12, fontWeight: 700, padding: "4px 14px", borderRadius: 999 }}>نفذ</span>
                    </div>
                  )}
                </div>

                <div style={{ padding: 16 }}>
                  <span style={{
                    fontSize: 11, padding: "3px 10px", borderRadius: 999,
                    background: "#1a1a1a", color: "#666",
                  }}>{p.category}</span>

                  <h3 style={{ fontWeight: 800, fontSize: 14, margin: "10px 0 4px", color: "#fff", lineHeight: 1.4 }}>{p.name}</h3>
                  <p style={{ color: "#444", fontSize: 12, lineHeight: 1.6, marginBottom: 12,
                    display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                    {p.description}
                  </p>

                  <div style={{
                    display: "flex", alignItems: "flex-end", justifyContent: "space-between",
                    paddingTop: 12, borderTop: "1px solid #1a1a1a",
                  }}>
                    <div>
                      <div style={{ fontSize: 20, fontWeight: 900, color: p.discount ? "#f5c842" : "#fff" }}>
                        {p.discount ? Math.round(p.price * (1 - p.discount / 100)) : p.price} جم
                      </div>
                      {p.discount && <div style={{ fontSize: 11, color: "#333", textDecoration: "line-through" }}>{p.price} جم</div>}
                      <div style={{ fontSize: 11, color: "#444" }}>/ {p.unit}</div>
                    </div>
                    <div style={{ textAlign: "left", fontSize: 11, color: "#444" }}>
                      <div>حد أدنى</div>
                      <div style={{ fontWeight: 700, color: "#aaa" }}>{p.minOrder} {p.unit}</div>
                      {p.piecesPerCarton && <div style={{ color: "#aaa" }}>{p.piecesPerCarton} ق/كرتونة</div>}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ═══ WHY US ═══ */}
      <section style={{
        background: "radial-gradient(ellipse at 50% 100%, rgba(245,200,66,0.05) 0%, transparent 70%)",
        padding: "60px 16px", textAlign: "center",
      }}>
        <div className="max-w-4xl mx-auto">
          <h2 style={{ fontSize: "clamp(22px, 4vw, 36px)", fontWeight: 900, marginBottom: 40,
            background: "linear-gradient(135deg, #fff, #666)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            ليه Cash Cow؟
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
            {[
              { icon: "🏭", title: "مباشر من المصنع", desc: "بدون وسطاء، أقل أسعار في السوق" },
              { icon: "📦", title: "كميات مرنة", desc: "حد أدنى مناسب لكل التجار" },
              { icon: "🚀", title: "شحن سريع", desc: "توصيل لجميع محافظات مصر" },
              { icon: "💰", title: "دفع عند الاستلام", desc: "ادفع لما المنتج يوصلك" },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="card-3d" style={{
                background: "#0d0d0d", border: "1px solid #1a1a1a",
                borderRadius: 16, padding: 24,
              }}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>{icon}</div>
                <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 6 }}>{title}</div>
                <div style={{ color: "#555", fontSize: 13 }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PRODUCT MODAL ═══ */}
      {product && (
        <div
          style={{
            position: "fixed", inset: 0, zIndex: 50,
            background: "rgba(0,0,0,0.9)",
            display: "flex", alignItems: "flex-end",
            justifyContent: "center", padding: "0",
          }}
          onClick={() => setSelectedProduct(null)}
        >
          <div
            style={{
              width: "100%", maxWidth: 480,
              background: "#0d0d0d", borderRadius: "24px 24px 0 0",
              border: "1px solid #1a1a1a", overflow: "hidden",
            }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ background: "#111", minHeight: 220, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
              {product.image?.startsWith("http")
                ? <img src={product.image} alt={product.name} style={{ width: "100%", maxHeight: 260, objectFit: "contain" }} />
                : <span style={{ fontSize: 80 }}>{product.image}</span>}
              {product.discount && (
                <span style={{
                  position: "absolute", top: 16, right: 16,
                  background: "linear-gradient(135deg, #f5c842, #c8960c)",
                  color: "#000", fontSize: 13, fontWeight: 900,
                  padding: "5px 14px", borderRadius: 999,
                }}>-{product.discount}%</span>
              )}
            </div>

            <div style={{ padding: 24 }}>
              <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 999, background: "#1a1a1a", color: "#666" }}>
                {product.category}
              </span>
              <h2 style={{ fontSize: 22, fontWeight: 900, margin: "12px 0 6px" }}>{product.name}</h2>
              <p style={{ color: "#555", fontSize: 14, lineHeight: 1.7, marginBottom: 20 }}>{product.description}</p>

              <div style={{
                display: "grid", gridTemplateColumns: product.piecesPerCarton ? "1fr 1fr 1fr" : "1fr 1fr",
                gap: 1, background: "#1a1a1a", borderRadius: 14, overflow: "hidden", marginBottom: 20,
              }}>
                <div style={{ background: "#0d0d0d", padding: 16, textAlign: "center" }}>
                  <div style={{ fontSize: 22, fontWeight: 900, color: product.discount ? "#f5c842" : "#fff" }}>
                    {product.discount ? Math.round(product.price * (1 - product.discount / 100)) : product.price} جم
                  </div>
                  <div style={{ color: "#444", fontSize: 11, marginTop: 4 }}>سعر الجملة / {product.unit}</div>
                </div>
                <div style={{ background: "#0d0d0d", padding: 16, textAlign: "center" }}>
                  <div style={{ fontSize: 22, fontWeight: 900 }}>{product.minOrder}</div>
                  <div style={{ color: "#444", fontSize: 11, marginTop: 4 }}>الحد الأدنى ({product.unit})</div>
                </div>
                {product.piecesPerCarton && (
                  <div style={{ background: "#0d0d0d", padding: 16, textAlign: "center" }}>
                    <div style={{ fontSize: 22, fontWeight: 900 }}>{product.piecesPerCarton}</div>
                    <div style={{ color: "#444", fontSize: 11, marginTop: 4 }}>قطعة / كرتونة</div>
                  </div>
                )}
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20, fontSize: 14 }}>
                {product.inStock
                  ? <><CheckCircle size={16} style={{ color: "#22c55e" }} /><span style={{ color: "#22c55e" }}>متاح في المخزن</span></>
                  : <><XCircle size={16} style={{ color: "#ef4444" }} /><span style={{ color: "#ef4444" }}>نفذ من المخزن</span></>}
              </div>

              <div style={{ display: "flex", gap: 12 }}>
                <a
                  href={`https://wa.me/201000000000?text=مرحبا، أريد الاستفسار عن: ${product.name}`}
                  target="_blank" rel="noopener noreferrer"
                  className="btn-primary flex items-center justify-center gap-2 py-4 rounded-xl font-bold"
                  style={{ flex: 1 }}
                >
                  <MessageCircle size={18} />
                  اطلب الآن
                </a>
                <button
                  onClick={() => setSelectedProduct(null)}
                  style={{
                    padding: "0 20px", borderRadius: 14, border: "1px solid #222",
                    color: "#555", background: "transparent", cursor: "pointer", fontSize: 14,
                  }}
                >إغلاق</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ═══ FOOTER ═══ */}
      <footer style={{ borderTop: "1px solid #111", padding: "40px 16px", textAlign: "center" }}>
        <div className="max-w-6xl mx-auto">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 12 }}>
            <CCLogo size={36} />
            <span style={{ fontWeight: 900, fontSize: 18 }}>Cash Cow Wholesale</span>
          </div>
          <p style={{ color: "#444", fontSize: 13, marginBottom: 16 }}>تجارة جملة أدوات منزلية بأفضل الأسعار</p>
          <div style={{ display: "flex", justifyContent: "center", gap: 24, flexWrap: "wrap", fontSize: 13, color: "#333", marginBottom: 24 }}>
            <span>📞 010-0000-0000</span>
            <span>📍 القاهرة، مصر</span>
            <span>🕐 يومياً 9ص - 6م</span>
          </div>
          <div style={{ fontSize: 12, color: "#222" }}>جميع الحقوق محفوظة © 2026 Cash Cow</div>
        </div>
      </footer>
    </div>
  );
}
