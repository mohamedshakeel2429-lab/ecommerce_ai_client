import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

// --- ICONS ---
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
        <span key={s} style={{ fontSize: small ? 10 : 12, color: s <= Math.floor(rating || 4) ? "#ffa500" : "rgba(255,255,255,0.15)" }}>★</span>
      ))}
      <span style={{ color: "rgba(255,255,255,0.4)", fontSize: small ? 10 : 12, marginLeft: 4 }}>({rating || 4.5})</span>
    </div>
  );
}

function CartSidebar({ onClose }) {
  const { cart, cartCount, subtotal, removeFromCart, loading } = useCart();
  
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 2000 }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(5px)" }} onClick={onClose} />
      <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "min(400px, 100vw)", background: "#0c0c14", display: "flex", flexDirection: "column", animation: "slideIn 0.4s ease" }}>
        <style>{`@keyframes slideIn { from { transform: translateX(100%); } to { transform: translateX(0); } }`}</style>
        <div style={{ padding: "24px", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 style={{ fontSize: 24, fontFamily: "'Cormorant Garamond', serif" }}>Your Cart ({cartCount})</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "white", cursor: "pointer", fontSize: 20 }}>✕</button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "24px" }}>
          {cart.length === 0 ? (
            <p style={{ color: "rgba(255,255,255,0.5)", textAlign: "center" }}>Your cart is empty</p>
          ) : (
            cart.map((item) => (
              <div key={item.product?._id} style={{ display: "flex", gap: 16, marginBottom: 20 }}>
                <img 
                  src={item.product?.image || "https://via.placeholder.com/70"} 
                  style={{ width: 70, height: 70, borderRadius: 10, objectFit: "cover" }} 
                  alt={item.product?.title} 
                />
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{item.product?.title}</p>
                  <p style={{ color: "#ffa500", fontWeight: 700 }}>${item.product?.price} <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 12 }}>x{item.quantity}</span></p>
                </div>
                <button 
                  onClick={() => removeFromCart(item.product?._id)} 
                  disabled={loading}
                  style={{ background: "none", border: "none", color: "rgba(255,255,255,0.2)", cursor: "pointer" }}
                >
                  ✕
                </button>
              </div>
            ))
          )}
        </div>
        <div style={{ padding: "24px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
            <span>Subtotal</span>
            <span style={{ fontSize: 20, fontWeight: 700, color: "#ffa500" }}>${subtotal.toLocaleString()}</span>
          </div>
          <Link to="/cart" style={{ display: "block", width: "100%", padding: "16px", borderRadius: 12, border: "none", background: "#ffa500", color: "#000", fontWeight: 700, cursor: "pointer", textAlign: "center", textDecoration: "none" }}>
            View Cart
          </Link>
        </div>
      </div>
    </div>
  );
}

