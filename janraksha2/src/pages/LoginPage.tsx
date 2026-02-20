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

  const dashMap: Record<UserRole, string> = {
    citizen: "/citizen",
    officer: "/officer",
    admin: "/admin",
  };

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
    <div className="min-h-screen bg-primary flex items-center justify-center p-4">
      <div className="absolute top-0 left-0 right-0 h-1 bg-saffron" />
      <div className="w-full max-w-md">
        <button onClick={() => navigate("/")} className="flex items-center gap-2 text-primary-foreground/60 hover:text-primary-foreground mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </button>

        <div className="bg-card rounded-2xl p-8 shadow-xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-saffron/10">
              <Shield className="w-6 h-6 text-saffron" />
            </div>
            <div>
              <h1 className="font-heading font-bold text-xl text-foreground">JANRAKSHA</h1>
              <p className="text-xs text-muted-foreground">{meta.title}</p>
            </div>
          </div>

          <p className="text-sm text-muted-foreground mb-6">{meta.subtitle}</p>

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-sm text-destructive">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <Label>Email Address</Label>
              <Input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="mt-1"
                onKeyDown={e => e.key === "Enter" && handleSubmit()}
              />
            </div>
            <div>
              <Label>Password</Label>
              <div className="relative mt-1">
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && handleSubmit()}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <Button className="w-full bg-saffron text-saffron-foreground hover:bg-saffron/90" onClick={handleSubmit} disabled={loading}>
              {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
              Login
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-border" /></div>
              <div className="relative flex justify-center text-xs uppercase"><span className="bg-card px-2 text-muted-foreground">or</span></div>
            </div>

            <Button variant="outline" className="w-full" onClick={handleDemo} disabled={loading}>
              Quick Demo Login ({meta.demoEmail})
            </Button>

            {role === "citizen" && (
              <p className="text-center text-sm text-muted-foreground">
                No account?{" "}
                <Link to="/register" className="text-saffron hover:underline font-medium">Register here</Link>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
