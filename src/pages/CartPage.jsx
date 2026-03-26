import { useState, useEffect } from "react";

// --- DUMMY CART DATA (Matches previous products) ---
const INITIAL_CART = [
  { id: 1, name: "Sony WH-1000XM5", brand: "Sony", price: 349, original: 399, img: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&q=80", qty: 1, color: "Midnight Black" },
  { id: 7, name: "iPad Pro 12.9 M2", brand: "Apple", price: 1099, original: 1299, img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&q=80", qty: 1, color: "Space Gray" },
  { id: 8, name: "Le Labo Santal 33", brand: "Le Labo", price: 310, original: 350, img: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&q=80", qty: 2, color: "100ml" },
];

const RECOMMENDED = [
  { id: 10, name: "Logitech G Pro X 2", price: 249, img: "https://images.unsplash.com/photo-1599669435210-10ddf995a121?w=400&q=80" },
  { id: 4, name: "Sonos Era 300", price: 449, img: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=400&q=80" },
  { id: 12, name: "Dyson Corrale", price: 499, img: "https://images.unsplash.com/photo-1522338140262-f46f591261c2?w=400&q=80" },
  { id: 24, name: "Aesop Resurrection", price: 135, img: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=400&q=80" },
];

// --- ICONS ---
const IconSVG = ({ type }) => {
  const icons = {
    trash: <path d="M3 6h18m-2 0v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6m3 0V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />,
    plus: <path d="M12 5v14m-7-7h14" />,
    minus: <path d="M5 12h14" />,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></>
  };
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {icons[type]}
    </svg>
  );
};

export default function CartPage() {
  const [cart, setCart] = useState(INITIAL_CART);
  const [promo, setPromo] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const updateQty = (id, delta) => {
    setCart(prev => prev.map(item => 
      item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
    ));
  };

  const removeItem = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const shipping = subtotal > 500 ? 0 : 25;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <div style={{ minHeight: "100vh", background: "#080810", color: "#f5f0e8", fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=DM+Sans:wght@400;500;700&display=swap');
        .nav-link { color:rgba(255,255,255,0.6); text-decoration:none; font-size:14px; transition:0.2s; }
        .nav-link:hover { color:#ffa500; }
        .qty-btn { width:32px; height:32px; border-radius:8px; border:1px solid rgba(255,255,255,0.1); background:transparent; color:white; cursor:pointer; display:flex; alignItems:center; justifyContent:center; transition:0.2s; }
        .qty-btn:hover { background:rgba(255,255,255,0.1); border-color:#ffa500; }
        ::-webkit-scrollbar { width: 8px; }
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
          <div style={{ display: "flex", gap: 30, alignItems: "center" }}>
            <a href="/" className="nav-link">Home</a>
            <a href="/shop" className="nav-link">Shop</a>
            <a href="/deals" className="nav-link">Deals</a>
            <div style={{ color: "#ffa500", fontWeight: 700 }}>Bag ({cart.length})</div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main style={{ maxWidth: 1400, margin: "0 auto", padding: "140px clamp(20px, 5vw, 80px) 100px" }}>
        <h1 style={{ fontSize: "clamp(40px, 5vw, 64px)", fontFamily: "'Cormorant Garamond', serif", marginBottom: 40 }}>
          Your Shopping <span style={{ color: "rgba(255,255,255,0.3)" }}>Bag</span>
        </h1>

        {cart.length === 0 ? (
          <div style={{ textAlign: "center", padding: "100px 0" }}>
            <p style={{ fontSize: 20, color: "rgba(255,255,255,0.4)", marginBottom: 30 }}>Your bag is empty</p>
            <a href="/shop" style={{ padding: "16px 40px", borderRadius: 40, background: "#ffa500", color: "#000", fontWeight: 700, textDecoration: "none" }}>Start Shopping</a>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "1fr min(400px, 100%)", gap: 60, alignItems: "start" }}>
            
            {/* Left: Cart Items */}
            <section>
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
                {cart.map((item) => (
                  <div key={item.id} style={{ display: "flex", gap: 24, padding: "32px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                    <div style={{ width: 140, height: 160, borderRadius: 12, overflow: "hidden", background: "#151520" }}>
                      <img src={item.img} style={{ width: "100%", height: "100%", objectFit: "cover" }} alt={item.name} />
                    </div>
                    
                    <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                        <div>
                          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: 1 }}>{item.brand}</p>
                          <h3 style={{ fontSize: 20, fontWeight: 600, marginTop: 4 }}>{item.name}</h3>
                          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", marginTop: 4 }}>Color: {item.color}</p>
                        </div>
                        <p style={{ fontSize: 20, fontWeight: 700 }}>${item.price}</p>
                      </div>

                      <div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 15, background: "rgba(255,255,255,0.05)", padding: "4px", borderRadius: 10 }}>
                          <button onClick={() => updateQty(item.id, -1)} className="qty-btn"><IconSVG type="minus" /></button>
                          <span style={{ minWidth: 20, textAlign: "center", fontWeight: 700 }}>{item.qty}</span>
                          <button onClick={() => updateQty(item.id, 1)} className="qty-btn"><IconSVG type="plus" /></button>
                        </div>
                        <button onClick={() => removeItem(item.id)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.3)", cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
                          <IconSVG type="trash" /> <span style={{ fontSize: 13 }}>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Promo Code */}
              <div style={{ marginTop: 40 }}>
                <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>Promo Code</p>
                <div style={{ display: "flex", gap: 10 }}>
                  <input 
                    placeholder="Enter code" 
                    value={promo}
                    onChange={(e) => setPromo(e.target.value)}
                    style={{ flex: 1, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, padding: "12px 20px", color: "white", outline: "none" }}
                  />
                  <button style={{ padding: "0 24px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.2)", background: "transparent", color: "white", fontWeight: 600 }}>Apply</button>
                </div>
              </div>
            </section>

            {/* Right: Order Summary */}
            <aside style={{ position: "sticky", top: 112, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 24, padding: 32 }}>
              <h2 style={{ fontSize: 24, fontFamily: "'Cormorant Garamond', serif", marginBottom: 24 }}>Summary</h2>
              
              <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "rgba(255,255,255,0.5)" }}>Subtotal</span>
                  <span>${subtotal.toLocaleString()}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "rgba(255,255,255,0.5)" }}>Estimated Shipping</span>
                  <span>{shipping === 0 ? "Free" : `$${shipping}`}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "rgba(255,255,255,0.5)" }}>Estimated Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 32 }}>
                <span style={{ fontSize: 18, fontWeight: 700 }}>Total</span>
                <span style={{ fontSize: 24, fontWeight: 700, color: "#ffa500" }}>${total.toLocaleString()}</span>
              </div>

              <button style={{ width: "100%", padding: "20px", borderRadius: 16, border: "none", background: "#ffa500", color: "#000", fontWeight: 700, fontSize: 16, cursor: "pointer", marginBottom: 20 }}>Checkout Now</button>
              
              <div style={{ display: "flex", alignItems: "center", gap: 12, color: "rgba(255,255,255,0.4)", fontSize: 12, justifyContent: "center" }}>
                <IconSVG type="shield" /> Secure Encrypted Checkout
              </div>
            </aside>
          </div>
        )}

        {/* Cross Sell Section */}
        <section style={{ marginTop: 100 }}>
          <h2 style={{ fontSize: 32, fontFamily: "'Cormorant Garamond', serif", marginBottom: 32 }}>You May Also Like</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 24 }}>
            {RECOMMENDED.map(item => (
              <div key={item.id} style={{ background: "rgba(255,255,255,0.025)", borderRadius: 20, padding: 16, border: "1px solid rgba(255,255,255,0.05)" }}>
                <img src={item.img} style={{ width: "100%", height: 200, objectFit: "cover", borderRadius: 12, marginBottom: 16 }} alt={item.name} />
                <h4 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>{item.name}</h4>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontWeight: 700, color: "#ffa500" }}>${item.price}</span>
                  <button style={{ background: "white", border: "none", padding: "6px 12px", borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Add</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.08)", padding: "60px 20px", textAlign: "center", color: "rgba(255,255,255,0.2)", fontSize: 13 }}>
        <p>© 2026 NEXMART GLOBAL INC. ALL RIGHTS RESERVED.</p>
      </footer>
    </div>
  );
}