function ProductCard({ product, onAdd, viewMode }) {
  const [hovered, setHovered] = useState(false);
  const [added, setAdded] = useState(false);
  const [adding, setAdding] = useState(false);
  const isGrid = viewMode === "grid";

  const handleAdd = async (e) => {
    e.stopPropagation();
    if (adding) return;
    
    setAdding(true);
    const result = await onAdd(product._id);
    setAdding(false);
    
    if (result.success) {
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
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
        <img 
          src={product.image} 
          style={{ width: "100%", height: "100%", objectFit: "cover", transform: hovered ? "scale(1.1)" : "none", transition: "0.6s" }} 
          alt={product.title} 
        />
        {product.stock === 0 && (
          <div style={{ position: "absolute", top: 10, left: 10, background: "#ef4444", padding: "4px 10px", borderRadius: 20, fontSize: 9, fontWeight: 800 }}>Out of Stock</div>
        )}
      </div>
      <div style={{ flex: 1, paddingTop: isGrid ? 16 : 0, display: "flex", flexDirection: "column" }}>
        <p style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 5 }}>{product.category}</p>
        <h3 style={{ fontSize: isGrid ? 16 : 20, fontWeight: 600, marginBottom: 8 }}>{product.title}</h3>
        <StarRating rating={4.5} small />
        <p style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", marginTop: 8, lineHeight: 1.4 }}>{product.description?.substring(0, 100)}...</p>
        <div style={{ marginTop: "auto", paddingTop: 16, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
            <span style={{ fontSize: 22, fontWeight: 700, color: "#ffa500" }}>${product.price}</span>
            {product.stock > 0 && <span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>{product.stock} in stock</span>}
          </div>
          <button 
            onClick={handleAdd} 
            disabled={product.stock === 0 || adding}
            style={{ 
              padding: "10px 18px", 
              borderRadius: 10, 
              border: "none", 
              background: added ? "#22c55e" : product.stock === 0 ? "#666" : "white", 
              color: "#000", 
              fontWeight: 700, 
              cursor: product.stock === 0 ? "not-allowed" : "pointer", 
              transition: "0.3s",
              opacity: product.stock === 0 ? 0.5 : 1
            }}
          >
            {adding ? "Adding..." : added ? "✓ Added" : product.stock === 0 ? "Out of Stock" : "Add to Cart"}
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
  const [scrolled, setScrolled] = useState(false);
  const [error, setError] = useState("");
  
  const { products, productsLoading, fetchProducts, addToCart, cartCount } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const loadProducts = async () => {
      setError("");
      const params = {};
      if (category !== "All") params.category = category.toLowerCase();
      if (search) params.search = search;
      if (sortBy === "price-asc") params.sort = "price";
      if (sortBy === "price-desc") params.sort = "-price";
      
      await fetchProducts(params);
    };
    loadProducts();
  }, [category, sortBy, search, fetchProducts]);

  const handleAddToCart = async (productId) => {
    setError("");
    const result = await addToCart(productId);
    if (!result.success) {
      setError(result.error);
      setTimeout(() => setError(""), 3000);
    }
    return result;
  };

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
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/deals" className="nav-link">Deals</Link>
            <button onClick={() => setCartOpen(true)} style={{ background: "none", border: "none", color: "white", cursor: "pointer", position: "relative" }}>
              <IconSVG type="cart" />
              {cartCount > 0 && <span style={{ position: "absolute", top: -8, right: -10, background: "#ffa500", color: "#000", fontSize: 10, fontWeight: 800, width: 18, height: 18, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>{cartCount}</span>}
            </button>
          </div>
        </div>
      </nav>

      {/* Error Message */}
      {error && (
        <div style={{ position: "fixed", top: 80, left: "50%", transform: "translateX(-50%)", background: "#ef4444", color: "white", padding: "12px 24px", borderRadius: 8, zIndex: 1001 }}>
          {error}
        </div>
      )}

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
        {productsLoading ? (
          <div style={{ textAlign: "center", padding: "100px 0", color: "rgba(255,255,255,0.5)" }}>Loading products...</div>
        ) : products.length === 0 ? (
          <div style={{ textAlign: "center", padding: "100px 0", color: "rgba(255,255,255,0.5)" }}>No products found</div>
        ) : (
          <div style={{ display: viewMode === "grid" ? "grid" : "flex", flexDirection: "column", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24 }}>
            {products.map((p) => <ProductCard key={p._id} product={p} onAdd={handleAddToCart} viewMode={viewMode} />)}
          </div>
        )}
      </main>

      {/* Cart Sidebar */}
      {cartOpen && <CartSidebar onClose={() => setCartOpen(false)} />}

      {/* Footer */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.08)", padding: "60px 20px", textAlign: "center", color: "rgba(255,255,255,0.2)", fontSize: 13 }}>
        <p>© 2026 NEXMART GLOBAL INC. ALL RIGHTS RESERVED.</p>
      </footer>
    </div>
  );
}
