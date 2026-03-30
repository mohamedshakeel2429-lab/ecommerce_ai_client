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
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></>,
    ban: <><circle cx="12" cy="12" r="10" /><line x1="4.93" x2="19.07" y1="4.93" y2="19.07" /></>
  };
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {icons[type]}
    </svg>
  );
};

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const { logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAdmin) {
      navigate("/");
      return;
    }
    fetchUsers();
  }, [isAdmin, navigate, page]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await adminApi.getUsers({ page, limit: 10 });
      setUsers(response.data.data.users);
      setTotalPages(response.data.data.totalPages);
    } catch (err) {
      console.error("Failed to fetch users:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const handleToggleAdmin = async (uid, isCurrentlyAdmin) => {
    try {
      await adminApi.setUserAdmin(uid, !isCurrentlyAdmin);
      fetchUsers();
    } catch (err) {
      alert("Failed to update admin status");
    }
  };

  const handleToggleStatus = async (uid, isCurrentlyDisabled) => {
    try {
      await adminApi.updateUserStatus(uid, !isCurrentlyDisabled);
      fetchUsers();
    } catch (err) {
      alert("Failed to update user status");
    }
  };

  const handleDelete = async (uid) => {
    if (!window.confirm("Are you sure you want to delete this user? This action cannot be undone.")) return;
    try {
      await adminApi.deleteUser(uid);
      fetchUsers();
    } catch (err) {
      alert("Failed to delete user");
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return "N/A";
    return new Date(parseInt(timestamp) * 1000).toLocaleDateString('en-US', { 
      year: 'numeric', month: 'short', day: 'numeric' 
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
            <Link to="/admin/orders" className="nav-link">
              <IconSVG type="orders" /> Orders
            </Link>
            <Link to="/admin/users" className="nav-link active">
              <IconSVG type="users" /> Users
            </Link>
          </nav>

          <button onClick={handleLogout} className="nav-link" style={{ background: "none", border: "none", cursor: "pointer", width: "100%" }}>
            <IconSVG type="logout" /> Logout
          </button>
        </aside>

        {/* Main Content */}
        <main style={{ marginLeft: 260, flex: 1, padding: "32px" }}>
          <h1 style={{ fontSize: 36, fontFamily: "'Cormorant Garamond', serif", marginBottom: 32 }}>Users</h1>

          {/* Users Table */}
          <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16, overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <th style={{ padding: "16px", textAlign: "left", fontWeight: 600, color: "rgba(255,255,255,0.5)" }}>User</th>
                  <th style={{ padding: "16px", textAlign: "left", fontWeight: 600, color: "rgba(255,255,255,0.5)" }}>Joined</th>
                  <th style={{ padding: "16px", textAlign: "left", fontWeight: 600, color: "rgba(255,255,255,0.5)" }}>Status</th>
                  <th style={{ padding: "16px", textAlign: "left", fontWeight: 600, color: "rgba(255,255,255,0.5)" }}>Role</th>
                  <th style={{ padding: "16px", textAlign: "right", fontWeight: 600, color: "rgba(255,255,255,0.5)" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="5" style={{ padding: 40, textAlign: "center" }}>Loading...</td></tr>
                ) : users.length === 0 ? (
                  <tr><td colSpan="5" style={{ padding: 40, textAlign: "center", color: "rgba(255,255,255,0.4)" }}>No users found</td></tr>
                ) : (
                  users.map(user => (
                    <tr key={user.uid} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                      <td style={{ padding: "16px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                          <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#151520", overflow: "hidden" }}>
                            {user.photoURL ? (
                              <img src={user.photoURL} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                            ) : (
                              <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#ffa500", color: "#000", fontWeight: 700 }}>
                                {user.displayName?.charAt(0) || user.email?.charAt(0) || "?"}
                              </div>
                            )}
                          </div>
                          <div>
                            <p style={{ margin: 0, fontWeight: 600 }}>{user.displayName || "Anonymous"}</p>
                            <p style={{ margin: "4px 0 0", fontSize: 12, color: "rgba(255,255,255,0.4)" }}>{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: "16px", fontSize: 14, color: "rgba(255,255,255,0.6)" }}>
                        {formatDate(user.metadata?.creationTime)}
                      </td>
                      <td style={{ padding: "16px" }}>
                        <span style={{
                          padding: "4px 12px",
                          borderRadius: 20,
                          fontSize: 12,
                          fontWeight: 600,
                          background: user.disabled ? "#ef444420" : "#22c55e20",
                          color: user.disabled ? "#ef4444" : "#22c55e"
                        }}>
                          {user.disabled ? "Disabled" : "Active"}
                        </span>
                      </td>
                      <td style={{ padding: "16px" }}>
                        <span style={{
                          padding: "4px 12px",
                          borderRadius: 20,
                          fontSize: 12,
                          fontWeight: 600,
                          background: user.customClaims?.admin ? "#ffa50020" : "rgba(255,255,255,0.05)",
                          color: user.customClaims?.admin ? "#ffa500" : "rgba(255,255,255,0.6)"
                        }}>
                          {user.customClaims?.admin ? "Admin" : "User"}
                        </span>
                      </td>
                      <td style={{ padding: "16px", textAlign: "right" }}>
                        <button
                          onClick={() => handleToggleAdmin(user.uid, user.customClaims?.admin)}
                          style={{
                            background: "none",
                            border: "none",
                            color: user.customClaims?.admin ? "#ffa500" : "rgba(255,255,255,0.4)",
                            cursor: "pointer",
                            marginRight: 12,
                            padding: 8,
                            borderRadius: 8,
                            backgroundColor: user.customClaims?.admin ? "#ffa50020" : "transparent"
                          }}
                          title={user.customClaims?.admin ? "Remove Admin" : "Make Admin"}
                        >
                          <IconSVG type="shield" />
                        </button>
                        <button
                          onClick={() => handleToggleStatus(user.uid, user.disabled)}
                          style={{
                            background: "none",
                            border: "none",
                            color: user.disabled ? "#22c55e" : "#ef4444",
                            cursor: "pointer",
                            marginRight: 12,
                            padding: 8,
                            borderRadius: 8
                          }}
                          title={user.disabled ? "Enable User" : "Disable User"}
                        >
                          <IconSVG type="ban" />
                        </button>
                        <button onClick={() => handleDelete(user.uid)} style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer", padding: 8, borderRadius: 8 }}>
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
