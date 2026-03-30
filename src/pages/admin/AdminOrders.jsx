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
    trash: <><path d="M3 6h18m-2 0v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6m3 0V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /></>,
    check: <><polyline points="20,6 9,17 4,12" /></>
  };
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {icons[type]}
    </svg>
  );
};

const statusColors = {
  pending: { bg: "#f9731620", color: "#f97316" },
  processing: { bg: "#0ea5e920", color: "#0ea5e9" },
  shipped: { bg: "#8b5cf620", color: "#8b5cf6" },
  delivered: { bg: "#22c55e20", color: "#22c55e" },
  cancelled: { bg: "#ef444420", color: "#ef4444" }
};

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const { logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const statuses = ["all", "pending", "processing", "shipped", "delivered", "cancelled"];

  useEffect(() => {
    if (!isAdmin) {
      navigate("/");
      return;
    }
    fetchOrders();
  }, [isAdmin, navigate, page, status]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const params = { page, limit: 10 };
      if (status !== "all") params.status = status;
      
      const response = await adminApi.getOrders(params);
      setOrders(response.data.data.orders);
      setTotalPages(response.data.data.totalPages);
    } catch (err) {
      console.error("Failed to fetch orders:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await adminApi.updateOrderStatus(orderId, newStatus);
      fetchOrders();
    } catch (err) {
      alert("Failed to update order status");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this order?")) return;
    try {
      await adminApi.deleteOrder(id);
      fetchOrders();
    } catch (err) {
      alert("Failed to delete order");
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' 
    });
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
            <Link to="/admin/products" className="nav-link">
              <IconSVG type="products" /> Products
            </Link>
            <Link to="/admin/orders" className="nav-link active">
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
          <h1 style={{ fontSize: 36, fontFamily: "'Cormorant Garamond', serif", marginBottom: 32 }}>Orders</h1>

          {/* Filters */}
          <div style={{ display: "flex", gap: 10, marginBottom: 24, flexWrap: "wrap" }}>
            {statuses.map(s => (
              <button
                key={s}
                onClick={() => setStatus(s)}
                style={{
                  padding: "10px 20px",
                  borderRadius: 30,
                  border: "1px solid",
                  cursor: "pointer",
                  textTransform: "capitalize",
                  transition: "0.3s",
                  background: status === s ? "#ffa500" : "transparent",
                  borderColor: status === s ? "#ffa500" : "rgba(255,255,255,0.1)",
                  color: status === s ? "#000" : "rgba(255,255,255,0.6)"
                }}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Orders Table */}
          <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16, overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <th style={{ padding: "16px", textAlign: "left", fontWeight: 600, color: "rgba(255,255,255,0.5)" }}>Order</th>
                  <th style={{ padding: "16px", textAlign: "left", fontWeight: 600, color: "rgba(255,255,255,0.5)" }}>Date</th>
                  <th style={{ padding: "16px", textAlign: "left", fontWeight: 600, color: "rgba(255,255,255,0.5)" }}>Items</th>
                  <th style={{ padding: "16px", textAlign: "left", fontWeight: 600, color: "rgba(255,255,255,0.5)" }}>Total</th>
                  <th style={{ padding: "16px", textAlign: "left", fontWeight: 600, color: "rgba(255,255,255,0.5)" }}>Status</th>
                  <th style={{ padding: "16px", textAlign: "right", fontWeight: 600, color: "rgba(255,255,255,0.5)" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="6" style={{ padding: 40, textAlign: "center" }}>Loading...</td></tr>
                ) : orders.length === 0 ? (
                  <tr><td colSpan="6" style={{ padding: 40, textAlign: "center", color: "rgba(255,255,255,0.4)" }}>No orders found</td></tr>
                ) : (
                  orders.map(order => (
                    <tr key={order._id} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                      <td style={{ padding: "16px" }}>
                        <p style={{ margin: 0, fontWeight: 600 }}>#{order._id?.slice(-8).toUpperCase()}</p>
                        <p style={{ margin: "4px 0 0", fontSize: 12, color: "rgba(255,255,255,0.4)" }}>{order.user?.slice(-8) || "Guest"}</p>
                      </td>
                      <td style={{ padding: "16px", fontSize: 14, color: "rgba(255,255,255,0.6)" }}>
                        {formatDate(order.createdAt)}
                      </td>
                      <td style={{ padding: "16px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <div style={{ display: "flex" }}>
                            {order.items?.slice(0, 3).map((item, i) => (
                              <div key={i} style={{ width: 32, height: 32, borderRadius: 6, background: "#151520", overflow: "hidden", marginLeft: i > 0 ? -8 : 0, border: "2px solid #080810" }}>
                                {item.product?.image && <img src={item.product.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
                              </div>
                            ))}
                          </div>
                          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}>
                            {order.items?.length} items
                          </span>
                        </div>
                      </td>
                      <td style={{ padding: "16px", fontWeight: 700, color: "#ffa500" }}>
                        {formatCurrency(order.totalAmount)}
                      </td>
                      <td style={{ padding: "16px" }}>
                        <select
                          value={order.status}
                          onChange={(e) => handleStatusChange(order._id, e.target.value)}
                          style={{
                            padding: "6px 12px",
                            borderRadius: 20,
                            border: "none",
                            fontSize: 12,
                            fontWeight: 600,
                            textTransform: "capitalize",
                            cursor: "pointer",
                            background: statusColors[order.status]?.bg || "rgba(255,255,255,0.05)",
                            color: statusColors[order.status]?.color || "white"
                          }}
                        >
                          {statuses.filter(s => s !== "all").map(s => (
                            <option key={s} value={s} style={{ background: "#080810" }}>{s}</option>
                          ))}
                        </select>
                      </td>
                      <td style={{ padding: "16px", textAlign: "right" }}>
                        <button onClick={() => handleDelete(order._id)} style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer" }}>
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
    </div>
  );
}
