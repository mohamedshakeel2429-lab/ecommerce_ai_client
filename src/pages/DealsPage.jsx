import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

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
  const [adding, setAdding] = useState(false);
  const { addToCart, cartCount } = useCart();
  const timer = useCountdown(deal.timeLeft || 3600);
  const discount = deal.original ? Math.round((1 - deal.price / deal.original) * 100) : 0;
  const stockPct = Math.min(100, ((deal.stock || 20) / 50) * 100);

  const handleAdd = async (e) => {
    e.stopPropagation();
    if (adding) return;
    
    setAdding(true);
    const result = await addToCart(deal._id);
    setAdding(false);
    
    if (result.success) {
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  };

  const getBadge = () => {
    if (discount > 30) return { text: "Hot Deal", color: "#ef4444" };
    if (discount > 20) return { text: "Flash Sale", color: "#f97316" };
    if ((deal.stock || 20) < 10) return { text: "Low Stock", color: "#8b5cf6" };
    return { text: "Best Seller", color: "#ff8c00" };
  };

  const badge = getBadge();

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
      <div style={{ position: "absolute", top: 12, left: 12, zIndex: 2, background: badge.color, color: "#fff", fontSize: 9, fontWeight: 800, padding: "4px 10px", borderRadius: 30, textTransform: "uppercase" }}>
        {badge.text}
      </div>

      <div style={{ width: "100%", height: featured ? 220 : 180, borderRadius: 12, marginBottom: 16, overflow: "hidden", background: "#151520" }}>
        <img src={deal.image} alt={deal.title} style={{ width: "100%", height: "100%", objectFit: "cover", transform: hovered ? "scale(1.1)" : "scale(1)", transition: "0.6s ease" }} />
      </div>

      <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 10, letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 4 }}>{deal.category}</p>
      <h3 style={{ color: "#f5f0e8", fontSize: featured ? 18 : 16, fontWeight: 600, marginBottom: 12, lineHeight: 1.2 }}>{deal.title}</h3>
      
      <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 12 }}>
        <span style={{ fontSize: 22, fontWeight: 700, color: "#ffa500" }}>${deal.price}</span>
        {deal.original && <span style={{ fontSize: 13, color: "rgba(255,255,255,0.2)", textDecoration: "line-through" }}>${deal.original}</span>}
        {discount > 0 && <span style={{ color: "#22c55e", fontSize: 12, fontWeight: 600 }}>-{discount}%</span>}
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
          <div style={{ width: `${stockPct}%`, height: "100%", background: (deal.stock || 20) < 10 ? "#ef4444" : "#ffa500", transition: "0.5s" }} />
        </div>
        <p style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", marginTop: 6 }}>{deal.stock || 20} items remaining</p>
      </div>

      <button onClick={handleAdd} style={{
        width: "100%", padding: "12px", borderRadius: 12, border: "none", cursor: "pointer",
        fontWeight: 700, background: added ? "#22c55e" : "white", color: added ? "white" : "#080810", transition: "0.3s"
      }}>
        {adding ? "Adding..." : added ? "✓ Added" : "Claim Deal"}
      </button>
    </div>
  );
}

export default function DealsPage() {
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const { products, fetchProducts, cartCount } = useCart();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    
    // Fetch products for deals
    fetchProducts({ sort: "-price", limit: 12 });
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, [fetchProducts]);

  // Transform products to deals format (add original price for discount)
  const deals = products.map(p => ({
    ...p,
    original: Math.round(p.price * 1.3) // 30% discount simulation
  }));

  const categories = ["All", "Audio", "Computers", "Gaming", "Fashion", "Beauty", "Home", "Photography", "Wearables"];
  const filteredDeals = activeFilter === "All" 
    ? deals 
    : deals.filter(d => d.category?.toLowerCase() === activeFilter.toLowerCase());

  const flashDeals = deals.slice(0, 4);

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
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/shop" className="nav-link">Shop</Link>
            <Link to="/deals" className="nav-link" style={{ color: "#ffa500" }}>Deals</Link>
            <Link to="/cart" style={{ color: "white", textDecoration: "none", position: "relative" }}>
              <IconSVG type="cart" />
              {cartCount > 0 && <span style={{ position: "absolute", top: -8, right: -10, background: "#ffa500", color: "#000", fontSize: 10, fontWeight: 800, width: 18, height: 18, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>{cartCount}</span>}
            </Link>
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
        {flashDeals.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 0", color: "rgba(255,255,255,0.5)" }}>Loading deals...</div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24 }}>
            {flashDeals.map((d) => <DealCard key={d._id} deal={d} featured />)}
          </div>
        )}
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
        {filteredDeals.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 0", color: "rgba(255,255,255,0.5)" }}>No deals found</div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 24 }}>
            {filteredDeals.map((d) => <DealCard key={d._id} deal={d} />)}
          </div>
        )}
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
            <Link to="/" className="nav-link">Privacy</Link>
            <Link to="/" className="nav-link">Terms</Link>
            <Link to="/" className="nav-link">Support</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
