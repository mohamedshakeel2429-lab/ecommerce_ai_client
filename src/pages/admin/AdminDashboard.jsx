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
    dollar: <><line x1="12" x2="12" y1="2" y2="22" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></>,
    package: <><path d="m7.5 4.27 9 5.15" /><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" /></>,
    alert: <><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><line x1="12" x2="12" y1="9" y2="13" /><line x1="12" x2="12.01" y1="17" y2="17" /></>,
    check: <><polyline points="20,6 9,17 4,12" /></>
  };
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {icons[type]}
    </svg>
  );
};

const StatCard = ({ title, value, icon, color }) => (
  <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16, padding: 24 }}>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
      <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 14 }}>{title}</span>
      <div style={{ color: color, background: `${color}20`, padding: 8, borderRadius: 10 }}>
        <IconSVG type={icon} />
      </div>
    </div>
    <p style={{ fontSize: 32, fontWeight: 700, margin: 0 }}>{value}</p>
  </div>
);

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [lowStockProducts, setLowStockProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAdmin) {
      navigate("/");
      return;
    }
    fetchDashboardData();
  }, [isAdmin, navigate]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await adminApi.getDashboardStats();
      const data = response.data.data;
      setStats(data.stats);
      setRecentOrders(data.recentOrders);
      setLowStockProducts(data.lowStockProducts);
    } catch (err) {
      setError("Failed to load dashboard data");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  };

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", background: "#080810", color: "#f5f0e8", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <p>Loading dashboard...</p>
      </div>
    );
  }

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
        <aside style={{ width: 260, height: "100vh", position: "fixed", background: "rgba(255,255,255,0.02)", borderRight: "1px solid rgba(255,255,255,0.06)", padding: "24px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 40 }}>
            <div style={{ width: 32, height: 32, background: "#ffa500", borderRadius: 8 }} />
            <span style={{ fontSize: 20, fontWeight: 700 }}>NEXMART</span>
            <span style={{ fontSize: 10, background: "#ffa500", color: "#000", padding: "2px 8px", borderRadius: 10, fontWeight: 700 }}>ADMIN</span>
          </div>

          <nav style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <Link to="/admin" className="nav-link active">
              <IconSVG type="dashboard" /> Dashboard
            </Link>
            <Link to="/admin/products" className="nav-link">
              <IconSVG type="products" /> Products
            </Link>
            <Link to="/admin/orders" className="nav-link">
              <IconSVG type="orders" /> Orders
            </Link>
            <Link to="/admin/users" className="nav-link">
              <IconSVG type="users" /> Users
            </Link>
          </nav>

          <button onClick={handleLogout} className="nav-link" style={{ marginTop: "auto", background: "none", border: "none", cursor: "pointer", width: "100%" }}>
            <IconSVG type="logout" /> Logout
          </button>
        </aside>

        {/* Main Content */}
        <main style={{ marginLeft: 260, flex: 1, padding: "32px" }}>
          <h1 style={{ fontSize: 36, fontFamily: "'Cormorant Garamond', serif", marginBottom: 32 }}>Dashboard</h1>

          {error && (
            <div style={{ background: "#ef444420", border: "1px solid #ef4444", color: "#ef4444", padding: 16, borderRadius: 12, marginBottom: 24 }}>
              {error}
            </div>
          )}

          {/* Stats Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24, marginBottom: 40 }}>
            <StatCard title="Total Products" value={stats?.totalProducts || 0} icon="package" color="#8b5cf6" />
            <StatCard title="Total Orders" value={stats?.totalOrders || 0} icon="orders" color="#0ea5e9" />
            <StatCard title="Pending Orders" value={stats?.pendingOrders || 0} icon="alert" color="#f97316" />
            <StatCard title="Total Revenue" value={formatCurrency(stats?.totalRevenue || 0)} icon="dollar" color="#22c55e" />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 24 }}>
            {/* Recent Orders */}
            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16, padding: 24 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                <h3 style={{ margin: 0, fontSize: 20 }}>Recent Orders</h3>
                <Link to="/admin/orders" style={{ color: "#ffa500", textDecoration: "none", fontSize: 14 }}>View All</Link>
              </div>
              
              {recentOrders.length === 0 ? (
                <p style={{ color: "rgba(255,255,255,0.4)", textAlign: "center", padding: "40px 0" }}>No orders yet</p>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {recentOrders.map(order => (
                    <div key={order._id} style={{ display: "flex", alignItems: "center", gap: 16, padding: 16, background: "rgba(255,255,255,0.02)", borderRadius: 12 }}>
                      <div style={{ width: 50, height: 50, borderRadius: 10, background: "#151520", overflow: "hidden" }}>
                        {order.items[0]?.product?.image && (
                          <img src={order.items[0].product.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                        )}
                      </div>
                      <div style={{ flex: 1 }}>
                        <p style={{ margin: 0, fontWeight: 600 }}>Order #{order._id?.slice(-6)}</p>
                        <p style={{ margin: "4px 0 0", fontSize: 12, color: "rgba(255,255,255,0.4)" }}>{order.items?.length} items • {formatCurrency(order.totalAmount)}</p>
                      </div>
                      <span style={{ 
                        padding: "4px 12px", 
                        borderRadius: 20, 
                        fontSize: 12, 
                        fontWeight: 600,
                        background: order.status === 'delivered' ? '#22c55e20' : order.status === 'pending' ? '#f9731620' : '#0ea5e920',
                        color: order.status === 'delivered' ? '#22c55e' : order.status === 'pending' ? '#f97316' : '#0ea5e9'
                      }}>
                        {order.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Low Stock Alert */}
            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16, padding: 24 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                <h3 style={{ margin: 0, fontSize: 20 }}>Low Stock Alert</h3>
                <Link to="/admin/products" style={{ color: "#ffa500", textDecoration: "none", fontSize: 14 }}>Manage</Link>
              </div>
              
              {lowStockProducts.length === 0 ? (
                <p style={{ color: "rgba(255,255,255,0.4)", textAlign: "center", padding: "40px 0" }}>All products well stocked</p>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {lowStockProducts.map(product => (
                    <div key={product._id} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ width: 40, height: 40, borderRadius: 8, background: "#151520", overflow: "hidden" }}>
                        {product.image && <img src={product.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ margin: 0, fontSize: 14, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{product.title}</p>
                        <p style={{ margin: "2px 0 0", fontSize: 12, color: "#ef4444" }}>{product.stock} left in stock</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
