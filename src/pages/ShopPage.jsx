import { useState, useEffect } from "react";

// --- EXPANDED DUMMY DATA (24 PRODUCTS) ---
const ALL_PRODUCTS = [
  { id: 1, name: "Sony WH-1000XM5", brand: "Sony", category: "Audio", subcategory: "Headphones", price: 349, original: 399, rating: 4.8, reviews: 12841, img: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600&q=80", badge: "Best Seller", badgeColor: "#ff8c00", tags: ["wireless", "noise-cancel"], inStock: true, isNew: false },
  { id: 2, name: "MacBook Air M3 13\"", brand: "Apple", category: "Computers", subcategory: "Laptops", price: 1099, original: 1399, rating: 4.9, reviews: 5641, img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80", badge: "Top Rated", badgeColor: "#22c55e", tags: ["slim", "fast"], inStock: true, isNew: true },
  { id: 3, name: "Galaxy Watch 6 Classic", brand: "Samsung", category: "Wearables", subcategory: "Smartwatches", price: 299, original: 449, rating: 4.7, reviews: 8320, img: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&q=80", badge: "Deal", badgeColor: "#ef4444", tags: ["health", "gps"], inStock: true, isNew: false },
  { id: 4, name: "Sonos Era 300", brand: "Sonos", category: "Audio", subcategory: "Speakers", price: 449, original: 499, rating: 4.8, reviews: 4210, img: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600&q=80", badge: "New", badgeColor: "#8b5cf6", tags: ["spatial", "stereo"], inStock: true, isNew: true },
  { id: 5, name: "Sony Alpha A7 IV", brand: "Sony", category: "Photography", subcategory: "Cameras", price: 2499, original: 2799, rating: 4.9, reviews: 3102, img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80", badge: "Premium", badgeColor: "#0ea5e9", tags: ["mirrorless", "4k"], inStock: true, isNew: false },
  { id: 6, name: "Air Jordan 1 Retro", brand: "Nike", category: "Fashion", subcategory: "Sneakers", price: 180, original: 220, rating: 4.9, reviews: 18490, img: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600&q=80", badge: "Hot", badgeColor: "#f97316", tags: ["classic", "streetwear"], inStock: true, isNew: false },
  { id: 7, name: "iPad Pro 12.9 M2", brand: "Apple", category: "Computers", subcategory: "Tablets", price: 1099, original: 1299, rating: 4.9, reviews: 7620, img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80", badge: "New", badgeColor: "#4f46e5", tags: ["m2-chip", "liquid-retina"], inStock: true, isNew: true },
  { id: 8, name: "Le Labo Santal 33", brand: "Le Labo", category: "Beauty", subcategory: "Fragrance", price: 310, original: 350, rating: 4.8, reviews: 9870, img: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&q=80", badge: "Luxury", badgeColor: "#d97706", tags: ["woody", "signature"], inStock: true, isNew: false },
  { id: 9, name: "Peak Design 20L", brand: "Peak Design", category: "Fashion", subcategory: "Bags", price: 279, original: 299, rating: 4.7, reviews: 6230, img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80", badge: "Sale", badgeColor: "#22c55e", tags: ["weatherproof", "travel"], inStock: true, isNew: false },
  { id: 10, name: "Logitech G Pro X 2", brand: "Logitech", category: "Gaming", subcategory: "Headsets", price: 249, original: 299, rating: 4.7, reviews: 14200, img: "https://images.unsplash.com/photo-1599669435210-10ddf995a121?w=600&q=80", badge: "Pro Gear", badgeColor: "#ef4444", tags: ["lightspeed", "graphene"], inStock: true, isNew: false },
  { id: 11, name: "Keychron Q1 Max", brand: "Keychron", category: "Computers", subcategory: "Keyboards", price: 189, original: 210, rating: 4.9, reviews: 2840, img: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=600&q=80", badge: "Enthusiast", badgeColor: "#6366f1", tags: ["mechanical", "custom"], inStock: false, isNew: false },
  { id: 12, name: "Dyson Corrale", brand: "Dyson", category: "Beauty", subcategory: "Hair Care", price: 499, original: 599, rating: 4.7, reviews: 11040, img: "https://images.unsplash.com/photo-1522338140262-f46f591261c2?w=600&q=80", badge: "Trending", badgeColor: "#ec4899", tags: ["cordless", "manganese"], inStock: true, isNew: false },
  { id: 13, name: "Eames Lounge Chair", brand: "Herman Miller", category: "Home", subcategory: "Furniture", price: 5495, original: 6200, rating: 5.0, reviews: 450, img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80", badge: "Iconic", badgeColor: "#111", tags: ["leather", "mid-century"], inStock: true, isNew: false },
  { id: 14, name: "Philips Hue Starter Kit", brand: "Philips", category: "Home", subcategory: "Smart Lighting", price: 159, original: 199, rating: 4.6, reviews: 25100, img: "https://images.unsplash.com/photo-1550985616-10810253b84d?w=600&q=80", badge: "Must Have", badgeColor: "#facc15", tags: ["rgb", "smart-home"], inStock: true, isNew: false },
  { id: 15, name: "Nintendo Switch OLED", brand: "Nintendo", category: "Gaming", subcategory: "Consoles", price: 349, original: 399, rating: 4.9, reviews: 45200, img: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=600&q=80", badge: "Best Seller", badgeColor: "#ef4444", tags: ["handheld", "oled"], inStock: true, isNew: false },
  { id: 16, name: "Arc'teryx Beta LT", brand: "Arc'teryx", category: "Fashion", subcategory: "Outerwear", price: 450, original: 500, rating: 4.8, reviews: 3100, img: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=600&q=80", badge: "Gorpcore", badgeColor: "#065f46", tags: ["gore-tex", "technical"], inStock: true, isNew: true },
  { id: 17, name: "Kindle Scribe", brand: "Amazon", category: "Computers", subcategory: "E-Readers", price: 339, original: 399, rating: 4.5, reviews: 1200, img: "https://images.unsplash.com/photo-1592496001020-d31bd830651f?w=600&q=80", badge: "Editor's Pick", badgeColor: "#0369a1", tags: ["writing", "e-ink"], inStock: true, isNew: false },
  { id: 18, name: "Riedel Wine Glass Set", brand: "Riedel", category: "Home", subcategory: "Kitchen", price: 120, original: 150, rating: 4.9, reviews: 890, img: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&q=80", badge: "Crystal", badgeColor: "#9ca3af", tags: ["handmade", "sommelier"], inStock: true, isNew: false },
  { id: 19, name: "GoPro HERO 12", brand: "GoPro", category: "Photography", subcategory: "Action Cams", price: 399, original: 449, rating: 4.7, reviews: 5400, img: "https://images.unsplash.com/photo-1519638399535-1b036603ac77?w=600&q=80", badge: "New", badgeColor: "#4f46e5", tags: ["waterproof", "5k"], inStock: true, isNew: true },
  { id: 20, name: "Off-White Hoodie", brand: "Off-White", category: "Fashion", subcategory: "Clothing", price: 620, original: 750, rating: 4.4, reviews: 1100, img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80", badge: "Streetwear", badgeColor: "#000", tags: ["oversized", "luxury"], inStock: true, isNew: false },
  { id: 21, name: "Secretlab Titan EVO", brand: "Secretlab", category: "Gaming", subcategory: "Chairs", price: 549, original: 620, rating: 4.9, reviews: 85200, img: "https://images.unsplash.com/photo-1598550476439-6847785fce66?w=600&q=80", badge: "Top Rated", badgeColor: "#1a1a1a", tags: ["ergonomic", "hybrid-leather"], inStock: true, isNew: false },
  { id: 22, name: "Peloton Bike+", brand: "Peloton", category: "Home", subcategory: "Fitness", price: 2495, original: 2900, rating: 4.8, reviews: 15600, img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80", badge: "Elite", badgeColor: "#dc2626", tags: ["cardio", "connected"], inStock: true, isNew: false },
  { id: 23, name: "Master & Dynamic MW75", brand: "M&D", category: "Audio", subcategory: "Headphones", price: 599, original: 649, rating: 4.9, reviews: 820, img: "https://images.unsplash.com/photo-1583394838336-3975094929d4?w=600&q=80", badge: "Audiophile", badgeColor: "#78350f", tags: ["leather", "beryllium"], inStock: true, isNew: true },
  { id: 24, name: "Aesop Resurrection Duet", brand: "Aesop", category: "Beauty", subcategory: "Skin Care", price: 135, original: 150, rating: 5.0, reviews: 4200, img: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=600&q=80", badge: "Signature", badgeColor: "#3f3f37", tags: ["botanical", "aromatic"], inStock: true, isNew: false },
];

// --- COMPONENTS ---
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
  };
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {icons[type]}
    </svg>
  );
};

function StarRating({ rating, small }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} style={{ fontSize: small ? 10 : 12, color: s <= Math.floor(rating) ? "#ffa500" : "rgba(255,255,255,0.15)" }}>★</span>
      ))}
      <span style={{ color: "rgba(255,255,255,0.4)", fontSize: small ? 10 : 12, marginLeft: 4 }}>({rating})</span>
    </div>
  );
}

function CartSidebar({ items, onClose, onRemove }) {
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 2000 }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(5px)" }} onClick={onClose} />
      <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "min(400px, 100vw)", background: "#0c0c14", display: "flex", flexDirection: "column", animation: "slideIn 0.4s ease" }}>
        <style>{`@keyframes slideIn { from { transform: translateX(100%); } to { transform: translateX(0); } }`}</style>
        <div style={{ padding: "24px", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 style={{ fontSize: 24, fontFamily: "'Cormorant Garamond', serif" }}>Your Cart</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "white", cursor: "pointer", fontSize: 20 }}>✕</button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "24px" }}>
          {items.map((item) => (
            <div key={item.id} style={{ display: "flex", gap: 16, marginBottom: 20 }}>
              <img src={item.img} style={{ width: 70, height: 70, borderRadius: 10, objectFit: "cover" }} alt={item.name} />
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{item.name}</p>
                <p style={{ color: "#ffa500", fontWeight: 700 }}>${item.price} <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 12 }}>x{item.qty}</span></p>
              </div>
              <button onClick={() => onRemove(item.id)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.2)", cursor: "pointer" }}>✕</button>
            </div>
          ))}
        </div>
        <div style={{ padding: "24px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
            <span>Subtotal</span>
            <span style={{ fontSize: 20, fontWeight: 700, color: "#ffa500" }}>${total.toLocaleString()}</span>
          </div>
          <button style={{ width: "100%", padding: "16px", borderRadius: 12, border: "none", background: "#ffa500", color: "#000", fontWeight: 700, cursor: "pointer" }}>Checkout Now</button>
        </div>
      </div>
    </div>
  );
}

function ProductCard({ product, onAdd, viewMode }) {
  const [hovered, setHovered] = useState(false);
  const [added, setAdded] = useState(false);
  const isGrid = viewMode === "grid";

  const handleAdd = (e) => {
    e.stopPropagation();
    onAdd(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: isGrid ? "block" : "flex",
        background: hovered ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.025)",
        border: `1px solid ${hovered ? "rgba(255,140,0,0.25)" : "rgba(255,255,255,0.06)"}`,
        borderRadius: 20, padding: "16px", gap: 24, cursor: "pointer", transition: "0.4s",
        transform: hovered ? "translateY(-5px)" : "none",
      }}
    >
      <div style={{ width: isGrid ? "100%" : "200px", height: isGrid ? "240px" : "160px", borderRadius: 12, overflow: "hidden", position: "relative" }}>
        <img src={product.img} style={{ width: "100%", height: "100%", objectFit: "cover", transform: hovered ? "scale(1.1)" : "none", transition: "0.6s" }} alt={product.name} />
        <div style={{ position: "absolute", top: 10, left: 10, background: product.badgeColor, padding: "4px 10px", borderRadius: 20, fontSize: 9, fontWeight: 800 }}>{product.badge}</div>
      </div>
      <div style={{ flex: 1, paddingTop: isGrid ? 16 : 0, display: "flex", flexDirection: "column" }}>
        <p style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 5 }}>{product.brand} • {product.subcategory}</p>
        <h3 style={{ fontSize: isGrid ? 16 : 20, fontWeight: 600, marginBottom: 8 }}>{product.name}</h3>
        <StarRating rating={product.rating} small />
        <div style={{ marginTop: "auto", paddingTop: 16, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
            <span style={{ fontSize: 22, fontWeight: 700, color: "#ffa500" }}>${product.price}</span>
            <span style={{ fontSize: 13, color: "rgba(255,255,255,0.2)", textDecoration: "line-through" }}>${product.original}</span>
          </div>
          <button onClick={handleAdd} style={{ padding: "10px 18px", borderRadius: 10, border: "none", background: added ? "#22c55e" : "white", color: "#000", fontWeight: 700, cursor: "pointer", transition: "0.3s" }}>
            {added ? "✓ Added" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}

// --- MAIN PAGE ---
export default function ShopPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid");
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const addToCart = (p) => {
    setCart((c) => {
      const exists = c.find((i) => i.id === p.id);
      if (exists) return c.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i));
      return [...c, { ...p, qty: 1 }];
    });
  };

  const removeFromCart = (id) => setCart((c) => c.filter((i) => i.id !== id));

  const filtered = ALL_PRODUCTS.filter((p) => {
    if (category !== "All" && p.category !== category) return false;
    if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  }).sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    return 0;
  });

  const categories = ["All", "Audio", "Computers", "Gaming", "Fashion", "Beauty", "Home", "Photography", "Wearables"];

  return (
    <div style={{ minHeight: "100vh", background: "#080810", color: "#f5f0e8", fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=DM+Sans:wght@400;500;700&display=swap');
        .nav-link { color:rgba(255,255,255,0.6); text-decoration:none; font-size:14px; transition:0.2s; }
        .nav-link:hover { color:#ffa500; }
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #080810; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 10px; }
      `}</style>

      {/* Navbar */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        background: scrolled ? "rgba(8,8,16,0.9)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        height: 72, display: "flex", alignItems: "center", padding: "0 clamp(20px, 5vw, 80px)",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.1)" : "none", transition: "0.4s"
      }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 30, height: 30, background: "#ffa500", borderRadius: 8 }} />
            <span style={{ fontSize: 22, fontWeight: 700 }}>NEXMART</span>
          </div>
          <div style={{ flex: 1, maxWidth: 500, margin: "0 40px", position: "relative" }}>
            <input 
              placeholder="Search premium products..." 
              value={search} 
              onChange={(e) => setSearch(e.target.value)}
              style={{ width: "100%", padding: "10px 40px", borderRadius: 30, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.05)", color: "white", outline: "none" }} 
            />
            <div style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", opacity: 0.3 }}><IconSVG type="search" /></div>
          </div>
          <div style={{ display: "flex", gap: 30, alignItems: "center" }}>
            <a href="/" className="nav-link">Home</a>
            <a href="/deals" className="nav-link">Deals</a>
            <button onClick={() => setCartOpen(true)} style={{ background: "none", border: "none", color: "white", cursor: "pointer", position: "relative" }}>
              <IconSVG type="cart" />
              {cart.length > 0 && <span style={{ position: "absolute", top: -8, right: -10, background: "#ffa500", color: "#000", fontSize: 10, fontWeight: 800, width: 18, height: 18, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>{cart.length}</span>}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Header */}
      <header style={{ paddingTop: 160, paddingBottom: 60, textAlign: "center", background: "linear-gradient(180deg, #150d00 0%, #080810 100%)" }}>
        <h1 style={{ fontSize: "clamp(48px, 6vw, 80px)", fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}>The <span style={{ color: "rgba(255,255,255,0.3)" }}>Shop</span></h1>
        <p style={{ color: "rgba(255,255,255,0.4)", marginTop: 10 }}>Curated luxury from world-class brands</p>
      </header>

      {/* Filter Toolbar */}
      <section style={{ maxWidth: 1400, margin: "0 auto", padding: "0 clamp(20px, 5vw, 80px) 40px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 20, borderBottom: "1px solid rgba(255,255,255,0.08)", paddingBottom: 24 }}>
          <div style={{ display: "flex", gap: 10, overflowX: "auto", scrollbarWidth: "none" }}>
            {categories.map((c) => (
              <button key={c} onClick={() => setCategory(c)} style={{ padding: "8px 20px", borderRadius: 30, border: "1px solid", cursor: "pointer", transition: "0.3s", background: category === c ? "#ffa500" : "transparent", borderColor: category === c ? "#ffa500" : "rgba(255,255,255,0.1)", color: category === c ? "#000" : "rgba(255,255,255,0.5)" }}>{c}</button>
            ))}
          </div>
          <div style={{ display: "flex", gap: 15, alignItems: "center" }}>
            <select onChange={(e) => setSortBy(e.target.value)} style={{ background: "transparent", color: "rgba(255,255,255,0.6)", border: "none", outline: "none", cursor: "pointer" }}>
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
            <div style={{ display: "flex", background: "rgba(255,255,255,0.05)", borderRadius: 10, padding: 4 }}>
              <button onClick={() => setViewMode("grid")} style={{ padding: "6px 12px", border: "none", borderRadius: 8, background: viewMode === "grid" ? "rgba(255,255,255,0.1)" : "transparent", color: "white", cursor: "pointer" }}>Grid</button>
              <button onClick={() => setViewMode("list")} style={{ padding: "6px 12px", border: "none", borderRadius: 8, background: viewMode === "list" ? "rgba(255,255,255,0.1)" : "transparent", color: "white", cursor: "pointer" }}>List</button>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <main style={{ maxWidth: 1400, margin: "0 auto", padding: "0 clamp(20px, 5vw, 80px) 100px" }}>
        <div style={{ display: viewMode === "grid" ? "grid" : "flex", flexDirection: "column", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24 }}>
          {filtered.map((p) => <ProductCard key={p.id} product={p} onAdd={addToCart} viewMode={viewMode} />)}
        </div>
      </main>

      {/* Cart Sidebar */}
      {cartOpen && <CartSidebar items={cart} onClose={() => setCartOpen(false)} onRemove={removeFromCart} />}

      {/* Footer */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.08)", padding: "60px 20px", textAlign: "center", color: "rgba(255,255,255,0.2)", fontSize: 13 }}>
        <p>© 2026 NEXMART GLOBAL INC. ALL RIGHTS RESERVED.</p>
      </footer>
    </div>
  );
}