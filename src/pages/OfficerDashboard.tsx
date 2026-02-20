import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import { grievanceAPI } from "@/lib/api";
import { Shield, LogOut, CheckCircle2, Clock, AlertTriangle, MessageSquare, Loader2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion } from "framer-motion";

const statusColors: Record<string, string> = {
  submitted: "bg-info/10 text-info border-info/20",
  "in-progress": "bg-warning/10 text-warning border-warning/20",
  resolved: "bg-success/10 text-success border-success/20",
  escalated: "bg-destructive/10 text-destructive border-destructive/20",
};

const priorityColors: Record<string, string> = {
  HIGH: "bg-destructive/10 text-destructive",
  MEDIUM: "bg-warning/10 text-warning",
  LOW: "bg-success/10 text-success",
};

const OfficerDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [grievances, setGrievances] = useState<any[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [remark, setRemark] = useState("");
  const [newStatus, setNewStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!user) navigate("/login/officer");
  }, [user]);

  const fetchGrievances = useCallback(async () => {
    setLoading(true);
    try {
      const data = await grievanceAPI.list();
      setGrievances(data.grievances || []);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchGrievances(); }, [fetchGrievances]);

  const selected = grievances.find(g => g._id === selectedId);

  const handleUpdate = async () => {
    if (!selectedId || !newStatus) return;
    setUpdating(true); setError(""); setSuccess("");
    try {
      const data = await grievanceAPI.updateStatus(selectedId, newStatus, remark);
      setGrievances(prev => prev.map(g => g._id === selectedId ? data.grievance : g));
      setSuccess("Status updated successfully!");
      setRemark(""); setNewStatus("");
    } catch (e: any) {
      setError(e.message || "Update failed.");
    } finally {
      setUpdating(false);
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen" style={{background:"linear-gradient(135deg,#0a1628 0%,#0d1f3c 50%,#0a1628 100%)"}}>
      <header className="bg-[#071020]/90 backdrop-blur-sm border-b border-blue-500/20 sticky top-0 z-40">
        <div className="h-0.5 bg-gradient-to-r from-[#1e40af] via-[#3b82f6] to-[#1e40af]" />
        <div className="container flex items-center justify-between py-3.5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1e40af] to-[#3b82f6] flex items-center justify-center shadow-lg shadow-blue-500/40">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-black text-white text-lg" style={{fontFamily:"'Trebuchet MS',sans-serif",letterSpacing:"0.12em"}}>
                JAN<span className="text-[#3b82f6]">RAKSHA</span>
              </span>
              <p className="text-[9px] text-blue-400/60 uppercase tracking-widest -mt-0.5">Officer Portal</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20">
              <div className="w-7 h-7 rounded-full bg-blue-500/25 border border-blue-500/40 flex items-center justify-center">
                <span className="text-blue-400 text-xs font-bold">{user.name[0]}</span>
              </div>
              <span className="text-sm text-white/70">{user.name}</span>
              {user.department && <span className="text-xs text-blue-400/60 border-l border-white/10 pl-2">{user.department}</span>}
            </div>
            <Button size="sm" variant="ghost" className="text-white/50 hover:text-white hover:bg-white/8" onClick={() => { logout(); navigate("/"); }}>
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-heading font-bold text-foreground">Department Complaints</h1>
          <Button size="sm" variant="outline" onClick={fetchGrievances} disabled={loading}>
            <RefreshCw className={`w-4 h-4 mr-1 ${loading ? "animate-spin" : ""}`} /> Refresh
          </Button>
        </div>

        {error && <div className="mb-4 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-sm text-destructive">{error}</div>}
        {success && <div className="mb-4 p-3 rounded-lg bg-success/10 border border-success/20 text-sm text-success">{success}</div>}

        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-muted-foreground" /></div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1 space-y-3">
              {grievances.length === 0 ? (
                <p className="text-muted-foreground text-sm text-center py-8">No complaints assigned.</p>
              ) : grievances.map(g => (
                <motion.button
                  key={g._id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onClick={() => { setSelectedId(g._id); setError(""); setSuccess(""); }}
                  className={`w-full text-left p-4 rounded-xl border transition-all ${selectedId === g._id ? "border-saffron bg-saffron/5" : "border-border bg-card hover:border-saffron/30"}`}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="text-sm font-semibold text-foreground line-clamp-1">{g.title}</span>
                    <Badge className={`text-xs shrink-0 ${priorityColors[g.priority]}`}>{g.priority}</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={`text-xs ${statusColors[g.status]}`}>{g.status}</Badge>
                    <span className="text-xs text-muted-foreground">{g.grievanceId}</span>
                  </div>
                </motion.button>
              ))}
            </div>

            <div className="lg:col-span-2">
              {selected ? (
                <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="bg-card rounded-xl border border-border p-6 space-y-5">
                  <div>
                    <h2 className="text-xl font-heading font-bold text-foreground">{selected.title}</h2>
                    <p className="text-sm text-muted-foreground mt-1">{selected.grievanceId} • Filed by {selected.citizenName}</p>
                  </div>
                  <p className="text-foreground">{selected.description}</p>

                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="p-3 bg-muted rounded-lg"><span className="text-muted-foreground">Category:</span> <span className="font-semibold ml-1">{selected.category}</span></div>
                    <div className="p-3 bg-muted rounded-lg"><span className="text-muted-foreground">Location:</span> <span className="font-semibold ml-1">{selected.location?.address}</span></div>
                    <div className="p-3 bg-muted rounded-lg flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Filed:</span>
                      <span className="font-semibold">{new Date(selected.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div className="p-3 bg-muted rounded-lg flex items-center gap-2">
                      {selected.priority === "HIGH" ? <AlertTriangle className="w-4 h-4 text-destructive" /> : <CheckCircle2 className="w-4 h-4 text-success" />}
                      <span className={`font-bold ${selected.priority === "HIGH" ? "text-destructive" : "text-success"}`}>{selected.priority} Priority</span>
                    </div>
                  </div>

                  {selected.remarks && (
                    <div className="p-3 bg-muted rounded-lg text-sm">
                      <span className="text-muted-foreground font-medium">Current Remarks: </span>{selected.remarks}
                    </div>
                  )}

                  <div className="border-t border-border pt-5 space-y-3">
                    <h3 className="font-heading font-semibold text-foreground flex items-center gap-2"><MessageSquare className="w-4 h-4" /> Update Status</h3>
                    <Select value={newStatus} onValueChange={setNewStatus}>
                      <SelectTrigger><SelectValue placeholder="Change status" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="in-progress">In Progress</SelectItem>
                        <SelectItem value="resolved">Resolved</SelectItem>
                        <SelectItem value="escalated">Escalate</SelectItem>
                      </SelectContent>
                    </Select>
                    <Textarea placeholder="Add remarks..." value={remark} onChange={e => setRemark(e.target.value)} />
                    <Button className="bg-saffron text-saffron-foreground hover:bg-saffron/90" onClick={handleUpdate} disabled={updating || !newStatus}>
                      {updating ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                      Update
                    </Button>
                  </div>
                </motion.div>
              ) : (
                <div className="bg-card rounded-xl border border-border p-12 text-center text-muted-foreground">
                  Select a complaint to view details
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OfficerDashboard;
