import { useState, useEffect } from "react";
import { useAdminLogin, useGetAdminStats, useListSubmissions, useUpdateSubmission, setAuthTokenGetter } from "@workspace/api-client-react";
import { ParticleBackground } from "@/components/ParticleBackground";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Lock, LayoutDashboard, Users, LogOut, ArrowUpRight, Search, Menu, X, FileText, Radio } from "lucide-react";
import { toast } from "sonner";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import CvBuilder from "./admin/CvBuilder";
import SocialManager from "./admin/SocialManager";

function AdminLogin({ onLogin }: { onLogin: (token: string) => void }) {
  const [password, setPassword] = useState("");
  const loginMutation = useAdminLogin();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await loginMutation.mutateAsync({ data: { password } });
      if (res.success) {
        onLogin(res.token);
      }
    } catch {
      toast.error("Invalid password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative bg-background">
      <ParticleBackground />
      <div className="relative z-10 glass-panel p-8 rounded-3xl w-full max-w-md mx-4">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-4 border border-primary/30">
            <Lock className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-2xl font-bold font-display">Admin Portal</h2>
          <p className="text-sm text-muted-foreground">Authorized access only</p>
        </div>
        
        <form onSubmit={handleLogin} className="space-y-4">
          <Input 
            type="password" 
            placeholder="Enter admin password" 
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="h-12"
          />
          <Button type="submit" className="w-full" variant="glow" disabled={loginMutation.isPending}>
            {loginMutation.isPending ? "Verifying..." : "Access Dashboard"}
          </Button>
        </form>
        <p className="text-center text-xs text-muted-foreground mt-6">
          Default password: <span className="text-primary font-mono">auwal-admin-2026</span>
        </p>
      </div>
    </div>
  );
}

