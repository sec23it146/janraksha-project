import { useState, useEffect, useCallback } from "react";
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
  FileText, Loader2, RefreshCw, Sparkles, Clock, Star, Navigation, X
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const statusColors: Record<string, string> = {
  submitted:    "bg-blue-500/20 text-blue-300 border-blue-500/30",
  "in-progress":"bg-amber-500/20 text-amber-300 border-amber-500/30",
  resolved:     "bg-green-500/20 text-green-300 border-green-500/30",
  escalated:    "bg-red-500/20 text-red-300 border-red-500/30",
};
const statusIcons: Record<string, string> = {
  submitted: "📋", "in-progress": "⚙️", resolved: "✅", escalated: "🚨",
};

// ── Location State ─────────────────────────────────────────────────────────
interface LocationState {
  lat: number;
  lng: number;
  address: string;
  status: "idle" | "fetching" | "success" | "error" | "denied";
}

// ── Category Priority Cap (mirrors backend logic) ──────────────────────────
const CATEGORY_MAX_PRIORITY: Record<string, "HIGH" | "MEDIUM" | "LOW"> = {
  "Water": "HIGH",
  "Sanitation": "MEDIUM",
  "Roads": "HIGH",
  "Health": "HIGH",
  "Agriculture": "MEDIUM",
  "Food & Ration": "MEDIUM",
  "Housing": "MEDIUM",
  "Street Light": "MEDIUM",
  "Others": "LOW",
};

