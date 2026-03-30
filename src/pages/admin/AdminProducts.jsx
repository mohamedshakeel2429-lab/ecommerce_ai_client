import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { adminApi } from "../../api/adminApi";

const IconSVG = ({ type }) => {
  const icons = {
    dashboard: <><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M9 3v18" /><path d="M3 9h18" /></>,
    products: <><path d="m7.5 4.27 9 5.15" /><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" /></>,
    orders: <><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>,
    logout: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16,17 21,12 16,7" /><line x1="21" x2="9" y1="12" y2="12" /></>,
    search: <><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></>,
    plus: <><path d="M12 5v14m-7-7h14" /></>,
    edit: <><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></>,
    trash: <><path d="M3 6h18m-2 0v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6m3 0V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /></>,
    x: <><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>
  };
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {icons[type]}
    </svg>
  );
};

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    image: ""
  });
  const { logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const categories = ["all", "audio", "computers", "gaming", "fashion", "beauty", "home", "photography", "wearables"];

  useEffect(() => {
    if (!isAdmin) {
      navigate("/");
      return;
    }
    fetchProducts();
  }, [isAdmin, navigate, page, category, search]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const params = { page, limit: 10 };
      if (search) params.search = search;
      if (category !== "all") params.category = category;
      
      const response = await adminApi.getProducts(params);
      setProducts(response.data.data.products);
      setTotalPages(response.data.data.totalPages);
    } catch (err) {
      console.error("Failed to fetch products:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const openModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        title: product.title,
        description: product.description || "",
        price: product.price,
        stock: product.stock,
        category: product.category,
        image: product.image || ""
      });
    } else {
      setEditingProduct(null);
      setFormData({ title: "", description: "", price: "", stock: "", category: "", image: "" });
    }
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock)
      };
      
      if (editingProduct) {
        await adminApi.updateProduct(editingProduct._id, data);
      } else {
        await adminApi.createProduct(data);
      }
      
      setShowModal(false);
      fetchProducts();
    } catch (err) {
      alert(err.response?.data?.message || "Operation failed");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await adminApi.deleteProduct(id);
      fetchProducts();
    } catch (err) {
      alert("Failed to delete product");
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#080810", color: "#f5f0e8", fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=DM+Sans:wght@400;500;700&display=swap');
        .nav-link { display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-radius: 12px; color: rgba(255,255,255,0.6); text-decoration: none; transition: 0.2s; }
        .nav-link:hover, .nav-link.active { background: rgba(255,140,0,0.1); color: #ffa500; }
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 10px; }
      `}</style>

      <div style={{ display: "flex" }}>
        {/* Sidebar */}
        <aside style={{ width: 260, height: "100vh", position: "fixed", background: "rgba(255,255,255,0.02)", borderRight: "1px solid rgba(255,255,255,0.06)", padding: "24px", display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 40 }}>
            <div style={{ width: 32, height: 32, background: "#ffa500", borderRadius: 8 }} />
            <span style={{ fontSize: 20, fontWeight: 700 }}>NEXMART</span>
            <span style={{ fontSize: 10, background: "#ffa500", color: "#000", padding: "2px 8px", borderRadius: 10, fontWeight: 700 }}>ADMIN</span>
          </div>

          <nav style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
            <Link to="/admin" className="nav-link">
              <IconSVG type="dashboard" /> Dashboard
            </Link>
            <Link to="/admin/products" className="nav-link active">
              <IconSVG type="products" /> Products
            </Link>
            <Link to="/admin/orders" className="nav-link">
              <IconSVG type="orders" /> Orders
            </Link>
            <Link to="/admin/users" className="nav-link">
              <IconSVG type="users" /> Users
            </Link>
          </nav>

          <button onClick={handleLogout} className="nav-link" style={{ background: "none", border: "none", cursor: "pointer", width: "100%" }}>
            <IconSVG type="logout" /> Logout
          </button>
        </aside>

        {/* Main Content */}
        <main style={{ marginLeft: 260, flex: 1, padding: "32px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
            <h1 style={{ fontSize: 36, fontFamily: "'Cormorant Garamond', serif", margin: 0 }}>Products</h1>
            <button onClick={() => openModal()} style={{ display: "flex", alignItems: "center", gap: 8, padding: "12px 24px", background: "#ffa500", color: "#000", border: "none", borderRadius: 12, fontWeight: 700, cursor: "pointer" }}>
              <IconSVG type="plus" /> Add Product
            </button>
          </div>

          {/* Filters */}
          <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
            <div style={{ position: "relative", flex: 1, maxWidth: 400 }}>
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ width: "100%", padding: "12px 16px 12px 44px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, color: "white", outline: "none" }}
              />
              <div style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", opacity: 0.5 }}>
                <IconSVG type="search" />
              </div>
            </div>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{ padding: "12px 16px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, color: "white", outline: "none", cursor: "pointer" }}
            >
              {categories.map(c => <option key={c} value={c} style={{ background: "#080810" }}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
            </select>
          </div>

          {/* Products Table */}
          <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16, overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <th style={{ padding: "16px", textAlign: "left", fontWeight: 600, color: "rgba(255,255,255,0.5)" }}>Product</th>
                  <th style={{ padding: "16px", textAlign: "left", fontWeight: 600, color: "rgba(255,255,255,0.5)" }}>Category</th>
                  <th style={{ padding: "16px", textAlign: "left", fontWeight: 600, color: "rgba(255,255,255,0.5)" }}>Price</th>
                  <th style={{ padding: "16px", textAlign: "left", fontWeight: 600, color: "rgba(255,255,255,0.5)" }}>Stock</th>
                  <th style={{ padding: "16px", textAlign: "right", fontWeight: 600, color: "rgba(255,255,255,0.5)" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="5" style={{ padding: 40, textAlign: "center" }}>Loading...</td></tr>
                ) : products.length === 0 ? (
                  <tr><td colSpan="5" style={{ padding: 40, textAlign: "center", color: "rgba(255,255,255,0.4)" }}>No products found</td></tr>
                ) : (
                  products.map(product => (
                    <tr key={product._id} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                      <td style={{ padding: "16px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                          <div style={{ width: 50, height: 50, borderRadius: 10, background: "#151520", overflow: "hidden" }}>
                            {product.image && <img src={product.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
                          </div>
                          <div>
                            <p style={{ margin: 0, fontWeight: 600 }}>{product.title}</p>
                            <p style={{ margin: "4px 0 0", fontSize: 12, color: "rgba(255,255,255,0.4)" }}>{product.description?.substring(0, 50)}...</p>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: "16px" }}>
                        <span style={{ padding: "4px 12px", background: "rgba(255,255,255,0.05)", borderRadius: 20, fontSize: 12, textTransform: "capitalize" }}>
                          {product.category}
                        </span>
                      </td>
                      <td style={{ padding: "16px", fontWeight: 700, color: "#ffa500" }}>${product.price}</td>
                      <td style={{ padding: "16px" }}>
                        <span style={{ color: product.stock < 10 ? "#ef4444" : "#22c55e" }}>
                          {product.stock} units
                        </span>
                      </td>
                      <td style={{ padding: "16px", textAlign: "right" }}>
                        <button onClick={() => openModal(product)} style={{ background: "none", border: "none", color: "#0ea5e9", cursor: "pointer", marginRight: 12 }}>
                          <IconSVG type="edit" />
                        </button>
                        <button onClick={() => handleDelete(product._id)} style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer" }}>
                          <IconSVG type="trash" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 24 }}>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  style={{
                    padding: "8px 16px",
                    borderRadius: 8,
                    border: "none",
                    background: page === p ? "#ffa500" : "rgba(255,255,255,0.05)",
                    color: page === p ? "#000" : "white",
                    cursor: "pointer",
                    fontWeight: page === p ? 700 : 400
                  }}
                >
                  {p}
                </button>
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Modal */}
      {showModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
          <div style={{ background: "#0c0c14", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 20, padding: 32, width: "100%", maxWidth: 500, maxHeight: "90vh", overflow: "auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <h2 style={{ margin: 0, fontSize: 24 }}>{editingProduct ? "Edit Product" : "Add Product"}</h2>
              <button onClick={() => setShowModal(false)} style={{ background: "none", border: "none", color: "white", cursor: "pointer", padding: 0 }}>
                <IconSVG type="x" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <label style={{ display: "block", marginBottom: 8, fontSize: 14, color: "rgba(255,255,255,0.6)" }}>Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                  style={{ width: "100%", padding: "12px 16px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, color: "white", outline: "none" }}
                />
              </div>
              
              <div>
                <label style={{ display: "block", marginBottom: 8, fontSize: 14, color: "rgba(255,255,255,0.6)" }}>Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  style={{ width: "100%", padding: "12px 16px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, color: "white", outline: "none", resize: "vertical" }}
                />
              </div>
              
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div>
                  <label style={{ display: "block", marginBottom: 8, fontSize: 14, color: "rgba(255,255,255,0.6)" }}>Price</label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    required
                    min="0"
                    step="0.01"
                    style={{ width: "100%", padding: "12px 16px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, color: "white", outline: "none" }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", marginBottom: 8, fontSize: 14, color: "rgba(255,255,255,0.6)" }}>Stock</label>
                  <input
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    required
                    min="0"
                    style={{ width: "100%", padding: "12px 16px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, color: "white", outline: "none" }}
                  />
                </div>
              </div>
              
              <div>
                <label style={{ display: "block", marginBottom: 8, fontSize: 14, color: "rgba(255,255,255,0.6)" }}>Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  required
                  style={{ width: "100%", padding: "12px 16px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, color: "white", outline: "none" }}
                >
                  <option value="" style={{ background: "#080810" }}>Select category</option>
                  {categories.filter(c => c !== "all").map(c => (
                    <option key={c} value={c} style={{ background: "#080810" }}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label style={{ display: "block", marginBottom: 8, fontSize: 14, color: "rgba(255,255,255,0.6)" }}>Image URL</label>
                <input
                  type="url"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  placeholder="https://example.com/image.jpg"
                  style={{ width: "100%", padding: "12px 16px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, color: "white", outline: "none" }}
                />
              </div>
              
              <button type="submit" style={{ marginTop: 16, padding: "16px", background: "#ffa500", color: "#000", border: "none", borderRadius: 12, fontWeight: 700, fontSize: 16, cursor: "pointer" }}>
                {editingProduct ? "Update Product" : "Create Product"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
