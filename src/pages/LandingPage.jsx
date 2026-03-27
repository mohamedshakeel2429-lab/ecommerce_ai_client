import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
// --- EXPANDED DUMMY DATA ---
const CATEGORIES = [
  { image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&q=80", label: "Electronics", count: "2.4M+" },
  { image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&q=80", label: "Fashion", count: "8.1M+" },
  { image: "https://images.unsplash.com/photo-1513507766391-aa3a70359f4a?w=400&q=80", label: "Home & Living", count: "3.6M+" },
  { image: "https://images.unsplash.com/photo-1524578271613-d550eabcad51?w=400&q=80", label: "Books", count: "1.2M+" },
  { image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&q=80", label: "Gaming", count: "540K+" },
  { image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&q=80", label: "Luxury", count: "85K+" },
  { image: "https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?w=400&q=80", label: "Beauty", count: "990K+" },
  { image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&q=80", label: "Sports", count: "1.8M+" },
  { image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80", label: "Audio", count: "1.1M+" },
  { image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80", label: "Accessories", count: "4.2M+" },
];

const PRODUCTS = [
  { id: 1, name: "Sony WH-1000XM5", category: "Electronics", price: 349, original: 399, rating: 4.8, reviews: 12841, badge: "Best Seller", img: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&q=80" },
  { id: 2, name: "Air Jordan 1 Retro", category: "Fashion", price: 180, original: 220, rating: 4.9, reviews: 8320, badge: "Hot", img: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=500&q=80" },
  { id: 3, name: "MacBook Air M3", category: "Electronics", price: 1099, original: 1299, rating: 4.9, reviews: 5641, badge: "New", img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80" },
  { id: 4, name: "Dyson V15 Detect", category: "Home & Living", price: 649, original: 749, rating: 4.7, reviews: 3217, badge: "Deal", img: "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=500&q=80" },
  { id: 5, name: "Kindle Paperwhite", category: "Books", price: 139, original: 189, rating: 4.8, reviews: 22100, badge: "Best Seller", img: "https://images.unsplash.com/photo-1592496001020-d31bd830651f?w=500&q=80" },
  { id: 6, name: "PS5 DualSense Edge", category: "Gaming", price: 199, original: 229, rating: 4.9, reviews: 18490, badge: "Top Rated", img: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500&q=80" },
  { id: 7, name: "La Mer Moisturizer", category: "Beauty", price: 210, original: 360, rating: 4.6, reviews: 4100, badge: "Premium", img: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500&q=80" },
  { id: 8, name: "Garmin Forerunner", category: "Sports", price: 299, original: 399, rating: 4.7, reviews: 7620, badge: "Sale", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80" },
  { id: 9, name: "Razer BlackWidow V4", category: "Gaming", price: 169, original: 199, rating: 4.8, reviews: 3420, badge: "New", img: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500&q=80" },
  { id: 10, name: "Herman Miller Aeron", category: "Home & Living", price: 1420, original: 1650, rating: 5.0, reviews: 1205, badge: "Premium", img: "https://images.unsplash.com/photo-1505797149-43b0000ee797?w=500&q=80" },
  { id: 11, name: "Canon EOS R5", category: "Electronics", price: 3299, original: 3899, rating: 4.9, reviews: 890, badge: "Hot", img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80" },
  { id: 12, name: "Hydro Flask 32oz", category: "Sports", price: 44, original: 55, rating: 4.7, reviews: 15600, badge: "Best Seller", img: "https://images.unsplash.com/photo-1602143393494-11116e7293b7?w=500&q=80" },
];

const HERO_SLIDES = [
  { headline: "Premium Tech,", sub: "Unbeatable Prices", accent: "Up to 40% off Electronics", bg: "linear-gradient(135deg, #0d0d1a 0%, #1a0d2e 50%, #0d1a2e 100%)", glow: "rgba(100,60,255,0.2)", img: "https://images.unsplash.com/photo-1491933382434-500287f9b54b?w=1000&q=80" },
  { headline: "Fashion", sub: "Forward Thinking", accent: "New Arrivals Every Day", bg: "linear-gradient(135deg, #1a0d0d 0%, #2e0d1a 50%, #1a1a0d 100%)", glow: "rgba(255,60,100,0.2)", img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000&q=80" },
  { headline: "Modern", sub: "Living Spaces", accent: "Redecorate for Less", bg: "linear-gradient(135deg, #0d1a0d 0%, #0d2e1a 50%, #1a1a0d 100%)", glow: "rgba(60,255,120,0.15)", img: "https://images.unsplash.com/photo-1616489953149-846176980617?w=1000&q=80" },
];

const IconSVG = ({ type }) => {
  const icons = {
    cart: (
      <>
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
        <path d="M3 6h18" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </>
    ),
    shipping: (
      <>
        <rect width="16" height="13" x="2" y="6" rx="2" />
        <path d="M16 19h4a2 2 0 0 0 2-2v-5l-3-3h-3" />
        <circle cx="9" cy="19" r="2" />
        <circle cx="18" cy="19" r="2" />
      </>
    ),
    lock: (
      <>
        <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </>
    ),
    support: (
      <>
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </>
    ),
  };
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {icons[type]}
    </svg>
  );
};

function StarRating({ rating }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
      {[1, 2, 3, 4, 5].map(s => (
        <span key={s} style={{ fontSize: 11, color: s <= Math.floor(rating) ? "#ffa500" : s - 0.5 <= rating ? "#ffa500" : "rgba(255,255,255,0.15)" }}>★</span>
      ))}
      <span style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", fontFamily: "'DM Sans',sans-serif", marginLeft: 4 }}>({rating})</span>
    </div>
  );
}

function ProductCard({ product, index }) {
  const [hovered, setHovered] = useState(false);
  const [added, setAdded] = useState(false);
  const discount = Math.round((1 - product.price / product.original) * 100);

  const handleAdd = (e) => {
    e.stopPropagation();
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.025)",
        border: `1px solid ${hovered ? "rgba(255,140,0,0.25)" : "rgba(255,255,255,0.06)"}`,
        borderRadius: 20, padding: "16px", cursor: "pointer",
        transform: hovered ? "translateY(-8px)" : "translateY(0)",
        transition: "all 0.4s cubic-bezier(0.2, 1, 0.3, 1)",
        boxShadow: hovered ? "0 30px 60px -12px rgba(0,0,0,0.5), 0 18px 36px -18px rgba(255,140,0,0.2)" : "none",
        animation: `fadeCardIn 0.5s ${index * 0.05}s both ease-out`,
        position: "relative", overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", top: 12, left: 12, zIndex: 2, background: product.badge === "Best Seller" ? "linear-gradient(135deg,#ff8c00,#ffcc00)" : product.badge === "New" ? "linear-gradient(135deg,#4f46e5,#7c3aed)" : "linear-gradient(135deg,#ef4444,#f97316)", color: "#fff", fontSize: 9, fontWeight: 800, padding: "4px 10px", borderRadius: 30, textTransform: "uppercase", letterSpacing: 0.5 }}>
        {product.badge}
      </div>

      <div style={{ width: "100%", height: 200, borderRadius: 12, marginBottom: 16, overflow: "hidden", position: "relative", background: "#151520" }}>
        <img 
          src={product.img} 
          alt={product.name} 
          style={{ width: "100%", height: "100%", objectFit: "cover", transform: hovered ? "scale(1.1)" : "scale(1)", transition: "transform 0.6s ease" }} 
        />
        <div style={{ position: "absolute", inset: 0, background: hovered ? "rgba(0,0,0,0.2)" : "transparent", transition: "0.3s" }} />
      </div>

      <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 10, fontFamily: "'DM Sans',sans-serif", textTransform: "uppercase", letterSpacing: 1.2, marginBottom: 4 }}>{product.category}</p>
      <h3 style={{ color: "#f5f0e8", fontSize: 16, fontWeight: 600, fontFamily: "'DM Sans',sans-serif", marginBottom: 8, lineHeight: 1.2 }}>{product.name}</h3>
      
      <div style={{ marginBottom: 12 }}><StarRating rating={product.rating} /></div>

      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
        <span style={{ fontSize: 20, fontWeight: 700, color: "#ffa500", fontFamily: "'DM Sans',sans-serif" }}>${product.price}</span>
        <span style={{ fontSize: 13, color: "rgba(255,255,255,0.2)", textDecoration: "line-through" }}>${product.original}</span>
        <span style={{ color: "#22c55e", fontSize: 12, fontWeight: 600 }}>-{discount}%</span>
      </div>

      <button onClick={handleAdd} style={{
        width: "100%", padding: "12px", borderRadius: 12, border: "none", cursor: "pointer",
        fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 700,
        background: added ? "#22c55e" : "white",
        color: added ? "white" : "#080810", transition: "all 0.3s",
      }}>
        {added ? "✓ In Cart" : "Add to Cart"}
      </button>
    </div>
  );
}

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);
  const [heroSlide, setHeroSlide] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => setHeroSlide(s => (s + 1) % HERO_SLIDES.length), 6000);
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => { clearInterval(interval); window.removeEventListener("scroll", handleScroll); };
  }, []);

  const slide = HERO_SLIDES[heroSlide];

  return (
    <div style={{ minHeight: "100vh", background: "#080810", color: "#f5f0e8", fontFamily: "'DM Sans', sans-serif", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=DM+Sans:wght@400;500;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes fadeCardIn { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
        @keyframes ticker { from { transform:translateX(0); } to { transform:translateX(-50%); } }
        .nav-link { color:rgba(255,255,255,0.6); text-decoration:none; font-size:14px; font-weight:500; transition:0.2s; }
        .nav-link:hover { color:#ffa500; }
        .category-card:hover img { transform: scale(1.15); }
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #080810; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 10px; }
      `}</style>

      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        background: scrolled ? "rgba(8,8,16,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.08)" : "none",
        transition: "all 0.4s ease",
        padding: "0 clamp(20px,5vw,80px)",
        height: 72, display: "flex", alignItems: "center"
      }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, background: "#ffa500", borderRadius: 8 }} />
            <span style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.5 }}>NEXMART</span>
          </div>

          <div style={{ flex: 1, maxWidth: 500, margin: "0 40px", position: "relative" }}>
            <input placeholder="Search brands, products..." style={{ width: "100%", padding: "12px 20px 12px 45px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.05)", color: "white", outline: "none" }} />
            <div style={{ position: "absolute", left: 15, top: "50%", transform: "translateY(-50%)", opacity: 0.4 }}>
              <IconSVG type="search" />
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
            <Link to="/deals" className="nav-link">Deals</Link>
            <Link to="/login" className="nav-link">Account</Link>
            <div style={{ position: "relative", cursor: "pointer" }}>
              <Link to="/cart">
  <IconSVG type="cart" />
</Link>
              <div style={{ position: "absolute", top: -8, right: -10, background: "#ffa500", color: "#000", fontSize: 10, fontWeight: 800, width: 18, height: 18, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>3</div>
            </div>
          </div>
        </div>
      </nav>

      <section style={{ height: "95vh", position: "relative", display: "flex", alignItems: "center", background: slide.bg, transition: "background 1s ease", overflow: "hidden", paddingTop: 72 }}>
        <div style={{ position: "absolute", inset: 0, opacity: 0.4 }}>
            <img src={slide.img} alt="Hero" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, #080810 20%, transparent 100%)" }} />
        </div>

        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 clamp(20px,5vw,80px)", width: "100%", position: "relative", zIndex: 2 }}>
          <div style={{ maxWidth: 650, opacity: mounted ? 1 : 0, transform: mounted ? "translateX(0)" : "translateX(-40px)", transition: "1s ease" }}>
            <span style={{ color: "#ffa500", fontWeight: 700, fontSize: 14, letterSpacing: 2, textTransform: "uppercase" }}>{slide.accent}</span>
            <h1 style={{ fontSize: "clamp(40px, 8vw, 90px)", fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, lineHeight: 0.9, margin: "20px 0" }}>
              {slide.headline} <br/>
              <span style={{ color: "rgba(255,255,255,0.5)" }}>{slide.sub}</span>
            </h1>
            <p style={{ fontSize: 18, color: "rgba(255,255,255,0.6)", marginBottom: 40, lineHeight: 1.6 }}>Experience the next generation of online shopping with curated collections and lightning-fast delivery.</p>
            <div style={{ display: "flex", gap: 15 }}>
              <button onClick={() => window.location.href = "/shop"} style={{ padding: "18px 40px", borderRadius: 50, border: "none", background: "#ffa500", color: "#000", fontWeight: 700, fontSize: 16, cursor: "pointer" }}>Explore Collection</button>
              <button style={{ padding: "18px 40px", borderRadius: 50, border: "1px solid rgba(255,255,255,0.2)", background: "transparent", color: "#fff", fontWeight: 700, fontSize: 16, cursor: "pointer" }}>View Deals</button>
            </div>
          </div>
        </div>
      </section>

      <div style={{ background: "#ffa500", padding: "15px 0", overflow: "hidden" }}>
        <div style={{ display: "flex", animation: "ticker 30s linear infinite", whiteSpace: "nowrap" }}>
          {Array(10).fill("FREE WORLDWIDE SHIPPING ON ORDERS OVER $150 • 24/7 PREMIUM SUPPORT • SECURE CHECKOUT • ").map((t, i) => (
            <span key={i} style={{ color: "#000", fontSize: 12, fontWeight: 800, paddingRight: 50 }}>{t}</span>
          ))}
        </div>
      </div>

      <section style={{ maxWidth: 1400, margin: "60px auto", padding: "0 clamp(20px,5vw,80px)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 30 }}>
            {[
                { type: "shipping", title: "Global Shipping", desc: "Express delivery to 120+ countries" },
                { type: "lock", title: "Secure Payments", desc: "PCI-DSS certified encrypted transactions" },
                { type: "support", title: "Expert Support", desc: "Speak with our luxury concierges 24/7" },
                { type: "cart", title: "Easy Returns", desc: "30-day no-questions-asked policy" }
            ].map((item, i) => (
                <div key={i} style={{ display: "flex", gap: 15, padding: 25, borderRadius: 20, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}>
                    <div style={{ color: "#ffa500" }}><IconSVG type={item.type} /></div>
                    <div>
                        <h4 style={{ fontSize: 16, marginBottom: 5 }}>{item.title}</h4>
                        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)" }}>{item.desc}</p>
                    </div>
                </div>
            ))}
        </div>
      </section>

      <section style={{ maxWidth: 1400, margin: "100px auto", padding: "0 clamp(20px,5vw,80px)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 40 }}>
            <h2 style={{ fontSize: 42, fontFamily: "'Cormorant Garamond', serif" }}>Shop by Category</h2>
            <Link to="/shop" style={{ color: "#ffa500", fontWeight: 700, textDecoration: "none" }}>Browse All</Link>
        </div>
        <div style={{ display: "flex", gap: 20, overflowX: "auto", paddingBottom: 20, scrollbarWidth: "none" }}>
          {CATEGORIES.map((cat, i) => (
            <div key={i} className="category-card" style={{ minWidth: 160, cursor: "pointer" }}>
                <div style={{ width: 160, height: 160, borderRadius: "50%", overflow: "hidden", marginBottom: 15, border: "2px solid rgba(255,255,255,0.1)" }}>
                    <img src={cat.image} alt={cat.label} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "0.5s ease" }} />
                </div>
                <h5 style={{ textAlign: "center", fontSize: 15, fontWeight: 600 }}>{cat.label}</h5>
                <p style={{ textAlign: "center", fontSize: 12, color: "rgba(255,255,255,0.3)", marginTop: 4 }}>{cat.count} items</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ maxWidth: 1400, margin: "100px auto", padding: "0 clamp(20px,5vw,80px)" }}>
        <h2 style={{ fontSize: 42, fontFamily: "'Cormorant Garamond', serif", marginBottom: 40 }}>New Arrivals</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 30 }}>
          {PRODUCTS.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </section>

      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.05)", padding: "80px clamp(20px,5vw,80px) 40px", background: "#05050a" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 50, marginBottom: 60 }}>
            <div style={{ maxWidth: 300 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                    <div style={{ width: 24, height: 24, background: "#ffa500", borderRadius: 6 }} />
                    <span style={{ fontSize: 20, fontWeight: 700 }}>NEXMART</span>
                </div>
                <p style={{ color: "rgba(255,255,255,0.4)", lineHeight: 1.6, fontSize: 14 }}>The premier destination for luxury tech and lifestyle products. Elevating your everyday since 2026.</p>
            </div>
            
            <div style={{ display: "flex", gap: "clamp(40px, 10vw, 100px)" }}>
                <div>
                    <h6 style={{ marginBottom: 20, fontSize: 16 }}>Shop</h6>
                    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                        {["Electronics", "Fashion", "Gaming", "Luxury"].map(l => <Link key={l} to="/shop" style={{ color: "rgba(255,255,255,0.4)", textDecoration: "none", fontSize: 14 }}>{l}</Link>)}
                    </div>
                </div>
                <div>
                    <h6 style={{ marginBottom: 20, fontSize: 16 }}>Company</h6>
                    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                        {["About Us", "Careers", "Press", "Sustainability"].map(l => <span key={l} style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, cursor: "pointer" }}>{l}</span>)}
                    </div>
                </div>
                <div>
                    <h6 style={{ marginBottom: 20, fontSize: 16 }}>Support</h6>
                    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                        {["Help Center", "Shipping", "Returns", "Contact"].map(l => <span key={l} style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, cursor: "pointer" }}>{l}</span>)}
                    </div>
                </div>
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: 40, display: "flex", justifyContent: "space-between", color: "rgba(255,255,255,0.2)", fontSize: 12 }}>
            <p>© 2026 NEXMART GLOBAL INC. ALL RIGHTS RESERVED.</p>
            <div style={{ display: "flex", gap: 20 }}>
                <span>PRIVACY POLICY</span>
                <span>TERMS OF SERVICE</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}