// ── Main Dashboard ─────────────────────────────────────────────────────────
const CitizenDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [view, setView] = useState<"dashboard" | "submit" | "result" | "track">("dashboard");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [result, setResult] = useState<any>(null);
  const [grievances, setGrievances] = useState<any[]>([]);
  const [loadingSubmit, setLoadingSubmit] = useState(false);
  const [loadingList, setLoadingList] = useState(false);
  const [error, setError] = useState("");

  // Location state
  const [location, setLocation] = useState<LocationState>({
    lat: 28.6139, lng: 77.209,
    address: "New Delhi, India",
    status: "idle",
  });
  const [showLocationPrompt, setShowLocationPrompt] = useState(false);
  const [locationDismissed, setLocationDismissed] = useState(false);

  useEffect(() => { if (!user) navigate("/login/citizen"); }, [user]);

  // ── Auto-trigger location on mount ────────────────────────────────────────
  useEffect(() => {
    if (locationDismissed) return;
    if (!navigator.geolocation) return;

    // Check if already granted
    navigator.permissions?.query({ name: "geolocation" }).then((perm) => {
      if (perm.state === "granted") {
        fetchLocation();
      } else if (perm.state === "prompt") {
        setShowLocationPrompt(true);
      }
      // if denied, show prompt with manual option
      else {
        setShowLocationPrompt(true);
        setLocation(prev => ({ ...prev, status: "denied" }));
      }
    }).catch(() => {
      // permissions API not supported, show prompt
      setShowLocationPrompt(true);
    });
  }, []);

  const fetchLocation = useCallback(() => {
    setLocation(prev => ({ ...prev, status: "fetching" }));
    setShowLocationPrompt(false);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude: lat, longitude: lng } = pos.coords;
        // Reverse geocode using a free endpoint
        let address = `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`
          );
          if (res.ok) {
            const d = await res.json();
            address = d.display_name?.split(",").slice(0, 3).join(", ") || address;
          }
        } catch {}
        setLocation({ lat, lng, address, status: "success" });
      },
      (err) => {
        setLocation(prev => ({ ...prev, status: "error" }));
        setShowLocationPrompt(true);
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  }, []);

  const dismissLocation = () => {
    setShowLocationPrompt(false);
    setLocationDismissed(true);
  };

  const loadGrievances = async () => {
    setLoadingList(true);
    try {
      const data = await grievanceAPI.list();
      setGrievances(data.grievances || []);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => { if (view === "track") loadGrievances(); }, [view]);

  const handleSubmit = async () => {
    if (!title || !description) return;
    setLoadingSubmit(true); setError("");
    try {
      const data = await grievanceAPI.submit({
        title, description,
        category: category || undefined,
        location: { lat: location.lat, lng: location.lng, address: location.address },
      });
      setResult(data.grievance); setView("result");
    } catch (e: any) {
      setError(e.message || "Failed to submit.");
    } finally {
      setLoadingSubmit(false);
    }
  };

  if (!user) return null;

  const inputCls = "mt-1.5 border-white/25 text-white placeholder:text-white/40 focus:border-[#f97316]/70 focus-visible:ring-[#f97316]/30 bg-white/10 focus:bg-white/15 transition-colors";
  const textareaCls = `${inputCls} min-h-[130px] resize-none`;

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
              <p className="text-[9px] text-white/50 uppercase tracking-widest -mt-0.5">Citizen Portal</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 border border-white/15">
              <div className="w-7 h-7 rounded-full bg-[#f97316]/20 border border-[#f97316]/40 flex items-center justify-center">
                <span className="text-[#f97316] text-xs font-bold">{user.name[0]}</span>
              </div>
              <span className="text-sm text-white/80">{user.name}</span>
            </div>
            <Button size="sm" variant="ghost" className="text-white/60 hover:text-white hover:bg-white/10"
              onClick={() => { logout(); navigate("/"); }}>
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* ── Location Prompt Modal (like the image) ── */}
      <AnimatePresence>
        {showLocationPrompt && (
          <motion.div
            key="location-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}
          >
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 60, opacity: 0 }}
              className="w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl"
              style={{ background: "linear-gradient(160deg, #e8f4fc 0%, #f0f8ff 100%)" }}
            >
              {/* Sky illustration area */}
              <div className="relative h-44 flex items-center justify-center overflow-hidden"
                style={{ background: "linear-gradient(180deg, #b8d9f0 0%, #d4ecff 100%)" }}>
                {/* Clouds */}
                <div className="absolute top-4 left-6 w-20 h-8 bg-white/80 rounded-full blur-sm" />
                <div className="absolute top-6 left-10 w-14 h-6 bg-white/90 rounded-full" />
                <div className="absolute top-3 right-8 w-16 h-7 bg-white/80 rounded-full blur-sm" />
                <div className="absolute top-5 right-12 w-12 h-5 bg-white/90 rounded-full" />
                {/* Pin */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-16 h-20 relative">
                    <div className="w-16 h-16 rounded-full rounded-bl-none rotate-[225deg] flex items-center justify-center shadow-xl"
                      style={{ background: "linear-gradient(135deg, #e91e63, #c2185b)" }}>
                      <div className="rotate-[-225deg] w-7 h-7 bg-white rounded-full opacity-80" />
                    </div>
                  </div>
                  {/* Shadow */}
                  <div className="w-10 h-2 bg-black/20 rounded-full blur-sm mt-1" />
                </div>
              </div>

              <div className="p-6">
                <button onClick={dismissLocation}
                  className="absolute top-4 right-4 w-7 h-7 rounded-full bg-black/10 flex items-center justify-center text-gray-600 hover:bg-black/20">
                  <X className="w-4 h-4" />
                </button>
                <h2 className="text-xl font-bold text-gray-900 text-center mb-1">
                  {location.status === "denied" ? "Location Access Denied" : "Your device location is off"}
                </h2>
                <p className="text-sm text-gray-500 text-center mb-5">
                  Enabling location helps us reach you quickly with accurate delivery
                </p>

                {/* Use Current Location row */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-3 overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-3.5 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                      <Navigation className="w-5 h-5 text-[#e91e63]" />
                      <span className="font-semibold text-gray-800">Use my Current Location</span>
                    </div>
                    <button
                      onClick={fetchLocation}
                      disabled={location.status === "fetching"}
                      className="px-4 py-2 rounded-xl font-bold text-white text-sm shadow-md transition-all active:scale-95"
                      style={{ background: "linear-gradient(135deg, #e91e63, #c2185b)" }}
                    >
                      {location.status === "fetching" ? (
                        <span className="flex items-center gap-1"><Loader2 className="w-3 h-3 animate-spin" /> Getting...</span>
                      ) : "Enable"}
                    </button>
                  </div>
                  {/* Request from friend row */}
                  <button
                    onClick={dismissLocation}
                    className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-gray-50 transition-colors text-left"
                  >
                    <div className="flex items-center gap-3">
                      {/* WhatsApp icon */}
                      <div className="w-5 h-5 rounded-full bg-[#25D366] flex items-center justify-center">
                        <svg viewBox="0 0 24 24" className="w-3 h-3 fill-white">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                        </svg>
                      </div>
                      <span className="font-semibold text-gray-800">Request address from friend</span>
                    </div>
                    <span className="text-gray-400 text-lg">›</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container py-8 max-w-3xl">
        <AnimatePresence mode="wait">

          {/* ── DASHBOARD ── */}
          {view === "dashboard" && (
            <motion.div key="dashboard" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} className="space-y-6">
              <div className="bg-white/8 backdrop-blur-sm rounded-2xl border border-white/15 p-6">
                <div className="flex items-center gap-3 mb-1">
                  <Sparkles className="w-5 h-5 text-[#f97316]" />
                  <h1 className="text-xl font-bold text-white">Welcome back, {user.name.split(" ")[0]}!</h1>
                </div>
                <p className="text-white/60 text-sm ml-8">Your grievances are protected and tracked by AI</p>
              </div>

              {/* Location status bar */}
              {location.status === "success" && (
                <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-green-500/10 border border-green-500/25 text-green-300 text-sm">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span className="truncate">📍 Location detected: {location.address}</span>
                </motion.div>
              )}
              {location.status === "fetching" && (
                <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-300 text-sm">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Detecting your location...</span>
                </div>
              )}

              <div className="grid gap-4 md:grid-cols-2">
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  onClick={() => setView("submit")}
                  className="group p-6 rounded-2xl border border-white/15 bg-white/8 hover:bg-[#f97316]/10 hover:border-[#f97316]/40 transition-all duration-300 text-left backdrop-blur-sm">
                  <div className="w-12 h-12 rounded-xl bg-[#f97316]/20 border border-[#f97316]/30 flex items-center justify-center mb-4 group-hover:bg-[#f97316]/30 transition-colors">
                    <Send className="w-6 h-6 text-[#f97316]" />
                  </div>
                  <h3 className="font-bold text-white mb-1">File New Grievance</h3>
                  <p className="text-sm text-white/60">AI-powered grievance submission</p>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-xs text-[#f97316]/80 flex items-center gap-1"><Brain className="w-3 h-3" /> AI Analysis</span>
                  </div>
                </motion.button>
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  onClick={() => setView("track")}
                  className="group p-6 rounded-2xl border border-white/15 bg-white/8 hover:bg-blue-500/10 hover:border-blue-500/30 transition-all duration-300 text-left backdrop-blur-sm">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center mb-4 group-hover:bg-blue-500/30 transition-colors">
                    <FileText className="w-6 h-6 text-blue-300" />
                  </div>
                  <h3 className="font-bold text-white mb-1">Track Complaints</h3>
                  <p className="text-sm text-white/60">View real-time status of your grievances</p>
                  <div className="mt-3 flex items-center gap-1">
                    <span className="text-xs text-blue-300/80 flex items-center gap-1"><Clock className="w-3 h-3" /> Real-time updates</span>
                  </div>
                </motion.button>
              </div>
              <div className="p-5 rounded-2xl border border-[#f97316]/25 bg-[#f97316]/8 backdrop-blur-sm">
                <div className="flex items-center gap-2 mb-3">
                  <Star className="w-4 h-4 text-[#f97316]" />
                  <h3 className="font-semibold text-white text-sm">AI-Powered Scheme Recommendations</h3>
                </div>
                <p className="text-xs text-white/60 mb-3">Based on your grievance type, our AI suggests relevant government schemes.</p>
                <div className="flex flex-wrap gap-2">
                  {["PM-KISAN", "Ayushman Bharat", "PMAY", "Jal Jeevan Mission", "NFSA"].map(s => (
                    <span key={s} className="px-3 py-1 rounded-full text-xs bg-[#f97316]/20 border border-[#f97316]/25 text-[#f97316]">{s}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* ── SUBMIT ── */}
          {view === "submit" && (
            <motion.div key="submit" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <button onClick={() => setView("dashboard")} className="flex items-center gap-2 text-white/60 hover:text-white mb-6 text-sm transition-colors">
                <ArrowLeft className="w-4 h-4" /> Back to Dashboard
              </button>
              <h2 className="text-2xl font-bold text-white mb-6">File a Grievance</h2>
              {error && <div className="mb-4 p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-sm text-red-300">{error}</div>}

              <div className="space-y-5 bg-white/8 backdrop-blur-sm rounded-2xl border border-white/15 p-6">
                {/* Title */}
                <div>
                  <Label className="text-white/80 text-sm font-medium">Complaint Title</Label>
                  <Input className={inputCls}
                    placeholder="Brief title of your complaint" value={title} onChange={e => setTitle(e.target.value)} />
                </div>

                {/* Description */}
                <div>
                  <Label className="text-white/80 text-sm font-medium mb-1.5 block">Description</Label>
                  <Textarea
                    className={textareaCls}
                    placeholder="Describe your grievance in detail…"
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                  />
                </div>

                {/* Category */}
                <div>
                  <Label className="text-white/80 text-sm font-medium">Category <span className="text-white/45 font-normal">(Optional — AI will auto-detect)</span></Label>
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger className="mt-1.5 bg-white/10 border-white/25 text-white focus:ring-[#f97316]/30 focus:border-[#f97316]/60 hover:bg-white/15 transition-colors">
                      <SelectValue placeholder="Let AI decide or select manually" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1a3a5c] border-white/20">
                      {CATEGORIES.map(c => (
                        <SelectItem key={c} value={c} className="text-white focus:bg-white/15 focus:text-white">
                          {c}
                          {CATEGORY_MAX_PRIORITY[c] && (
                            <span className={`ml-2 text-xs opacity-70 ${
                              CATEGORY_MAX_PRIORITY[c] === "HIGH" ? "text-red-300" :
                              CATEGORY_MAX_PRIORITY[c] === "MEDIUM" ? "text-amber-300" : "text-green-300"
                            }`}>
                              (max {CATEGORY_MAX_PRIORITY[c]})
                            </span>
                          )}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {category && CATEGORY_MAX_PRIORITY[category] !== "HIGH" && (
                    <p className="mt-1.5 text-xs text-amber-300/80 flex items-center gap-1">
                      ⚠️ This category's max priority is <strong>{CATEGORY_MAX_PRIORITY[category]}</strong> — priority will be capped regardless of description urgency.
                    </p>
                  )}
                </div>

                {/* Location */}
                <div>
                  <Label className="text-white/80 text-sm font-medium">Location</Label>
                  <div className="mt-1.5 flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white/8 border border-white/20">
                    <MapPin className={`w-4 h-4 shrink-0 ${location.status === "success" ? "text-green-400" : "text-[#f97316]"}`} />
                    <span className={`text-sm flex-1 ${location.status === "success" ? "text-green-300" : "text-white/60"}`}>
                      {location.status === "fetching" ? "Detecting location..." :
                       location.status === "success" ? location.address :
                       "New Delhi, India (default)"}
                    </span>
                    {location.status !== "fetching" && location.status !== "success" && (
                      <button onClick={() => setShowLocationPrompt(true)}
                        className="text-xs text-[#f97316] hover:text-[#f97316]/80 underline shrink-0">
                        Use GPS
                      </button>
                    )}
                    {location.status === "fetching" && <Loader2 className="w-3 h-3 animate-spin text-amber-300 shrink-0" />}
                  </div>
                </div>

                <Button className="w-full bg-[#f97316] hover:bg-[#ea580c] active:bg-[#dc6002] text-white font-semibold rounded-xl shadow-lg shadow-orange-500/25 transition-colors"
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
              <div className="bg-white/8 backdrop-blur-sm rounded-2xl border border-green-500/25 p-6 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-green-500/20 border border-green-500/30 flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7 text-green-400" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">Grievance Submitted!</h2>
                    <p className="text-sm text-white/60 font-mono">ID: {result.grievanceId}</p>
                  </div>
                </div>
                <div className="grid gap-2 text-sm">
                  {[
                    { label: "AI Category",   value: result.category },
                    { label: "Department",    value: result.department },
                    { label: "AI Confidence", value: `${((result.aiConfidence || 0) * 100).toFixed(0)}%` },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between p-3 bg-white/8 rounded-xl border border-white/12">
                      <span className="text-white/60">{label}</span>
                      <span className="font-semibold text-white">{value}</span>
                    </div>
                  ))}
                  <div className="flex justify-between p-3 bg-white/8 rounded-xl border border-white/12">
                    <span className="text-white/60">Priority</span>
                    <span className={`font-bold ${
                      result.priority === "HIGH" ? "text-red-400" :
                      result.priority === "MEDIUM" ? "text-amber-400" : "text-green-400"
                    }`}>
                      {result.priority}
                    </span>
                  </div>
                </div>
                {result.scheme && (
                  <div className="p-4 rounded-xl border border-[#f97316]/30 bg-[#f97316]/10">
                    <h3 className="font-semibold text-white mb-2 flex items-center gap-2">
                      <Star className="w-4 h-4 text-[#f97316]" /> Recommended Scheme
                    </h3>
                    <p className="font-bold text-[#f97316]">{result.scheme.name}</p>
                    <p className="text-sm text-white/60 mt-1">{result.scheme.description}</p>
                    <a href={result.scheme.applyLink} target="_blank" rel="noopener noreferrer"
                      className="text-xs text-[#f97316] hover:underline mt-2 inline-block">Apply here →</a>
                  </div>
                )}
                <div className="flex gap-3">
                  <Button variant="outline" className="flex-1 border-white/20 text-white hover:text-white hover:bg-white/10 bg-white/5"
                    onClick={() => setView("track")}>View My Complaints</Button>
                  <Button variant="outline" className="flex-1 border-white/20 text-white hover:text-white hover:bg-white/10 bg-white/5"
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
                <button onClick={() => setView("dashboard")} className="flex items-center gap-2 text-white/60 hover:text-white text-sm transition-colors">
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <Button size="sm" variant="ghost" className="text-white/60 hover:text-white hover:bg-white/10"
                  onClick={loadGrievances} disabled={loadingList}>
                  <RefreshCw className={`w-4 h-4 mr-1 ${loadingList ? "animate-spin" : ""}`} /> Refresh
                </Button>
              </div>
              <h2 className="text-2xl font-bold text-white mb-6">My Complaints</h2>
              {loadingList ? (
                <div className="flex justify-center py-16"><Loader2 className="w-7 h-7 animate-spin text-white/40" /></div>
              ) : grievances.length === 0 ? (
                <div className="text-center py-16 bg-white/8 rounded-2xl border border-white/15">
                  <FileText className="w-12 h-12 mx-auto mb-3 text-white/30" />
                  <p className="text-white/50">No grievances filed yet.</p>
                  <Button className="mt-4 bg-[#f97316] hover:bg-[#ea580c] text-white" onClick={() => setView("submit")}>File First Grievance</Button>
                </div>
              ) : (
                <div className="space-y-3">
                  {grievances.map((g: any) => (
                    <motion.div key={g._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                      className="bg-white/8 backdrop-blur-sm rounded-xl border border-white/15 p-4 hover:border-white/25 transition-colors">
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <h3 className="font-semibold text-white text-sm">{g.title}</h3>
                        <Badge variant="outline" className={`text-xs shrink-0 ${statusColors[g.status]}`}>
                          {statusIcons[g.status]} {g.status}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap gap-2 text-xs text-white/50">
                        <span className="font-mono text-white/40">{g.grievanceId}</span>
                        <span>•</span><span>{g.category}</span>
                        <span>•</span><span>{new Date(g.createdAt).toLocaleDateString("en-IN")}</span>
                      </div>
                      {g.remarks && (
                        <p className="mt-2 text-xs text-white/55 bg-white/8 p-2 rounded-lg border border-white/12">
                          <span className="font-medium text-white/70">Remark:</span> {g.remarks}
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
