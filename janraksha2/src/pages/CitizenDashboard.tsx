import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import { grievanceAPI } from "@/lib/api";
import { CATEGORIES } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft, Send, Brain, MapPin, CheckCircle2, Shield, LogOut,
  FileText, Loader2, RefreshCw, Sparkles, Clock, Star
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const statusColors: Record<string, string> = {
  submitted:    "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "in-progress":"bg-amber-500/10 text-amber-400 border-amber-500/20",
  resolved:     "bg-green-500/10 text-green-400 border-green-500/20",
  escalated:    "bg-red-500/10 text-red-400 border-red-500/20",
};
const statusIcons: Record<string, string> = {
  submitted: "📋", "in-progress": "⚙️", resolved: "✅", escalated: "🚨",
};

// ── Main Dashboard ────────────────────────────────────────────────────────
const CitizenDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [view, setView]               = useState<"dashboard" | "submit" | "result" | "track">("dashboard");
  const [title, setTitle]             = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory]       = useState("");
  const [result, setResult]           = useState<any>(null);
  const [grievances, setGrievances]   = useState<any[]>([]);
  const [loadingSubmit, setLoadingSubmit] = useState(false);
  const [loadingList,   setLoadingList]   = useState(false);
  const [error, setError]             = useState("");

  useEffect(() => { if (!user) navigate("/login/citizen"); }, [user]);

  const loadGrievances = async () => {
    setLoadingList(true);
    try { const data = await grievanceAPI.list(); setGrievances(data.grievances || []); }
    catch (e: any) { setError(e.message); }
    finally { setLoadingList(false); }
  };

  useEffect(() => { if (view === "track") loadGrievances(); }, [view]);

  const handleSubmit = async () => {
    if (!title || !description) return;
    setLoadingSubmit(true); setError("");
    try {
      const data = await grievanceAPI.submit({
        title, description, category: category || undefined,
        location: { lat: 28.6139, lng: 77.209, address: "New Delhi, India" },
      });
      setResult(data.grievance); setView("result");
    } catch (e: any) { setError(e.message || "Failed to submit."); }
    finally { setLoadingSubmit(false); }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(135deg, #0f2a4d 0%, #1a3a5c 50%, #0f2a4d 100%)" }}>

      {/* Header */}
      <header className="bg-[#081529]/90 backdrop-blur-sm border-b border-white/10 sticky top-0 z-40">
        <div className="h-0.5 bg-gradient-to-r from-[#FF9933] via-[#f97316] to-[#138808]" />
        <div className="container flex items-center justify-between py-3.5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#f97316] to-[#dc6002] flex items-center justify-center shadow-lg shadow-orange-500/30">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-black text-white text-lg" style={{ fontFamily: "'Trebuchet MS', sans-serif", letterSpacing: "0.12em" }}>
                JAN<span className="text-[#f97316]">RAKSHA</span>
              </span>
              <p className="text-[9px] text-white/40 uppercase tracking-widest -mt-0.5">Citizen Portal</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/8 border border-white/10">
              <div className="w-7 h-7 rounded-full bg-[#f97316]/20 border border-[#f97316]/30 flex items-center justify-center">
                <span className="text-[#f97316] text-xs font-bold">{user.name[0]}</span>
              </div>
              <span className="text-sm text-white/70">{user.name}</span>
            </div>
            <Button size="sm" variant="ghost" className="text-white/50 hover:text-white hover:bg-white/8"
              onClick={() => { logout(); navigate("/"); }}>
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container py-8 max-w-3xl">
        <AnimatePresence mode="wait">

          {/* ── DASHBOARD ── */}
          {view === "dashboard" && (
            <motion.div key="dashboard" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} className="space-y-6">
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
                <div className="flex items-center gap-3 mb-1">
                  <Sparkles className="w-5 h-5 text-[#f97316]" />
                  <h1 className="text-xl font-bold text-white">Welcome back, {user.name.split(" ")[0]}!</h1>
                </div>
                <p className="text-white/50 text-sm ml-8">Your grievances are protected and tracked by AI</p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  onClick={() => setView("submit")}
                  className="group p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-[#f97316]/10 hover:border-[#f97316]/40 transition-all duration-300 text-left backdrop-blur-sm">
                  <div className="w-12 h-12 rounded-xl bg-[#f97316]/15 border border-[#f97316]/30 flex items-center justify-center mb-4 group-hover:bg-[#f97316]/25 transition-colors">
                    <Send className="w-6 h-6 text-[#f97316]" />
                  </div>
                  <h3 className="font-bold text-white mb-1">File New Grievance</h3>
                  <p className="text-sm text-white/50">AI-powered grievance submission</p>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-xs text-[#f97316]/70 flex items-center gap-1"><Brain className="w-3 h-3" /> AI Analysis</span>
                  </div>
                </motion.button>
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  onClick={() => setView("track")}
                  className="group p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-blue-500/10 hover:border-blue-500/30 transition-all duration-300 text-left backdrop-blur-sm">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center mb-4 group-hover:bg-blue-500/25 transition-colors">
                    <FileText className="w-6 h-6 text-blue-400" />
                  </div>
                  <h3 className="font-bold text-white mb-1">Track Complaints</h3>
                  <p className="text-sm text-white/50">View real-time status of your grievances</p>
                  <div className="mt-3 flex items-center gap-1">
                    <span className="text-xs text-blue-400/70 flex items-center gap-1"><Clock className="w-3 h-3" /> Real-time updates</span>
                  </div>
                </motion.button>
              </div>
              <div className="p-5 rounded-2xl border border-[#f97316]/20 bg-[#f97316]/5 backdrop-blur-sm">
                <div className="flex items-center gap-2 mb-3">
                  <Star className="w-4 h-4 text-[#f97316]" />
                  <h3 className="font-semibold text-white text-sm">AI-Powered Scheme Recommendations</h3>
                </div>
                <p className="text-xs text-white/50 mb-3">Based on your grievance type, our AI suggests relevant government schemes.</p>
                <div className="flex flex-wrap gap-2">
                  {["PM-KISAN", "Ayushman Bharat", "PMAY", "Jal Jeevan Mission", "NFSA"].map(s => (
                    <span key={s} className="px-3 py-1 rounded-full text-xs bg-[#f97316]/15 border border-[#f97316]/20 text-[#f97316]/80">{s}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* ── SUBMIT ── */}
          {view === "submit" && (
            <motion.div key="submit" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <button onClick={() => setView("dashboard")} className="flex items-center gap-2 text-white/50 hover:text-white mb-6 text-sm transition-colors">
                <ArrowLeft className="w-4 h-4" /> Back to Dashboard
              </button>
              <h2 className="text-2xl font-bold text-white mb-6">File a Grievance</h2>
              {error && <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-400">{error}</div>}

              <div className="space-y-5 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
                {/* Title */}
                <div>
                  <Label className="text-white/70 text-sm">Complaint Title</Label>
                  <Input className="mt-1.5 bg-white/8 border-white/15 text-white placeholder:text-white/30 focus:border-[#f97316]/50"
                    placeholder="Brief title of your complaint" value={title} onChange={e => setTitle(e.target.value)} />
                </div>

                {/* Description */}
                <div>
                  <Label className="text-white/70 text-sm mb-1.5 block">Description</Label>
                  <Textarea
                    className="bg-white/8 border-white/15 text-white placeholder:text-white/30 focus:border-[#f97316]/50 min-h-[130px] resize-none"
                    placeholder="Describe your grievance in detail…"
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                  />
                </div>

                {/* Category */}
                <div>
                  <Label className="text-white/70 text-sm">Category (Optional — AI will auto-detect)</Label>
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger className="mt-1.5 bg-white/8 border-white/15 text-white">
                      <SelectValue placeholder="Let AI decide or select manually" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#0f2a4d] border-white/15">
                      {CATEGORIES.map(c => <SelectItem key={c} value={c} className="text-white/80 focus:bg-white/10 focus:text-white">{c}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                {/* Location */}
                <div className="flex items-center gap-2 text-sm text-white/40 px-3 py-2.5 rounded-xl bg-white/5 border border-white/10">
                  <MapPin className="w-4 h-4 text-[#f97316]" />
                  <span>Location auto-detected: New Delhi, India</span>
                </div>

                <Button className="w-full bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold rounded-xl shadow-lg shadow-orange-500/20"
                  onClick={handleSubmit} disabled={!title || !description || loadingSubmit}>
                  {loadingSubmit ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Brain className="w-4 h-4 mr-2" />}
                  Submit with AI Analysis
                </Button>
              </div>
            </motion.div>
          )}

          {/* ── RESULT ── */}
          {view === "result" && result && (
            <motion.div key="result" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-green-500/20 p-6 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-green-500/15 border border-green-500/30 flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7 text-green-400" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">Grievance Submitted!</h2>
                    <p className="text-sm text-white/50 font-mono">ID: {result.grievanceId}</p>
                  </div>
                </div>
                <div className="grid gap-2 text-sm">
                  {[
                    { label: "AI Category",   value: result.category },
                    { label: "Department",    value: result.department },
                    { label: "AI Confidence", value: `${((result.aiConfidence || 0) * 100).toFixed(0)}%` },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between p-3 bg-white/5 rounded-xl border border-white/8">
                      <span className="text-white/50">{label}</span>
                      <span className="font-semibold text-white">{value}</span>
                    </div>
                  ))}
                  <div className="flex justify-between p-3 bg-white/5 rounded-xl border border-white/8">
                    <span className="text-white/50">Priority</span>
                    <span className={`font-bold ${result.priority === "HIGH" ? "text-red-400" : result.priority === "MEDIUM" ? "text-amber-400" : "text-green-400"}`}>
                      {result.priority}
                    </span>
                  </div>
                </div>
                {result.scheme && (
                  <div className="p-4 rounded-xl border border-[#f97316]/30 bg-[#f97316]/8">
                    <h3 className="font-semibold text-white mb-2 flex items-center gap-2">
                      <Star className="w-4 h-4 text-[#f97316]" /> Recommended Scheme
                    </h3>
                    <p className="font-bold text-[#f97316]">{result.scheme.name}</p>
                    <p className="text-sm text-white/50 mt-1">{result.scheme.description}</p>
                    <a href={result.scheme.applyLink} target="_blank" rel="noopener noreferrer"
                      className="text-xs text-[#f97316] hover:underline mt-2 inline-block">Apply here →</a>
                  </div>
                )}
                <div className="flex gap-3">
                  <Button variant="outline" className="flex-1 border-white/15 text-white/70 hover:text-white hover:bg-white/8"
                    onClick={() => setView("track")}>View My Complaints</Button>
                  <Button variant="outline" className="flex-1 border-white/15 text-white/70 hover:text-white hover:bg-white/8"
                    onClick={() => { setView("submit"); setTitle(""); setDescription(""); setCategory(""); setResult(null); }}>
                    File Another
                  </Button>
                </div>
              </div>
            </motion.div>
          )}

          {/* ── TRACK ── */}
          {view === "track" && (
            <motion.div key="track" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <div className="flex items-center justify-between mb-6">
                <button onClick={() => setView("dashboard")} className="flex items-center gap-2 text-white/50 hover:text-white text-sm transition-colors">
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <Button size="sm" variant="ghost" className="text-white/50 hover:text-white hover:bg-white/8"
                  onClick={loadGrievances} disabled={loadingList}>
                  <RefreshCw className={`w-4 h-4 mr-1 ${loadingList ? "animate-spin" : ""}`} /> Refresh
                </Button>
              </div>
              <h2 className="text-2xl font-bold text-white mb-6">My Complaints</h2>
              {loadingList ? (
                <div className="flex justify-center py-16"><Loader2 className="w-7 h-7 animate-spin text-white/30" /></div>
              ) : grievances.length === 0 ? (
                <div className="text-center py-16 bg-white/5 rounded-2xl border border-white/10">
                  <FileText className="w-12 h-12 mx-auto mb-3 text-white/20" />
                  <p className="text-white/40">No grievances filed yet.</p>
                  <Button className="mt-4 bg-[#f97316] text-white" onClick={() => setView("submit")}>File First Grievance</Button>
                </div>
              ) : (
                <div className="space-y-3">
                  {grievances.map((g: any) => (
                    <motion.div key={g._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                      className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-4 hover:border-white/20 transition-colors">
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <h3 className="font-semibold text-white text-sm">{g.title}</h3>
                        <Badge variant="outline" className={`text-xs shrink-0 ${statusColors[g.status]}`}>
                          {statusIcons[g.status]} {g.status}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap gap-2 text-xs text-white/35">
                        <span className="font-mono">{g.grievanceId}</span>
                        <span>•</span><span>{g.category}</span>
                        <span>•</span><span>{new Date(g.createdAt).toLocaleDateString("en-IN")}</span>
                      </div>
                      {g.remarks && (
                        <p className="mt-2 text-xs text-white/45 bg-white/5 p-2 rounded-lg border border-white/8">
                          <span className="font-medium text-white/60">Remark:</span> {g.remarks}
                        </p>
                      )}
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
};

export default CitizenDashboard;
