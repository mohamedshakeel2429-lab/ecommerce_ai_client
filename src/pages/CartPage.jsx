import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

// --- ICONS ---
const IconSVG = ({ type }) => {
  const icons = {
    trash: <path d="M3 6h18m-2 0v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6m3 0V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />,
    plus: <path d="M12 5v14m-7-7h14" />,
    minus: <path d="M5 12h14" />,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></>,
    arrowLeft: <><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></>
  };
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {icons[type]}
    </svg>
  );
};

export default function CartPage() {
  const [promo, setPromo] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [error, setError] = useState("");
  
  const { 
    cart, 
    cartCount, 
    subtotal, 
    shipping, 
    tax, 
    total, 
    loading, 
    removeFromCart, 
    updateQuantity,
    clearCart,
    products
  } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleUpdateQty = async (productId, delta) => {
    const item = cart.find(i => i.product?._id === productId);
    if (!item) return;
    
    const newQty = Math.max(1, item.quantity + delta);
    if (newQty === item.quantity) return;
    
    setError("");
    const result = await updateQuantity(productId, newQty);
    if (!result.success) {
      setError(result.error);
      setTimeout(() => setError(""), 3000);
    }
  };

  const handleRemove = async (productId) => {
    setError("");
    const result = await removeFromCart(productId);
    if (!result.success) {
      setError(result.error);
      setTimeout(() => setError(""), 3000);
    }
  };

  const handleClearCart = async () => {
    if (!window.confirm("Are you sure you want to clear your cart?")) return;
    
    setError("");
    const result = await clearCart();
    if (!result.success) {
      setError(result.error);
      setTimeout(() => setError(""), 3000);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#080810", color: "#f5f0e8", fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=DM+Sans:wght@400;500;700&display=swap');
        .nav-link { color:rgba(255,255,255,0.6); text-decoration:none; font-size:14px; transition:0.2s; }
        .nav-link:hover { color:#ffa500; }
        .qty-btn { width:32px; height:32px; border-radius:8px; border:1px solid rgba(255,255,255,0.1); background:transparent; color:white; cursor:pointer; display:flex; alignItems:center; justifyContent:center; transition:0.2s; }
        .qty-btn:hover { background:rgba(255,255,255,0.1); border-color:#ffa500; }
        .qty-btn:disabled { opacity:0.5; cursor:not-allowed; }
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
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/shop" className="nav-link">Shop</Link>
            <Link to="/deals" className="nav-link">Deals</Link>
            <div style={{ color: "#ffa500", fontWeight: 700 }}>Bag ({cartCount})</div>
          </div>
        </div>
      </nav>

      {/* Error Message */}
      {error && (
        <div style={{ position: "fixed", top: 80, left: "50%", transform: "translateX(-50%)", background: "#ef4444", color: "white", padding: "12px 24px", borderRadius: 8, zIndex: 1001 }}>
          {error}
        </div>
      )}

      {/* Main Content */}
      <main style={{ maxWidth: 1400, margin: "0 auto", padding: "140px clamp(20px, 5vw, 80px) 100px" }}>
        <Link to="/shop" style={{ display: "flex", alignItems: "center", gap: 8, color: "rgba(255,255,255,0.5)", textDecoration: "none", marginBottom: 20 }}>
          <IconSVG type="arrowLeft" /> Continue Shopping
        </Link>

        <h1 style={{ fontSize: "clamp(40px, 5vw, 64px)", fontFamily: "'Cormorant Garamond', serif", marginBottom: 40 }}>
          Your Shopping <span style={{ color: "rgba(255,255,255,0.3)" }}>Bag</span>
        </h1>

        {loading && cart.length === 0 ? (
          <div style={{ textAlign: "center", padding: "100px 0", color: "rgba(255,255,255,0.5)" }}>Loading cart...</div>
        ) : cart.length === 0 ? (
          <div style={{ textAlign: "center", padding: "100px 0" }}>
            <p style={{ fontSize: 20, color: "rgba(255,255,255,0.4)", marginBottom: 30 }}>Your bag is empty</p>
            <Link to="/shop" style={{ padding: "16px 40px", borderRadius: 40, background: "#ffa500", color: "#000", fontWeight: 700, textDecoration: "none" }}>Start Shopping</Link>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "1fr min(400px, 100%)", gap: 60, alignItems: "start" }}>
            
            {/* Left: Cart Items */}
            <section>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <p style={{ color: "rgba(255,255,255,0.5)" }}>{cartCount} items</p>
                <button 
                  onClick={handleClearCart} 
                  disabled={loading}
                  style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer", fontSize: 14 }}
                >
                  Clear Cart
                </button>
              </div>

              <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
                {cart.map((item) => (
                  <div key={item.product?._id} style={{ display: "flex", gap: 24, padding: "32px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                    <div style={{ width: 140, height: 160, borderRadius: 12, overflow: "hidden", background: "#151520" }}>
                      <img 
                        src={item.product?.image || "https://via.placeholder.com/140"} 
                        style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                        alt={item.product?.title} 
                      />
                    </div>
                    
                    <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                        <div>
                          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: 1 }}>{item.product?.category}</p>
                          <h3 style={{ fontSize: 20, fontWeight: 600, marginTop: 4 }}>{item.product?.title}</h3>
                          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", marginTop: 4 }}>{item.product?.stock > 0 ? `${item.product.stock} in stock` : "Out of stock"}</p>
                        </div>
                        <p style={{ fontSize: 20, fontWeight: 700 }}>${item.product?.price}</p>
                      </div>

                      <div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 15, background: "rgba(255,255,255,0.05)", padding: "4px", borderRadius: 10 }}>
                          <button 
                            onClick={() => handleUpdateQty(item.product?._id, -1)} 
                            disabled={loading || item.quantity <= 1}
                            className="qty-btn"
                          >
                            <IconSVG type="minus" />
                          </button>
                          <span style={{ minWidth: 20, textAlign: "center", fontWeight: 700 }}>{item.quantity}</span>
                          <button 
                            onClick={() => handleUpdateQty(item.product?._id, 1)} 
                            disabled={loading}
                            className="qty-btn"
                          >
                            <IconSVG type="plus" />
                          </button>
                        </div>
                        <button 
                          onClick={() => handleRemove(item.product?._id)} 
                          disabled={loading}
                          style={{ background: "none", border: "none", color: "rgba(255,255,255,0.3)", cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}
                        >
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

              <button style={{ width: "100%", padding: "20px", borderRadius: 16, border: "none", background: "#ffa500", color: "#000", fontWeight: 700, fontSize: 16, cursor: "pointer", marginBottom: 20 }}>
                Checkout Now
              </button>
              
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
            {products.slice(0, 4).map((product) => (
              <div key={product._id} style={{ background: "rgba(255,255,255,0.025)", borderRadius: 20, padding: 16, border: "1px solid rgba(255,255,255,0.05)" }}>
                <div style={{ width: "100%", height: 200, borderRadius: 12, overflow: "hidden", background: "#151520" }}>
                  <img src={product.image} alt={product.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <h4 style={{ fontSize: 16, fontWeight: 600, marginTop: 16, marginBottom: 8 }}>{product.title}</h4>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontWeight: 700, color: "#ffa500" }}>${product.price}</span>
                  <Link to="/shop" style={{ background: "white", border: "none", padding: "6px 12px", borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: "pointer", textDecoration: "none", color: "#000" }}>View</Link>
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
