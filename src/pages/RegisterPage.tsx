import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import { Shield, ArrowLeft, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const SECURITY_QUESTIONS = [
  "What is your mother's maiden name?",
  "What was the name of your first pet?",
  "What was the name of your primary school?",
  "What is your father's middle name?",
  "What city were you born in?",
  "What was your childhood nickname?",
];

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "" });
  const [securityQuestion, setSecurityQuestion] = useState(SECURITY_QUESTIONS[0]);
  const [securityAnswer, setSecurityAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.password) { setError("Name, email and password are required."); return; }
    if (!securityAnswer) { setError("Please provide an answer to the security question."); return; }
    setLoading(true); setError("");
    try {
      await register({ ...form, securityQuestion, securityAnswer });
      navigate("/citizen");
    } catch (err: any) {
      setError(err.message || "Registration failed.");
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
              <p className="text-xs text-white/40">Citizen Registration</p>
            </div>
          </div>

          {error && <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-400">{error}</div>}

          <div className="space-y-4">
            <div>
              <Label className="text-white/70 text-sm">Full Name</Label>
              <Input name="name" className="mt-1.5 border-white/25 text-white placeholder:text-white/45 bg-white/10 focus:bg-white/15"
                style={{ backgroundColor: "rgba(255,255,255,0.08)" }}
                placeholder="Your full name" value={form.name} onChange={handleChange} />
            </div>
            <div>
              <Label className="text-white/70 text-sm">Email Address</Label>
              <Input name="email" type="email" className="mt-1.5 border-white/25 text-white placeholder:text-white/45 bg-white/10 focus:bg-white/15"
                style={{ backgroundColor: "rgba(255,255,255,0.08)" }}
                placeholder="you@example.com" value={form.email} onChange={handleChange} />
            </div>
            <div>
              <Label className="text-white/70 text-sm">Password</Label>
              <Input name="password" type="password" className="mt-1.5 border-white/25 text-white placeholder:text-white/45 bg-white/10 focus:bg-white/15"
                style={{ backgroundColor: "rgba(255,255,255,0.08)" }}
                placeholder="Min 6 characters" value={form.password} onChange={handleChange} />
            </div>
            <div>
              <Label className="text-white/70 text-sm">Phone (Optional)</Label>
              <Input name="phone" className="mt-1.5 border-white/25 text-white placeholder:text-white/45 bg-white/10 focus:bg-white/15"
                style={{ backgroundColor: "rgba(255,255,255,0.08)" }}
                placeholder="10-digit mobile number" value={form.phone} onChange={handleChange} />
            </div>

            {/* Security Question */}
            <div className="pt-2 border-t border-white/10">
              <p className="text-white/50 text-xs mb-3">🔐 Security question — used to reset your password if forgotten</p>
              <Label className="text-white/70 text-sm">Security Question</Label>
              <Select value={securityQuestion} onValueChange={setSecurityQuestion}>
                <SelectTrigger className="mt-1.5 border-white/15 text-white" style={{ backgroundColor: "rgba(255,255,255,0.08)" }}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#0f2a4d] border-white/15">
                  {SECURITY_QUESTIONS.map(q => (
                    <SelectItem key={q} value={q} className="text-white/80 focus:bg-white/10 focus:text-white text-xs">{q}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-white/70 text-sm">Your Answer</Label>
              <Input className="mt-1.5 border-white/25 text-white placeholder:text-white/45 bg-white/10 focus:bg-white/15"
                style={{ backgroundColor: "rgba(255,255,255,0.08)" }}
                placeholder="Enter your answer" value={securityAnswer}
                onChange={e => setSecurityAnswer(e.target.value)} />
            </div>

            <Button className="w-full bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold rounded-xl shadow-lg shadow-orange-500/20"
              onClick={handleSubmit} disabled={loading}>
              {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null} Create Account
            </Button>

            <p className="text-center text-sm text-white/40">
              Already registered?{" "}
              <Link to="/login/citizen" className="text-[#f97316] hover:underline font-medium">Login here</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