function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { data: stats, isLoading: statsLoading } = useGetAdminStats();
  const { data: submissions, isLoading: subsLoading, refetch } = useListSubmissions();
  const updateStatusMutation = useUpdateSubmission();
  const [proposalView, setProposalView] = useState<string | null>(null);

  const handleStatusChange = async (id: number, newStatus: any) => {
    try {
      await updateStatusMutation.mutateAsync({ id, data: { status: newStatus } });
      toast.success("Status updated");
      refetch();
    } catch {
      toast.error("Failed to update status");
    }
  };

  const COLORS = ['#00ffcc', '#00c2ff', '#7b2fff', '#ff2cf7'];

  const navItems = [
    { id: 'overview',   icon: <LayoutDashboard className="w-4 h-4" />, label: 'Overview' },
    { id: 'requests',   icon: <Users className="w-4 h-4" />,           label: 'Client Requests' },
    { id: 'cv-builder', icon: <FileText className="w-4 h-4" />,        label: 'CV Builder' },
    { id: 'social',     icon: <Radio className="w-4 h-4" />,           label: 'Social AI' },
  ];

  const tabTitle: Record<string, string> = {
    overview:   "Overview",
    requests:   "Client Requests",
    "cv-builder": "CV Builder",
    social:     "AI Social Media Command Center",
  };

  return (
    <div className="min-h-screen bg-background flex flex-col text-foreground relative">

      {/* Proposal Modal */}
      {proposalView && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={() => setProposalView(null)}>
          <div className="bg-card border border-white/10 rounded-2xl p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg text-primary">AI Generated Proposal</h3>
              <button onClick={() => setProposalView(null)} className="text-muted-foreground hover:text-foreground"><X className="w-5 h-5" /></button>
            </div>
            <pre className="text-sm text-muted-foreground whitespace-pre-wrap font-mono leading-relaxed">{proposalView}</pre>
          </div>
        </div>
      )}

      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-white/5 bg-card/50 shrink-0">
        <span className="font-display font-bold text-lg">
          Auwal<span className="text-primary">.Admin</span>
        </span>
        <div className="flex items-center gap-2">
          <button onClick={onLogout} className="text-muted-foreground hover:text-destructive p-2">
            <LogOut className="w-5 h-5" />
          </button>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-foreground p-2">
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-black/50" onClick={() => setSidebarOpen(false)}>
          <div className="w-64 h-full bg-card border-r border-white/5 p-4 flex flex-col" onClick={e => e.stopPropagation()}>
            <div className="p-2 mb-4 border-b border-white/5 pb-4">
              <span className="font-display font-bold text-xl">Auwal<span className="text-primary">.Admin</span></span>
            </div>
            <nav className="flex-1 space-y-2">
              {navItems.map(item => (
                <button key={item.id} onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === item.id ? 'bg-primary/10 text-primary border border-primary/20' : 'text-muted-foreground hover:bg-white/5'}`}>
                  {item.icon} {item.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      )}

      <div className="flex flex-1 overflow-hidden">
        {/* Desktop Sidebar */}
        <aside className="w-64 border-r border-white/5 bg-card/50 flex-col hidden md:flex shrink-0">
          <div className="p-6 border-b border-white/5">
            <span className="font-display font-bold text-xl tracking-tight">
              Auwal<span className="text-primary">.Admin</span>
            </span>
          </div>
          <nav className="p-4 flex-1 space-y-2">
            {navItems.map(item => (
              <button key={item.id} onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === item.id ? 'bg-primary/10 text-primary border border-primary/20' : 'text-muted-foreground hover:bg-white/5 hover:text-foreground'}`}>
                {item.icon} {item.label}
              </button>
            ))}
          </nav>
          <div className="p-4 border-t border-white/5">
            <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-hidden flex flex-col relative">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none z-0" />

          {/* Header (hidden for full-bleed tabs that manage their own layout) */}
          {activeTab !== "cv-builder" && activeTab !== "social" && (
            <div className="p-4 md:p-8 shrink-0 relative z-10">
              <h1 className="text-2xl md:text-3xl font-display font-bold">{tabTitle[activeTab]}</h1>
              <p className="text-muted-foreground text-sm">
                {activeTab === "overview" ? "Manage your incoming business requests." : "Review and update client project submissions."}
              </p>
            </div>
          )}

          <div className={`relative z-10 flex-1 overflow-hidden ${activeTab !== "cv-builder" && activeTab !== "social" ? "overflow-y-auto px-4 md:px-8 pb-24 md:pb-8" : ""}`}>
            {/* ── Overview ── */}
            {activeTab === 'overview' && (
              <div className="space-y-4 md:space-y-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                  {[
                    { label: "Total Requests", value: stats?.total || 0, color: "text-white" },
                    { label: "This Week",       value: stats?.thisWeek || 0, color: "text-primary" },
                    { label: "Pending Review",  value: stats?.pending || 0, color: "text-yellow-400" },
                    { label: "Completed",       value: stats?.completed || 0, color: "text-green-400" },
                  ].map((stat, i) => (
                    <div key={i} className="glass-panel p-4 md:p-6 rounded-2xl">
                      <p className="text-xs md:text-sm text-muted-foreground mb-1 md:mb-2">{stat.label}</p>
                      <p className={`text-2xl md:text-3xl font-display font-bold ${stat.color}`}>{statsLoading ? '-' : stat.value}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <div className="glass-panel p-4 md:p-6 rounded-2xl h-[250px] md:h-[300px] flex flex-col">
                    <h3 className="font-bold mb-4 text-sm md:text-base">Requests by Type</h3>
                    <div className="flex-1">
                      {stats?.byType && stats.byType.length > 0 ? (
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie data={stats.byType} dataKey="count" nameKey="label" cx="50%" cy="50%" innerRadius={50} outerRadius={70}>
                              {stats.byType.map((_, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                            </Pie>
                            <Tooltip contentStyle={{ backgroundColor: '#0a0f1e', borderColor: '#ffffff20', fontSize: '12px' }} />
                          </PieChart>
                        </ResponsiveContainer>
                      ) : (
                        <div className="h-full flex items-center justify-center text-muted-foreground text-sm">No data yet</div>
                      )}
                    </div>
                  </div>

                  <div className="glass-panel p-4 md:p-6 rounded-2xl flex flex-col">
                    <h3 className="font-bold mb-4 text-sm md:text-base">Recent Activity</h3>
                    <div className="space-y-3 flex-1 overflow-y-auto">
                      {stats?.recentActivity?.map(act => (
                        <div key={act.id} className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                          <div>
                            <p className="font-medium text-sm">{act.businessName}</p>
                            <p className="text-xs text-muted-foreground">{new Date(act.createdAt).toLocaleDateString()}</p>
                          </div>
                          <Badge variant="outline" className="text-xs">{act.status}</Badge>
                        </div>
                      ))}
                      {!stats?.recentActivity?.length && <p className="text-sm text-muted-foreground">No recent activity.</p>}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ── Client Requests ── */}
            {activeTab === 'requests' && (
              <div className="glass-panel rounded-2xl overflow-hidden">
                <div className="p-4 border-b border-white/5">
                  <div className="relative max-w-xs">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <Input placeholder="Search..." className="pl-9 bg-black/20 text-sm" />
                  </div>
                </div>

                {/* Mobile card view */}
                <div className="md:hidden divide-y divide-white/5">
                  {subsLoading ? (
                    <div className="p-8 text-center text-muted-foreground text-sm">Loading...</div>
                  ) : submissions?.length === 0 ? (
                    <div className="p-8 text-center text-muted-foreground text-sm">No submissions yet.</div>
                  ) : submissions?.map((sub) => (
                    <div key={sub.id} className="p-4 space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold text-sm">{sub.fullName}</p>
                          <p className="text-xs text-muted-foreground">{sub.email}</p>
                        </div>
                        <Badge variant="outline" className={`text-xs ${sub.status === 'new' ? 'text-cyan-400 border-cyan-400/30' : sub.status === 'in_review' ? 'text-yellow-400 border-yellow-400/30' : sub.status === 'contacted' ? 'text-blue-400 border-blue-400/30' : 'text-green-400 border-green-400/30'}`}>
                          {sub.status.replace('_', ' ')}
                        </Badge>
                      </div>
                      <div>
                        <p className="text-sm font-medium">{sub.businessName}</p>
                        <p className="text-xs text-muted-foreground">{sub.services.join(', ')}</p>
                      </div>
                      <div className="flex justify-between items-center gap-2">
                        <select
                          className="flex-1 bg-transparent border border-white/10 rounded px-2 py-1.5 text-xs outline-none text-foreground"
                          value={sub.status}
                          onChange={(e) => handleStatusChange(sub.id, e.target.value)}
                        >
                          <option value="new">New</option>
                          <option value="in_review">In Review</option>
                          <option value="contacted">Contacted</option>
                          <option value="completed">Completed</option>
                        </select>
                        {sub.aiProposal && (
                          <Button variant="ghost" size="sm" className="text-xs shrink-0" onClick={() => setProposalView(sub.aiProposal)}>
                            View AI <ArrowUpRight className="ml-1 w-3 h-3" />
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Desktop table */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="text-xs text-muted-foreground uppercase bg-white/5">
                      <tr>
                        <th className="px-6 py-4">Client</th>
                        <th className="px-6 py-4">Project</th>
                        <th className="px-6 py-4">Budget</th>
                        <th className="px-6 py-4">Date</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {subsLoading ? (
                        <tr><td colSpan={6} className="px-6 py-8 text-center text-muted-foreground">Loading...</td></tr>
                      ) : submissions?.map((sub) => (
                        <tr key={sub.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                          <td className="px-6 py-4">
                            <div className="font-medium">{sub.fullName}</div>
                            <div className="text-xs text-muted-foreground">{sub.email}</div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="font-medium">{sub.businessName}</div>
                            <div className="text-xs text-muted-foreground truncate max-w-[150px]">{sub.services.join(', ')}</div>
                          </td>
                          <td className="px-6 py-4">{sub.budget || '-'}</td>
                          <td className="px-6 py-4">{new Date(sub.createdAt).toLocaleDateString()}</td>
                          <td className="px-6 py-4">
                            <select
                              className={`bg-transparent border border-white/10 rounded px-2 py-1 text-xs outline-none ${sub.status === 'new' ? 'text-cyan-400' : sub.status === 'in_review' ? 'text-yellow-400' : sub.status === 'contacted' ? 'text-blue-400' : 'text-green-400'}`}
                              value={sub.status}
                              onChange={(e) => handleStatusChange(sub.id, e.target.value)}
                            >
                              <option value="new">New</option>
                              <option value="in_review">In Review</option>
                              <option value="contacted">Contacted</option>
                              <option value="completed">Completed</option>
                            </select>
                          </td>
                          <td className="px-6 py-4">
                            {sub.aiProposal && (
                              <Button variant="ghost" size="sm" onClick={() => setProposalView(sub.aiProposal)}>
                                View Proposal <ArrowUpRight className="ml-1 w-3 h-3" />
                              </Button>
                            )}
                          </td>
                        </tr>
                      ))}
                      {submissions?.length === 0 && (
                        <tr><td colSpan={6} className="px-6 py-8 text-center text-muted-foreground">No submissions found.</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ── CV Builder ── */}
            {activeTab === 'cv-builder' && <CvBuilder />}

            {/* ── Social AI ── */}
            {activeTab === 'social' && <SocialManager />}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-card/90 backdrop-blur-xl border-t border-white/10 flex z-30">
        {navItems.map(item => (
          <button key={item.id} onClick={() => setActiveTab(item.id)}
            className={`flex-1 flex flex-col items-center gap-1 py-3 text-xs transition-colors ${activeTab === item.id ? 'text-primary' : 'text-muted-foreground'}`}>
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function AdminPage() {
  const [token, setToken] = useState(() => localStorage.getItem("adminToken"));

  const handleLogin = (newToken: string) => {
    localStorage.setItem("adminToken", newToken);
    setToken(newToken);
    setAuthTokenGetter(() => newToken);
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    setToken(null);
    setAuthTokenGetter(null);
  };

  useEffect(() => {
    if (token) {
      setAuthTokenGetter(() => token);
    }
  }, [token]);

  if (!token) return <AdminLogin onLogin={handleLogin} />;
  return <AdminDashboard onLogout={handleLogout} />;
}
