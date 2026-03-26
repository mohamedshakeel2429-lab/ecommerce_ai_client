import { useState, useEffect } from "react";

// --- EXPANDED DEALS DATA WITH IMAGES ---
const DEALS = [
  { id: 1, name: "Sony WH-1000XM5", brand: "Sony", category: "Audio", price: 279, original: 399, rating: 4.8, reviews: 12841, img: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600&q=80", badge: "Best Seller", badgeColor: "#ff8c00", timeLeft: 7200, stock: 14 },
  { id: 2, name: "MacBook Air M3 13\"", brand: "Apple", category: "Laptops", price: 1099, original: 1399, rating: 4.9, reviews: 5641, img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80", badge: "Lightning Deal", badgeColor: "#f97316", timeLeft: 3600, stock: 6 },
  { id: 3, name: "Galaxy Watch 6 Pro", brand: "Samsung", category: "Wearables", price: 229, original: 349, rating: 4.7, reviews: 8320, img: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&q=80", badge: "Hot Deal", badgeColor: "#ef4444", timeLeft: 10800, stock: 23 },
  { id: 4, name: "Sonos Era 100", brand: "Sonos", category: "Speakers", price: 199, original: 299, rating: 4.8, reviews: 4210, img: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600&q=80", badge: "Deal of Day", badgeColor: "#8b5cf6", timeLeft: 14400, stock: 31 },
  { id: 5, name: "Sony A7 IV Camera", brand: "Sony", category: "Cameras", price: 2299, original: 2799, rating: 4.9, reviews: 3102, img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80", badge: "Premium", badgeColor: "#0ea5e9", timeLeft: 21600, stock: 8 },
  { id: 6, name: "Air Max 270 React", brand: "Nike", category: "Footwear", price: 119, original: 180, rating: 4.6, reviews: 18490, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80", badge: "Flash Sale", badgeColor: "#22c55e", timeLeft: 1800, stock: 42 },
  { id: 7, name: "iPad Pro 12.9\"", brand: "Apple", category: "Tablets", price: 999, original: 1299, rating: 4.9, reviews: 7620, img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80", badge: "New", badgeColor: "#4f46e5", timeLeft: 18000, stock: 17 },
  { id: 8, name: "Chanel No.5 EDP", brand: "Chanel", category: "Beauty", price: 149, original: 230, rating: 4.8, reviews: 9870, img: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&q=80", badge: "Luxury Pick", badgeColor: "#d97706", timeLeft: 28800, stock: 9 },
  { id: 9, name: "Razer DeathAdder V3", brand: "Razer", category: "Accessories", price: 69, original: 99, rating: 4.8, reviews: 3200, img: "https://images.unsplash.com/photo-1527814050087-379371546a30?w=600&q=80", badge: "Pro Gear", badgeColor: "#10b981", timeLeft: 5400, stock: 12 },
  { id: 10, name: "Dyson Airwrap", brand: "Dyson", category: "Beauty", price: 499, original: 599, rating: 4.9, reviews: 1540, img: "https://images.unsplash.com/photo-1522338140262-f46f591261c2?w=600&q=80", badge: "Rare Deal", badgeColor: "#ec4899", timeLeft: 2400, stock: 3 },
];

const FLASH_DEALS = DEALS.slice(0, 4);

// --- UTILS & HOOKS ---
function useCountdown(seconds) {
  const [t, setT] = useState(seconds);
  useEffect(() => {
    const i = setInterval(() => setT(p => Math.max(0, p - 1)), 1000);
    return () => clearInterval(i);
  }, []);
  const h = String(Math.floor(t / 3600)).padStart(2, "0");
  const m = String(Math.floor((t % 3600) / 60)).padStart(2, "0");
  const s = String(t % 60).padStart(2, "0");
  return { h, m, s, total: t };
}

const IconSVG = ({ type }) => {
  const icons = {
    cart: <><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></>,
    search: <><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></>,
    arrow: <path d="M5 12h14m-7-7 7 7-7 7"/>
  };
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {icons[type]}
    </svg>
  );
};

function TimerBlock({ value, label }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 6, padding: "4px 8px", minWidth: 35, textAlign: "center" }}>
        <span style={{ color: "#ffa500", fontFamily: "monospace", fontSize: 14, fontWeight: 700 }}>{value}</span>
      </div>
      <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 8, marginTop: 2, letterSpacing: 0.5 }}>{label}</span>
    </div>
  );
}

function DealCard({ deal, featured = false }) {
  const [hovered, setHovered] = useState(false);
  const [added, setAdded] = useState(false);
  const timer = useCountdown(deal.timeLeft);
  const discount = Math.round((1 - deal.price / deal.original) * 100);
  const stockPct = Math.min(100, (deal.stock / 50) * 100);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.025)",
        border: `1px solid ${hovered ? "rgba(255,140,0,0.25)" : "rgba(255,255,255,0.06)"}`,
        borderRadius: 20, padding: featured ? "20px" : "16px", cursor: "pointer",
        transform: hovered ? "translateY(-8px)" : "translateY(0)",
        transition: "all 0.4s cubic-bezier(0.2, 1, 0.3, 1)",
        position: "relative", overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", top: 12, left: 12, zIndex: 2, background: deal.badgeColor, color: "#fff", fontSize: 9, fontWeight: 800, padding: "4px 10px", borderRadius: 30, textTransform: "uppercase" }}>
        {deal.badge}
      </div>

      <div style={{ width: "100%", height: featured ? 220 : 180, borderRadius: 12, marginBottom: 16, overflow: "hidden", background: "#151520" }}>
        <img src={deal.img} alt={deal.name} style={{ width: "100%", height: "100%", objectFit: "cover", transform: hovered ? "scale(1.1)" : "scale(1)", transition: "0.6s ease" }} />
      </div>

      <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 10, letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 4 }}>{deal.brand} • {deal.category}</p>
      <h3 style={{ color: "#f5f0e8", fontSize: featured ? 18 : 16, fontWeight: 600, marginBottom: 12, lineHeight: 1.2 }}>{deal.name}</h3>
      
      <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 12 }}>
        <span style={{ fontSize: 22, fontWeight: 700, color: "#ffa500" }}>${deal.price}</span>
        <span style={{ fontSize: 13, color: "rgba(255,255,255,0.2)", textDecoration: "line-through" }}>${deal.original}</span>
        <span style={{ color: "#22c55e", fontSize: 12, fontWeight: 600 }}>-{discount}%</span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
        <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 11 }}>Ends in:</span>
        <div style={{ display: "flex", gap: 4 }}>
          <TimerBlock value={timer.h} label="H" />
          <TimerBlock value={timer.m} label="M" />
          <TimerBlock value={timer.s} label="S" />
        </div>
      </div>

      <div style={{ marginBottom: 20 }}>
        <div style={{ height: 4, background: "rgba(255,255,255,0.1)", borderRadius: 10, overflow: "hidden" }}>
          <div style={{ width: `${stockPct}%`, height: "100%", background: deal.stock < 10 ? "#ef4444" : "#ffa500", transition: "0.5s" }} />
        </div>
        <p style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", marginTop: 6 }}>{deal.stock} items remaining</p>
      </div>

      <button onClick={(e) => { e.stopPropagation(); setAdded(true); setTimeout(() => setAdded(false), 2000); }} style={{
        width: "100%", padding: "12px", borderRadius: 12, border: "none", cursor: "pointer",
        fontWeight: 700, background: added ? "#22c55e" : "white", color: added ? "white" : "#080810", transition: "0.3s"
      }}>
        {added ? "✓ Added" : "Claim Deal"}
      </button>
    </div>
  );
}

