import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import { Shield, ArrowLeft, Loader2, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { UserRole } from "@/lib/auth-context";

const roleMeta: Record<string, { title: string; subtitle: string; role: UserRole; demoEmail: string }> = {
  citizen: { title: "Citizen Login", subtitle: "Enter your email and password to continue", role: "citizen", demoEmail: "rajesh@example.com" },
  officer: { title: "Officer Login", subtitle: "Enter your department credentials", role: "officer", demoEmail: "officer.water@janraksha.gov.in" },
  admin: { title: "Admin Login", subtitle: "System administrator access", role: "admin", demoEmail: "admin@janraksha.gov.in" },
};

const LoginPage = () => {
  const { role } = useParams<{ role: string }>();
  const navigate = useNavigate();
  const { login, loginDemo } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const meta = roleMeta[role || "citizen"] || roleMeta.citizen;
  const dashMap: Record<UserRole, string> = { citizen: "/citizen", officer: "/officer", admin: "/admin" };

  const handleSubmit = async () => {
    if (!email || !password) { setError("Please enter email and password."); return; }
    setLoading(true); setError("");
    try {
      await login(email, password);
      navigate(dashMap[meta.role]);
    } catch (err: any) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDemo = async () => {
    setLoading(true); setError("");
    try {
      await loginDemo(meta.role);
      navigate(dashMap[meta.role]);
    } catch (err: any) {
      setError(err.message || "Demo login failed. Make sure backend is running and seeded.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: "linear-gradient(135deg, #0f2a4d 0%, #1a3a5c 50%, #0f2a4d 100%)" }}>
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF9933] via-[#f97316] to-[#138808]" />
      <div className="w-full max-w-md">
        <button onClick={() => navigate("/")} className="flex items-center gap-2 text-white/50 hover:text-white mb-8 transition-colors text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </button>

        <div className="bg-white/8 backdrop-blur-sm border border-white/15 rounded-2xl p-8 shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#f97316] to-[#dc6002] flex items-center justify-center shadow-lg shadow-orange-500/30">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-xl text-white">JANRAKSHA</h1>
              <p className="text-xs text-white/40">{meta.title}</p>
            </div>
          </div>

          <p className="text-sm text-white/50 mb-6">{meta.subtitle}</p>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-400">{error}</div>
          )}

          <div className="space-y-4">
            <div>
              <Label className="text-white/70 text-sm">Email Address</Label>
              <Input type="email" placeholder="you@example.com" value={email}
                onChange={e => setEmail(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleSubmit()}
                className="mt-1.5 border-white/25 text-white placeholder:text-white/45 bg-white/10 focus:bg-white/15"
                style={{ backgroundColor: "rgba(255,255,255,0.08)" }} />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <Label className="text-white/70 text-sm">Password</Label>
                <Link to="/forgot-password" className="text-xs text-[#f97316] hover:underline">Forgot Password?</Link>
              </div>
              <div className="relative mt-1.5">
                <Input type={showPassword ? "text" : "password"} placeholder="••••••••" value={password}
                  onChange={e => setPassword(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && handleSubmit()}
                  className="border-white/25 text-white placeholder:text-white/45 bg-white/10 focus:bg-white/15 pr-10"
                  style={{ backgroundColor: "rgba(255,255,255,0.08)" }} />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <Button className="w-full bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold rounded-xl shadow-lg shadow-orange-500/20"
              onClick={handleSubmit} disabled={loading}>
              {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null} Login
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-white/10" /></div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="px-2 text-white/30" style={{ backgroundColor: "transparent" }}>or</span>
              </div>
            </div>

            <Button className="w-full bg-white/10 border border-white/20 text-white hover:bg-white/20 font-medium rounded-xl"
              variant="outline" onClick={handleDemo} disabled={loading}>
              Quick Demo Login ({meta.demoEmail})
            </Button>

            {role === "citizen" && (
              <p className="text-center text-sm text-white/40">
                No account?{" "}
                <Link to="/register" className="text-[#f97316] hover:underline font-medium">Register here</Link>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
