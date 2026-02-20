import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import { statsAPI, grievanceAPI } from "@/lib/api";
import { Shield, LogOut, TrendingUp, Users, AlertTriangle, CheckCircle2, MapPin, Loader2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import { motion } from "framer-motion";
import GrievanceMap from "@/components/GrievanceMap";

const PIE_COLORS = ["#e67e22", "#1a365d", "#2d8659", "#e74c3c", "#3498db", "#9b59b6", "#1abc9c", "#95a5a6"];

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [overview, setOverview] = useState<any>(null);
  const [deptStats, setDeptStats] = useState<any[]>([]);
  const [catStats, setCatStats] = useState<any[]>([]);
  const [weeklyTrends, setWeeklyTrends] = useState<any[]>([]);
  const [grievances, setGrievances] = useState<any[]>([]);
  const [mapGrievances, setMapGrievances] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { if (!user) navigate("/login/admin"); }, [user]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [ov, dept, cat, trends, gList, mapData] = await Promise.all([
        statsAPI.overview(),
        statsAPI.byDepartment(),
        statsAPI.byCategory(),
        statsAPI.weeklyTrends(),
        grievanceAPI.list({ limit: 10 } as any),
        statsAPI.map(),
      ]);
      setOverview(ov);
      setDeptStats(dept.departments || []);
      setCatStats(cat.categories || []);
      setWeeklyTrends(trends.trends || []);
      setGrievances(gList.grievances || []);
      // Map needs lat/lng format compatible with GrievanceMap component
      setMapGrievances(mapData.grievances || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  if (!user) return null;

  const statCards = overview ? [
    { label: "Total Complaints", value: overview.totalComplaints?.toLocaleString() || "0", icon: TrendingUp, color: "text-primary" },
    { label: "Resolved", value: overview.resolvedComplaints?.toLocaleString() || "0", icon: CheckCircle2, color: "text-success" },
    { label: "Pending", value: overview.pendingComplaints?.toLocaleString() || "0", icon: Users, color: "text-saffron" },
    { label: "Escalated", value: overview.escalated?.toLocaleString() || "0", icon: AlertTriangle, color: "text-destructive" },
  ] : [];

  const statusColors: Record<string, string> = {
    submitted: "bg-info/10 text-info",
    "in-progress": "bg-warning/10 text-warning",
    resolved: "bg-success/10 text-success",
    escalated: "bg-destructive/10 text-destructive",
  };

  return (
    <div className="min-h-screen" style={{background:"linear-gradient(135deg,#06140a 0%,#0a1f12 50%,#06140a 100%)"}}>
      <header className="bg-[#040e08]/90 backdrop-blur-sm border-b border-emerald-500/20 sticky top-0 z-40">
        <div className="h-0.5 bg-gradient-to-r from-[#065f46] via-[#10b981] to-[#065f46]" />
        <div className="container flex items-center justify-between py-3.5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#065f46] to-[#10b981] flex items-center justify-center shadow-lg shadow-emerald-500/40">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-black text-white text-lg" style={{fontFamily:"'Trebuchet MS',sans-serif",letterSpacing:"0.12em"}}>
                JAN<span className="text-[#10b981]">RAKSHA</span>
              </span>
              <p className="text-[9px] text-emerald-400/60 uppercase tracking-widest -mt-0.5">Admin Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
              <div className="w-7 h-7 rounded-full bg-emerald-500/25 border border-emerald-500/40 flex items-center justify-center">
                <span className="text-emerald-400 text-xs font-bold">{user.name[0]}</span>
              </div>
              <span className="text-sm text-white/70">{user.name}</span>
            </div>
            <Button size="sm" variant="ghost" className="text-white/50 hover:text-white hover:bg-white/8 border border-white/10" onClick={fetchData} disabled={loading}>
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </Button>
            <Button size="sm" variant="ghost" className="text-white/50 hover:text-white hover:bg-white/8" onClick={() => { logout(); navigate("/"); }}>
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container py-8 space-y-8">
        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="w-10 h-10 animate-spin text-muted-foreground" /></div>
        ) : (
          <>
            {/* Stat Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {statCards.map((s, i) => (
                <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-card rounded-xl border border-border p-5">
                  <s.icon className={`w-6 h-6 ${s.color} mb-2`} />
                  <div className="text-2xl font-heading font-bold text-foreground">{s.value}</div>
                  <div className="text-sm text-muted-foreground">{s.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Extra stats row */}
            {overview && (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-card rounded-xl border border-border p-4 text-center">
                  <div className="text-xl font-bold text-foreground">{overview.avgResolutionDays}d</div>
                  <div className="text-xs text-muted-foreground">Avg Resolution Time</div>
                </div>
                <div className="bg-card rounded-xl border border-border p-4 text-center">
                  <div className="text-xl font-bold text-foreground">{overview.citizenSatisfaction}%</div>
                  <div className="text-xs text-muted-foreground">Resolution Rate</div>
                </div>
                <div className="bg-card rounded-xl border border-border p-4 text-center">
                  <div className="text-xl font-bold text-foreground">{overview.citizens || 0}</div>
                  <div className="text-xs text-muted-foreground">Registered Citizens</div>
                </div>
                <div className="bg-card rounded-xl border border-border p-4 text-center">
                  <div className="text-xl font-bold text-foreground">{overview.officers || 0}</div>
                  <div className="text-xs text-muted-foreground">Active Officers</div>
                </div>
              </div>
            )}

            {/* Charts Row */}
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="bg-card rounded-xl border border-border p-6">
                <h3 className="font-heading font-semibold text-foreground mb-4">Department-wise Complaints</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={deptStats}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="complaints" fill="hsl(220 65% 18%)" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="resolved" fill="hsl(28 90% 52%)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-card rounded-xl border border-border p-6">
                <h3 className="font-heading font-semibold text-foreground mb-4">Category Distribution</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie data={catStats} cx="50%" cy="50%" outerRadius={100} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                      {catStats.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Weekly Trend + Map */}
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="bg-card rounded-xl border border-border p-6">
                <h3 className="font-heading font-semibold text-foreground mb-4">Weekly Trends</h3>
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={weeklyTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="week" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Line type="monotone" dataKey="submitted" stroke="hsl(220 65% 18%)" strokeWidth={2} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="resolved" stroke="hsl(28 90% 52%)" strokeWidth={2} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-card rounded-xl border border-border p-6">
                <h3 className="font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-saffron" /> Complaint Heatmap
                </h3>
                <div className="h-[280px] rounded-lg overflow-hidden">
                  <GrievanceMap grievances={mapGrievances.length > 0 ? mapGrievances : grievances} />
                </div>
              </div>
            </div>

            {/* Recent complaints table */}
            <div className="bg-card rounded-xl border border-border p-6">
              <h3 className="font-heading font-semibold text-foreground mb-4">Recent Complaints</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-2 text-muted-foreground font-medium">ID</th>
                      <th className="text-left py-3 px-2 text-muted-foreground font-medium">Title</th>
                      <th className="text-left py-3 px-2 text-muted-foreground font-medium">Category</th>
                      <th className="text-left py-3 px-2 text-muted-foreground font-medium">Priority</th>
                      <th className="text-left py-3 px-2 text-muted-foreground font-medium">Status</th>
                      <th className="text-left py-3 px-2 text-muted-foreground font-medium">Location</th>
                    </tr>
                  </thead>
                  <tbody>
                    {grievances.map((g: any) => (
                      <tr key={g._id} className="border-b border-border/50 hover:bg-muted/50">
                        <td className="py-3 px-2 font-mono text-xs">{g.grievanceId}</td>
                        <td className="py-3 px-2 font-medium text-foreground max-w-[180px] truncate">{g.title}</td>
                        <td className="py-3 px-2">{g.category}</td>
                        <td className="py-3 px-2">
                          <Badge className={`text-xs ${g.priority === "HIGH" ? "bg-destructive/10 text-destructive" : g.priority === "MEDIUM" ? "bg-warning/10 text-warning" : "bg-success/10 text-success"}`}>
                            {g.priority}
                          </Badge>
                        </td>
                        <td className="py-3 px-2">
                          <Badge variant="outline" className={`text-xs ${statusColors[g.status]}`}>{g.status}</Badge>
                        </td>
                        <td className="py-3 px-2 text-muted-foreground text-xs">{g.location?.address}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {grievances.length === 0 && (
                  <p className="text-center py-8 text-muted-foreground">No grievances yet. Run seed script to add sample data.</p>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
