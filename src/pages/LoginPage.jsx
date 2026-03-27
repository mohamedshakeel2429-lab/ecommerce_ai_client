import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";



const RINGS = [280, 220, 160, 100];

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [shake, setShake] = useState(false);
  const [remember, setRemember] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const navigate = useNavigate();
  const { login, loginWithGoogle } = useAuth();

  useEffect(() => {
    setTimeout(() => setMounted(true), 80);
    const handleMove = (e) => setMousePos({ x: (e.clientX / window.innerWidth) * 100, y: (e.clientY / window.innerHeight) * 100 });
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  const validate = () => {
    const e = {};
    if (!form.email.includes("@")) e.email = "Enter a valid email address";
    if (!form.password) e.password = "Password is required";
    return e;
  };

const handleLogin = async () => {
  const e = validate();
  if (Object.keys(e).length) {
    setErrors(e);
    setShake(true);
    setTimeout(() => setShake(false), 600);
    return;
  }

  setSubmitting(true);

  try {
    const result = await login({
      email: form.email,
      password: form.password
    });

    if (result.success) {
      navigate("/");
    } else {
      setErrors({ email: result.error });
      setShake(true);
      setTimeout(() => setShake(false), 600);
    }
  } catch (error) {
    setErrors({ email: "Login failed. Please try again." });
    setShake(true);
    setTimeout(() => setShake(false), 600);
  } finally {
    setSubmitting(false);
  }
};

  return (
    <div style={{
      minHeight: "100vh",
      background: "#080810",
      display: "flex",
      fontFamily: "'Cormorant Garamond', Georgia, serif",
      overflow: "hidden",
      position: "relative",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes ringPulse { 0%,100% { opacity: 0.04; transform: scale(1); } 50% { opacity: 0.09; transform: scale(1.02); } }
        @keyframes slideRight { from { opacity: 0; transform: translateX(-50px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes slideLeft { from { opacity: 0; transform: translateX(50px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes shake { 0%,100% { transform: translateX(0); } 20%,60% { transform: translateX(-8px); } 40%,80% { transform: translateX(8px); } }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes float { 0%,100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-12px) rotate(3deg); } }
        @keyframes shimmer { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .input-field {
          width: 100%; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08);
          border-radius: 12px; padding: 15px 18px; color: #f5f0e8; font-size: 15px;
          font-family: 'DM Sans', sans-serif; outline: none; transition: all 0.3s ease;
        }
        .input-field:focus { background: rgba(255,140,0,0.05); border-color: rgba(255,140,0,0.5); box-shadow: 0 0 0 3px rgba(255,140,0,0.08), inset 0 1px 0 rgba(255,255,255,0.05); }
        .input-field::placeholder { color: rgba(255,255,255,0.2); }
        .btn-primary {
          width: 100%; padding: 16px; border-radius: 12px; border: none; cursor: pointer;
          font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 600; letter-spacing: 0.8px;
          background: linear-gradient(135deg, #ff8c00 0%, #ffaa00 50%, #ffcc00 100%);
          background-size: 200%; color: #080810; transition: all 0.4s ease; position: relative; overflow: hidden;
        }
        .btn-primary:hover:not(:disabled) { background-position: right; transform: translateY(-2px); box-shadow: 0 12px 40px rgba(255,140,0,0.35); }
        .btn-primary::before { content:''; position:absolute; inset:0; background: linear-gradient(90deg,transparent,rgba(255,255,255,0.25),transparent); background-size:200%; animation: shimmer 2.5s infinite; }
        .btn-primary:disabled { opacity: 0.7; cursor: not-allowed; }
        .err { color: #f87171; font-size: 12px; margin-top: 5px; font-family: 'DM Sans', sans-serif; display: flex; align-items: center; gap: 4px; }
        .social-btn { flex: 1; padding: 13px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.1); background: rgba(255,255,255,0.03); color: rgba(255,255,255,0.7); cursor: pointer; font-family: 'DM Sans', sans-serif; font-size: 14px; display: flex; align-items: center; justify-content: center; gap: 8px; transition: all 0.3s; }
        .social-btn:hover { background: rgba(255,255,255,0.07); border-color: rgba(255,255,255,0.2); transform: translateY(-2px); }
        .feature-item { display: flex; align-items: center; gap: 14px; padding: 14px; border-radius: 12px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.05); transition: all 0.3s; animation: fadeIn 0.5s ease backwards; }
        .feature-item:hover { background: rgba(255,140,0,0.06); border-color: rgba(255,140,0,0.15); transform: translateX(4px); }
      `}</style>

      {/* Animated orb following mouse */}
      <div style={{
        position: "fixed", borderRadius: "50%", width: 500, height: 500,
        background: "radial-gradient(circle, rgba(255,100,0,0.08) 0%, transparent 70%)",
        left: `${mousePos.x}%`, top: `${mousePos.y}%`, transform: "translate(-50%,-50%)",
        transition: "left 1s ease, top 1s ease", pointerEvents: "none", zIndex: 0,
      }} />

      {/* Left Panel */}
      <div style={{
        flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "60px",
        position: "relative", zIndex: 1,
        opacity: mounted ? 1 : 0, transform: mounted ? "translateX(0)" : "translateX(-40px)",
        transition: "all 0.9s cubic-bezier(0.16,1,0.3,1)",
      }}>
        {/* Concentric rings */}
        <div style={{ position: "absolute", right: 0, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
          {RINGS.map((size, i) => (
            <div key={i} style={{
              position: "absolute", borderRadius: "50%", border: "1px solid rgba(255,140,0,0.12)",
              width: size, height: size, right: -size / 2, top: "50%", marginTop: -size / 2,
              animation: `ringPulse ${3 + i * 0.5}s ease-in-out ${i * 0.3}s infinite`,
            }} />
          ))}
        </div>

        {/* Logo */}
        <div style={{ marginBottom: 56, animation: "slideRight 0.7s 0.1s both ease" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            <div style={{ width: 44, height: 44, background: "linear-gradient(135deg, #ff8c00, #ffcc00)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, boxShadow: "0 4px 20px rgba(255,140,0,0.3)" }}>⚡</div>
            <span style={{ fontSize: 32, fontWeight: 700, color: "#f5f0e8", letterSpacing: 2 }}>NEXMART</span>
          </div>
          <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 14, fontFamily: "'DM Sans', sans-serif", marginLeft: 56 }}>Your premium shopping destination</p>
        </div>

        <div style={{ animation: "slideRight 0.7s 0.2s both ease" }}>
          <h1 style={{ fontSize: "clamp(36px,4vw,56px)", fontWeight: 700, color: "#f5f0e8", lineHeight: 1.1, marginBottom: 16 }}>
            Welcome<br />
            <span style={{ background: "linear-gradient(135deg, #ff8c00, #ffcc00)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Back.</span>
          </h1>
          <p style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'DM Sans', sans-serif", fontSize: 16, lineHeight: 1.7, marginBottom: 40 }}>
            Sign in to access millions of products,<br />track orders, and exclusive member deals.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12, animation: "slideRight 0.7s 0.3s both ease" }}>
          {[
            { icon: "🛡️", title: "Secure Checkout", desc: "256-bit SSL encryption on every order" },
            { icon: "⚡", title: "Same-Day Delivery", desc: "Available in 120+ cities nationwide" },
            { icon: "♾️", title: "Free Returns", desc: "No questions asked within 30 days" },
          ].map((f, i) => (
            <div key={i} className="feature-item" style={{ animationDelay: `${0.4 + i * 0.1}s` }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(255,140,0,0.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{f.icon}</div>
              <div>
                <p style={{ color: "#f5f0e8", fontSize: 14, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", marginBottom: 2 }}>{f.title}</p>
                <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 12, fontFamily: "'DM Sans', sans-serif" }}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel */}
      <div style={{
        width: "min(480px, 50%)", display: "flex", alignItems: "center", justifyContent: "center",
        padding: "40px 48px", background: "rgba(255,255,255,0.02)", borderLeft: "1px solid rgba(255,255,255,0.05)",
        position: "relative", zIndex: 1,
        opacity: mounted ? 1 : 0, transform: mounted ? "translateX(0)" : "translateX(40px)",
        transition: "all 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s",
      }}>
        <div style={{ width: "100%", animation: shake ? "shake 0.5s ease" : "none" }}>

          <h2 style={{ fontSize: 28, fontWeight: 600, color: "#f5f0e8", marginBottom: 6 }}>Sign In</h2>
          <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 14, fontFamily: "'DM Sans', sans-serif", marginBottom: 32 }}>Enter your credentials to continue</p>

          {/* Social Buttons */}
          <div style={{ display: "flex", gap: 10, marginBottom: 28 }}>
            <button className="social-btn" onClick={async () => {
              setSubmitting(true);
              try {
                const result = await loginWithGoogle();
                if (result.success) {
                  navigate("/");
                } else {
                  setErrors({ email: result.error });
                }
              } catch (error) {
                setErrors({ email: "Google login failed" });
              } finally {
                setSubmitting(false);
              }
            }} disabled={submitting}>
              <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              Google
            </button>
            <button className="social-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#f5f0e8"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
              Apple
            </button>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
            <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.07)" }} />
            <span style={{ color: "rgba(255,255,255,0.25)", fontSize: 12, fontFamily: "'DM Sans', sans-serif" }}>or with email</span>
            <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.07)" }} />
          </div>

          {/* Email */}
          <div style={{ marginBottom: 18 }}>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 11, fontFamily: "'DM Sans', sans-serif", fontWeight: 600, marginBottom: 7, textTransform: "uppercase", letterSpacing: 0.9 }}>Email</p>
            <input className="input-field" type="email" placeholder="you@example.com" value={form.email}
              onChange={e => { setForm(f => ({ ...f, email: e.target.value })); setErrors(r => ({ ...r, email: "" })); }} />
            {errors.email && <p className="err">⚠ {errors.email}</p>}
          </div>

          {/* Password */}
          <div style={{ marginBottom: 10 }}>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 11, fontFamily: "'DM Sans', sans-serif", fontWeight: 600, marginBottom: 7, textTransform: "uppercase", letterSpacing: 0.9 }}>Password</p>
            <div style={{ position: "relative" }}>
              <input className="input-field" type={showPass ? "text" : "password"} placeholder="Your password" value={form.password}
                onChange={e => { setForm(f => ({ ...f, password: e.target.value })); setErrors(r => ({ ...r, password: "" })); }}
                style={{ paddingRight: 48 }} />
              <button onClick={() => setShowPass(s => !s)} style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "rgba(255,255,255,0.35)", cursor: "pointer", fontSize: 17, transition: "color 0.2s" }}>
                {showPass ? "🙈" : "👁"}
              </button>
            </div>
            {errors.password && <p className="err">⚠ {errors.password}</p>}
          </div>

          {/* Remember & Forgot */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
            <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
              <div onClick={() => setRemember(r => !r)} style={{ width: 18, height: 18, borderRadius: 5, border: `2px solid ${remember ? "#ffa500" : "rgba(255,255,255,0.2)"}`, background: remember ? "linear-gradient(135deg,#ff8c00,#ffcc00)" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s", cursor: "pointer" }}>
                {remember && <span style={{ color: "#080810", fontSize: 11, fontWeight: 900 }}>✓</span>}
              </div>
              <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}>Remember me</span>
            </label>
            <button
  onClick={() => alert("Coming soon")}
  style={{
    color: "#ffa500",
    fontSize: 13,
    fontFamily: "'DM Sans', sans-serif",
    textDecoration: "none",
    fontWeight: 600,
    background: "none",
    border: "none",
    cursor: "pointer"
  }}
>
  Forgot password?
</button>
          </div>

          <button className="btn-primary" onClick={handleLogin} disabled={submitting}>
            {submitting
              ? <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                  <span style={{ width: 18, height: 18, border: "2px solid #080810", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite", display: "block" }} />
                  Signing in...
                </span>
              : "Sign In →"}
              
          </button>
          <Link to="/signup">Go to Signup</Link>

          <p style={{ textAlign: "center", marginTop: 24, fontSize: 13, color: "rgba(255,255,255,0.3)", fontFamily: "'DM Sans', sans-serif" }}>
            New to NEXMART?{" "}
            <p style={{ textAlign: "center", marginTop: 24, fontSize: 13, color: "rgba(255,255,255,0.3)", fontFamily: "'DM Sans', sans-serif" }}>
  New to NEXMART?{" "}
  <Link
    to="/signup"
    style={{
      color: "#ffa500",
      textDecoration: "none",
      fontWeight: 600
    }}
  >
    Create account
  </Link>
</p>
          </p>
        </div>
      </div>

      {/* Mobile layout override */}
      <style>{`
        @media (max-width: 768px) {
          div[style*="flex: 1"] { display: none !important; }
          div[style*="min(480px"] { width: 100% !important; min-height: 100vh; padding: 40px 28px !important; }
        }
      `}</style>
    </div>
  );
}