export default function DealsPage() {
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const categories = ["All", "Audio", "Laptops", "Wearables", "Speakers", "Cameras", "Footwear", "Tablets", "Beauty"];
  const filteredDeals = DEALS.filter(d => activeFilter === "All" || d.category === activeFilter);

  return (
    <div style={{ minHeight: "100vh", background: "#080810", color: "#f5f0e8", fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=DM+Sans:wght@400;500;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes ticker { from { transform:translateX(0); } to { transform:translateX(-50%); } }
        .nav-link { color:rgba(255,255,255,0.6); text-decoration:none; font-size:14px; transition:0.2s; }
        .nav-link:hover { color:#ffa500; }
      `}</style>

      {/* Navbar */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        background: scrolled ? "rgba(8,8,16,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        height: 72, display: "flex", alignItems: "center", padding: "0 clamp(20px,5vw,80px)",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.08)" : "none", transition: "0.4s"
      }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 30, height: 30, background: "#ffa500", borderRadius: 8 }} />
            <span style={{ fontSize: 20, fontWeight: 700 }}>NEXMART</span>
          </div>
          <div style={{ display: "flex", gap: 30, alignItems: "center" }}>
            <a href="/" className="nav-link">Home</a>
            <a href="/shop" className="nav-link">Shop</a>
            <a href="/deals" className="nav-link" style={{ color: "#ffa500" }}>Deals</a>
            <IconSVG type="cart" />
          </div>
        </div>
      </nav>

      {/* Hero Banner */}
      <section style={{ paddingTop: 140, paddingBottom: 80, background: "linear-gradient(180deg, #150d00 0%, #080810 100%)", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 600, height: 600, background: "radial-gradient(circle, rgba(255,140,0,0.1) 0%, transparent 70%)", pointerEvents: "none" }} />
        
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 20px", position: "relative", zIndex: 2 }}>
          <span style={{ color: "#ffa500", fontWeight: 700, letterSpacing: 2, fontSize: 12, textTransform: "uppercase" }}>Time-Limited Opportunities</span>
          <h1 style={{ fontSize: "clamp(48px, 8vw, 100px)", fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, margin: "20px 0" }}>Flash <span style={{ color: "rgba(255,255,255,0.3)" }}>Deals</span> Event</h1>
          <p style={{ maxWidth: 600, margin: "0 auto 40px", color: "rgba(255,255,255,0.5)", fontSize: 18, lineHeight: 1.6 }}>Our most exclusive prices on premium technology and lifestyle products. Refreshed every hour.</p>
        </div>
      </section>

      {/* Featured Deals Row */}
      <section style={{ maxWidth: 1400, margin: "0 auto", padding: "0 clamp(20px,5vw,80px) 100px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 30 }}>
          <h2 style={{ fontSize: 32, fontFamily: "'Cormorant Garamond', serif" }}>🔥 Hot Right Now</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24 }}>
          {FLASH_DEALS.map((d) => <DealCard key={d.id} deal={d} featured />)}
        </div>
      </section>

      {/* Filter Bar */}
      <section style={{ maxWidth: 1400, margin: "0 auto", padding: "0 clamp(20px,5vw,80px) 40px" }}>
        <div style={{ display: "flex", gap: 10, overflowX: "auto", paddingBottom: 20, scrollbarWidth: "none" }}>
          {categories.map(c => (
            <button key={c} onClick={() => setActiveFilter(c)} style={{
              padding: "10px 24px", borderRadius: 50, border: "1px solid", cursor: "pointer", whiteSpace: "nowrap", transition: "0.3s",
              background: activeFilter === c ? "#ffa500" : "transparent",
              borderColor: activeFilter === c ? "#ffa500" : "rgba(255,255,255,0.1)",
              color: activeFilter === c ? "#000" : "rgba(255,255,255,0.5)"
            }}>{c}</button>
          ))}
        </div>
      </section>

      {/* All Deals Grid */}
      <section style={{ maxWidth: 1400, margin: "0 auto", padding: "0 clamp(20px,5vw,80px) 100px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 24 }}>
          {filteredDeals.map((d) => <DealCard key={d.id} deal={d} />)}
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.05)", padding: "80px clamp(20px,5vw,80px) 40px", background: "#05050a" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 40 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <div style={{ width: 24, height: 24, background: "#ffa500", borderRadius: 6 }} />
              <span style={{ fontSize: 18, fontWeight: 700 }}>NEXMART</span>
            </div>
            <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 13 }}>© 2026 NEXMART GLOBAL INC.</p>
          </div>
          <div style={{ display: "flex", gap: 40 }}>
            <a href="#" className="nav-link">Privacy</a>
            <a href="#" className="nav-link">Terms</a>
            <a href="#" className="nav-link">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}