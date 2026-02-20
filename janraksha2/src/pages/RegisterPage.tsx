import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import { Shield, ArrowLeft, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.password) {
      setError("Name, email and password are required.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await register(form);
      navigate("/citizen");
    } catch (err: any) {
      setError(err.message || "Registration failed.");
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
              <p className="text-xs text-muted-foreground">Citizen Registration</p>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-sm text-destructive">{error}</div>
          )}

          <div className="space-y-4">
            <div>
              <Label>Full Name</Label>
              <Input name="name" className="mt-1" placeholder="Your full name" value={form.name} onChange={handleChange} />
            </div>
            <div>
              <Label>Email Address</Label>
              <Input name="email" type="email" className="mt-1" placeholder="you@example.com" value={form.email} onChange={handleChange} />
            </div>
            <div>
              <Label>Password</Label>
              <Input name="password" type="password" className="mt-1" placeholder="Min 6 characters" value={form.password} onChange={handleChange} />
            </div>
            <div>
              <Label>Phone (Optional)</Label>
              <Input name="phone" className="mt-1" placeholder="10-digit mobile number" value={form.phone} onChange={handleChange} />
            </div>

            <Button className="w-full bg-saffron text-saffron-foreground hover:bg-saffron/90" onClick={handleSubmit} disabled={loading}>
              {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
              Create Account
            </Button>

            <p className="text-center text-sm text-muted-foreground">
              Already registered?{" "}
              <Link to="/login/citizen" className="text-saffron hover:underline font-medium">Login here</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
