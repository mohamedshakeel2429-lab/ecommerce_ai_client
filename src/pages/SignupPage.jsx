import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const PARTICLES = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  speed: Math.random() * 20 + 10,
  delay: Math.random() * 5,
}));

export default function SignupPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [focusedField, setFocusedField] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { register } = useAuth();

  useEffect(() => {
    setTimeout(() => setMounted(true), 50);
  }, []);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.includes("@")) e.email = "Valid email required";
    if (form.password.length < 8) e.password = "Min 8 characters";
    if (form.password !== form.confirm) e.confirm = "Passwords don't match";
    return e;
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSubmitting(true);
    
    try {
      const result = await register({
        name: form.name,
        email: form.email,
        password: form.password
      });
      
      if (result.success) {
        setDone(true);
        setTimeout(() => navigate("/"), 2000);
      } else {
        setErrors({ email: result.error });
      }
    } catch (error) {
      setErrors({ email: "Registration failed. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  const strength = (() => {
    const p = form.password;
    if (!p) return 0;
    let s = 0;
    if (p.length >= 8) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  })();

  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"][strength];
  const strengthColor = ["", "#ef4444", "#f97316", "#eab308", "#22c55e"][strength];

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0a0a0f 0%, #0f0f1a 40%, #0a0a12 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Cormorant Garamond', 'Georgia', serif",
      overflow: "hidden",
      position: "relative",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .particle { position: absolute; border-radius: 50%; background: radial-gradient(circle, rgba(255,165,0,0.6), transparent); pointer-events: none; animation: floatUp linear infinite; }
        @keyframes floatUp { 0% { transform: translateY(100vh) scale(0); opacity: 0; } 10% { opacity: 1; } 90% { opacity: 0.3; } 100% { transform: translateY(-10vh) scale(1); opacity: 0; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes glow { 0%,100% { box-shadow: 0 0 20px rgba(255,140,0,0.2); } 50% { box-shadow: 0 0 40px rgba(255,140,0,0.5), 0 0 80px rgba(255,140,0,0.1); } }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes checkPop { 0% { transform: scale(0) rotate(-20deg); } 70% { transform: scale(1.2) rotate(5deg); } 100% { transform: scale(1) rotate(0deg); } }
        @keyframes shimmer { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }
        @keyframes borderPulse { 0%,100% { border-color: rgba(255,140,0,0.6); } 50% { border-color: rgba(255,200,50,0.9); } }
        .input-field {
          width: 100%; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08);
          border-radius: 10px; padding: 14px 16px; color: #f5f0e8; font-size: 15px;
          font-family: 'DM Sans', sans-serif; outline: none; transition: all 0.3s ease;
        }
        .input-field:focus { background: rgba(255,140,0,0.06); border-color: rgba(255,140,0,0.5); box-shadow: 0 0 0 3px rgba(255,140,0,0.1); }
        .input-field::placeholder { color: rgba(255,255,255,0.25); }
        .btn-primary {
          width: 100%; padding: 15px; border-radius: 10px; border: none; cursor: pointer;
          font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 600;
          background: linear-gradient(135deg, #ff8c00, #ffa500, #ffb700);
          color: #0a0a0f; letter-spacing: 0.5px; transition: all 0.3s ease;
          position: relative; overflow: hidden;
        }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(255,140,0,0.4); }
        .btn-primary:active { transform: translateY(0); }
        .btn-primary::after { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent); background-size: 200%; animation: shimmer 2s infinite; }
        .err { color: #ef4444; font-size: 12px; margin-top: 4px; font-family: 'DM Sans', sans-serif; }
        .label { color: rgba(255,255,255,0.5); font-size: 12px; font-family: 'DM Sans', sans-serif; font-weight: 500; margin-bottom: 6px; letter-spacing: 0.8px; text-transform: uppercase; }
        .grid-bg { position: absolute; inset: 0; background-image: linear-gradient(rgba(255,140,0,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,140,0,0.03) 1px, transparent 1px); background-size: 60px 60px; }
        .orb { position: absolute; border-radius: 50%; filter: blur(80px); pointer-events: none; }
      `}</style>

      {/* Background */}
      <div className="grid-bg" />
      <div className="orb" style={{ width: 400, height: 400, background: "rgba(255,100,0,0.08)", top: "-10%", right: "-5%" }} />
      <div className="orb" style={{ width: 300, height: 300, background: "rgba(255,200,0,0.06)", bottom: "10%", left: "-5%" }} />

      {/* Particles */}
      {PARTICLES.map(p => (
        <div key={p.id} className="particle" style={{
          left: `${p.x}%`, width: p.size, height: p.size,
          animationDuration: `${p.speed}s`, animationDelay: `${p.delay}s`,
        }} />
      ))}

      {/* Card */}
      <div style={{
        width: "min(480px, 94vw)", zIndex: 10,
        opacity: mounted ? 1 : 0, transform: mounted ? "translateY(0)" : "translateY(30px)",
        transition: "all 0.8s cubic-bezier(0.16,1,0.3,1)",
      }}>
        {done ? (
          <div style={{ textAlign: "center", animation: "slideUp 0.6s ease forwards" }}>
            <div style={{ width: 80, height: 80, borderRadius: "50%", background: "linear-gradient(135deg, #22c55e, #16a34a)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px", animation: "checkPop 0.5s ease forwards", fontSize: 36 }}>✓</div>
            <h2 style={{ color: "#f5f0e8", fontSize: 28, fontWeight: 600, marginBottom: 10 }}>Welcome Aboard!</h2>
            <p style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'DM Sans', sans-serif" }}>Your account has been created successfully.</p>
            <a href="/login" style={{ display: "inline-block", marginTop: 28, padding: "12px 36px", background: "linear-gradient(135deg, #ff8c00, #ffa500)", color: "#0a0a0f", borderRadius: 10, fontFamily: "'DM Sans', sans-serif", fontWeight: 600, textDecoration: "none" }}>Go to Login →</a>
          </div>
        ) : (
          <div style={{ background: "rgba(255,255,255,0.03)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 20, padding: "40px 36px", animation: "glow 4s ease-in-out infinite" }}>

            {/* Logo */}
            <div style={{ textAlign: "center", marginBottom: 32 }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <div style={{ width: 36, height: 36, background: "linear-gradient(135deg, #ff8c00, #ffa500)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>⚡</div>
                <span style={{ fontSize: 26, fontWeight: 700, color: "#f5f0e8", letterSpacing: 1 }}>NEXMART</span>
              </div>
              <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}>Create your premium account</p>
            </div>

            {/* Progress */}
            <div style={{ display: "flex", gap: 6, marginBottom: 28 }}>
              {[1, 2].map(s => (
                <div key={s} style={{ flex: 1, height: 3, borderRadius: 2, background: step >= s ? "linear-gradient(90deg, #ff8c00, #ffa500)" : "rgba(255,255,255,0.1)", transition: "background 0.4s ease" }} />
              ))}
            </div>

            {step === 1 && (
              <div style={{ animation: "slideUp 0.4s ease" }}>
                <div style={{ marginBottom: 18 }}>
                  <p className="label">Full Name</p>
                  <input className="input-field" placeholder="John Doe" value={form.name}
                    onChange={e => { setForm(f => ({ ...f, name: e.target.value })); setErrors(r => ({ ...r, name: "" })); }}
                    onFocus={() => setFocusedField("name")} onBlur={() => setFocusedField("")} />
                  {errors.name && <p className="err">{errors.name}</p>}
                </div>
                <div style={{ marginBottom: 24 }}>
                  <p className="label">Email Address</p>
                  <input className="input-field" type="email" placeholder="john@example.com" value={form.email}
                    onChange={e => { setForm(f => ({ ...f, email: e.target.value })); setErrors(r => ({ ...r, email: "" })); }}
                    onFocus={() => setFocusedField("email")} onBlur={() => setFocusedField("")} />
                  {errors.email && <p className="err">{errors.email}</p>}
                </div>
                <button className="btn-primary" onClick={() => {
                  const e = {};
                  if (!form.name.trim()) e.name = "Name is required";
                  if (!form.email.includes("@")) e.email = "Valid email required";
                  if (Object.keys(e).length) { setErrors(e); return; }
                  setStep(2);
                }}>Continue →</button>
              </div>
            )}

            {step === 2 && (
              <div style={{ animation: "slideUp 0.4s ease" }}>
                <div style={{ marginBottom: 18 }}>
                  <p className="label">Password</p>
                  <div style={{ position: "relative" }}>
                    <input className="input-field" type={showPass ? "text" : "password"} placeholder="Min 8 characters" value={form.password}
                      onChange={e => { setForm(f => ({ ...f, password: e.target.value })); setErrors(r => ({ ...r, password: "" })); }}
                      style={{ paddingRight: 44 }} />
                    <button onClick={() => setShowPass(s => !s)} style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "rgba(255,255,255,0.4)", cursor: "pointer", fontSize: 16 }}>
                      {showPass ? "🙈" : "👁"}
                    </button>
                  </div>
                  {form.password && (
                    <div style={{ marginTop: 8 }}>
                      <div style={{ display: "flex", gap: 4, marginBottom: 4 }}>
                        {[1,2,3,4].map(i => (
                          <div key={i} style={{ flex: 1, height: 3, borderRadius: 2, background: i <= strength ? strengthColor : "rgba(255,255,255,0.1)", transition: "background 0.3s ease" }} />
                        ))}
                      </div>
                      <p style={{ fontSize: 11, color: strengthColor, fontFamily: "'DM Sans', sans-serif" }}>{strengthLabel}</p>
                    </div>
                  )}
                  {errors.password && <p className="err">{errors.password}</p>}
                </div>
                <div style={{ marginBottom: 24 }}>
                  <p className="label">Confirm Password</p>
                  <div style={{ position: "relative" }}>
                    <input className="input-field" type={showConfirm ? "text" : "password"} placeholder="Repeat password" value={form.confirm}
                      onChange={e => { setForm(f => ({ ...f, confirm: e.target.value })); setErrors(r => ({ ...r, confirm: "" })); }}
                      style={{ paddingRight: 44 }} />
                    <button onClick={() => setShowConfirm(s => !s)} style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "rgba(255,255,255,0.4)", cursor: "pointer", fontSize: 16 }}>
                      {showConfirm ? "🙈" : "👁"}
                    </button>
                  </div>
                  {errors.confirm && <p className="err">{errors.confirm}</p>}
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                  <button onClick={() => setStep(1)} style={{ flex: 1, padding: 15, borderRadius: 10, border: "1px solid rgba(255,255,255,0.12)", background: "transparent", color: "rgba(255,255,255,0.6)", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontSize: 15 }}>← Back</button>
                  <button className="btn-primary" style={{ flex: 2 }} onClick={handleSubmit} disabled={submitting}>
                    {submitting ? <span style={{ display: "inline-block", width: 18, height: 18, border: "2px solid #0a0a0f", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} /> : "Create Account"}
                  </button>
                </div>
              </div>
            )}

            <p style={{ textAlign: "center", marginTop: 24, fontSize: 13, color: "rgba(255,255,255,0.35)", fontFamily: "'DM Sans', sans-serif" }}>
              Already have an account?{" "}
              <a href="/login" style={{ color: "#ffa500", textDecoration: "none", fontWeight: 600 }}>Sign in</a>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}