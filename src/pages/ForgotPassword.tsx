import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Shield, ArrowLeft, Loader2, CheckCircle2, KeyRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<"email" | "reset" | "done">("email");
  const [email, setEmail] = useState("");
  const [securityAnswer, setSecurityAnswer] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [userFound, setUserFound] = useState<{ name: string; securityQuestion: string } | null>(null);

  const handleEmailSubmit = async () => {
    if (!email) { setError("Please enter your email."); return; }
    setLoading(true); setError("");
    try {
      const res = await fetch(`${API_BASE}/auth/forgot-password/check`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setUserFound({ name: data.name, securityQuestion: data.securityQuestion });
      setStep("reset");
    } catch (e: any) {
      setError(e.message || "Email not found.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async () => {
    if (!securityAnswer) { setError("Please answer the security question."); return; }
    if (!newPassword || newPassword.length < 6) { setError("Password must be at least 6 characters."); return; }
    if (newPassword !== confirmPassword) { setError("Passwords do not match."); return; }
    setLoading(true); setError("");
    try {
      const res = await fetch(`${API_BASE}/auth/forgot-password/reset`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, securityAnswer, newPassword }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setStep("done");
    } catch (e: any) {
      setError(e.message || "Reset failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: "linear-gradient(135deg, #0f2a4d 0%, #1a3a5c 50%, #0f2a4d 100%)" }}>
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF9933] via-[#f97316] to-[#138808]" />
      <div className="w-full max-w-md">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-white/50 hover:text-white mb-8 transition-colors text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to Login
        </button>
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#f97316] to-[#dc6002] flex items-center justify-center shadow-lg shadow-orange-500/30">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg text-white">JANRAKSHA</h1>
              <p className="text-xs text-white/40">Forgot Password</p>
            </div>
          </div>

          {step === "email" && (
            <div className="space-y-5">
              <div>
                <h2 className="text-white font-semibold text-lg">Reset Your Password</h2>
                <p className="text-white/50 text-sm mt-1">Enter your registered email address to continue.</p>
              </div>
              {error && <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-400">{error}</div>}
              <div>
                <Label className="text-white/70 text-sm">Email Address</Label>
                <Input type="email" placeholder="you@example.com" value={email}
                  onChange={e => setEmail(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && handleEmailSubmit()}
                  className="mt-1.5 border-white/15 text-white placeholder:text-white/30"
                  style={{ backgroundColor: "rgba(255,255,255,0.08)" }} />
              </div>
              <Button className="w-full bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold rounded-xl"
                onClick={handleEmailSubmit} disabled={loading}>
                {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null} Continue
              </Button>
              <div className="text-center">
                <span className="text-white/40 text-sm">Remember your password? </span>
                <Link to="/login/citizen" className="text-[#f97316] text-sm hover:underline">Login here</Link>
              </div>
            </div>
          )}

          {step === "reset" && userFound && (
            <div className="space-y-5">
              <div>
                <h2 className="text-white font-semibold text-lg">Hello, {userFound.name}!</h2>
                <p className="text-white/50 text-sm mt-1">Answer your security question to reset your password.</p>
              </div>
              {error && <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-400">{error}</div>}
              <div className="p-4 rounded-xl bg-[#f97316]/10 border border-[#f97316]/20">
                <p className="text-white/50 text-xs uppercase tracking-wider mb-1">Security Question</p>
                <p className="text-white font-medium text-sm">{userFound.securityQuestion}</p>
              </div>
              <div>
                <Label className="text-white/70 text-sm">Your Answer</Label>
                <Input placeholder="Enter your answer" value={securityAnswer}
                  onChange={e => setSecurityAnswer(e.target.value)}
                  className="mt-1.5 border-white/15 text-white placeholder:text-white/30"
                  style={{ backgroundColor: "rgba(255,255,255,0.08)" }} />
              </div>
              <div>
                <Label className="text-white/70 text-sm">New Password</Label>
                <Input type="password" placeholder="Min 6 characters" value={newPassword}
                  onChange={e => setNewPassword(e.target.value)}
                  className="mt-1.5 border-white/15 text-white placeholder:text-white/30"
                  style={{ backgroundColor: "rgba(255,255,255,0.08)" }} />
              </div>
              <div>
                <Label className="text-white/70 text-sm">Confirm New Password</Label>
                <Input type="password" placeholder="Re-enter new password" value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  className="mt-1.5 border-white/15 text-white placeholder:text-white/30"
                  style={{ backgroundColor: "rgba(255,255,255,0.08)" }} />
              </div>
              <Button className="w-full bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold rounded-xl"
                onClick={handleReset} disabled={loading}>
                {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <KeyRound className="w-4 h-4 mr-2" />}
                Reset Password
              </Button>
            </div>
          )}

          {step === "done" && (
            <div className="text-center space-y-5 py-4">
              <div className="w-16 h-16 rounded-2xl bg-green-500/15 border border-green-500/30 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8 text-green-400" />
              </div>
              <div>
                <h2 className="text-white font-bold text-xl">Password Reset!</h2>
                <p className="text-white/50 text-sm mt-2">Your password has been updated. Login with your new password.</p>
              </div>
              <Button className="w-full bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold rounded-xl"
                onClick={() => navigate("/login/citizen")}>
                Go to Login
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
