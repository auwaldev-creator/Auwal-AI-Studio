import { useState, useEffect } from "react";
import { useAdminLogin, useGetAdminStats, useListSubmissions, useUpdateSubmission } from "@workspace/api-client-react";
import { ParticleBackground } from "@/components/ParticleBackground";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Lock, LayoutDashboard, Users, Activity, Settings, LogOut, ArrowUpRight, Search } from "lucide-react";
import { toast } from "sonner";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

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
    } catch (err) {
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
            Access Dashboard
          </Button>
        </form>
      </div>
    </div>
  );
}

function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const [activeTab, setActiveTab] = useState("overview");
  const { data: stats, isLoading: statsLoading } = useGetAdminStats();
  const { data: submissions, isLoading: subsLoading, refetch } = useListSubmissions();
  const updateStatusMutation = useUpdateSubmission();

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

  return (
    <div className="min-h-screen bg-background flex text-foreground">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 bg-card/50 flex flex-col hidden md:flex">
        <div className="p-6 border-b border-white/5">
          <span className="font-display font-bold text-xl tracking-tight">
            Auwal<span className="text-primary">.Admin</span>
          </span>
        </div>
        <nav className="p-4 flex-1 space-y-2">
          {[
            { id: 'overview', icon: <LayoutDashboard className="w-4 h-4" />, label: 'Overview' },
            { id: 'requests', icon: <Users className="w-4 h-4" />, label: 'Client Requests' },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === item.id ? 'bg-primary/10 text-primary border border-primary/20' : 'text-muted-foreground hover:bg-white/5 hover:text-foreground'
              }`}
            >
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
      <main className="flex-1 overflow-y-auto p-8 relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="mb-8 flex justify-between items-end relative z-10">
          <div>
            <h1 className="text-3xl font-display font-bold capitalize">{activeTab.replace('_', ' ')}</h1>
            <p className="text-muted-foreground">Manage your incoming business requests.</p>
          </div>
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-6 relative z-10">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { label: "Total Requests", value: stats?.total || 0, color: "text-white" },
                { label: "This Week", value: stats?.thisWeek || 0, color: "text-primary" },
                { label: "Pending Review", value: stats?.pending || 0, color: "text-yellow-400" },
                { label: "Completed", value: stats?.completed || 0, color: "text-green-400" },
              ].map((stat, i) => (
                <div key={i} className="glass-panel p-6 rounded-2xl">
                  <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
                  <p className={`text-3xl font-display font-bold ${stat.color}`}>{statsLoading ? '-' : stat.value}</p>
                </div>
              ))}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass-panel p-6 rounded-2xl h-[300px] flex flex-col">
                <h3 className="font-bold mb-4">Requests by Type</h3>
                <div className="flex-1">
                  {stats?.byType && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={stats.byType} dataKey="count" nameKey="label" cx="50%" cy="50%" innerRadius={60} outerRadius={80}>
                          {stats.byType.map((_, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                        </Pie>
                        <Tooltip contentStyle={{ backgroundColor: '#0a0f1e', borderColor: '#ffffff20' }} />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
              <div className="glass-panel p-6 rounded-2xl flex flex-col">
                <h3 className="font-bold mb-4">Recent Activity</h3>
                <div className="space-y-4 flex-1 overflow-y-auto">
                  {stats?.recentActivity?.map(act => (
                    <div key={act.id} className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                      <div>
                        <p className="font-medium text-sm">{act.businessName}</p>
                        <p className="text-xs text-muted-foreground">{new Date(act.createdAt).toLocaleDateString()}</p>
                      </div>
                      <Badge variant="outline">{act.status}</Badge>
                    </div>
                  ))}
                  {!stats?.recentActivity?.length && <p className="text-sm text-muted-foreground">No recent activity.</p>}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'requests' && (
          <div className="glass-panel rounded-2xl overflow-hidden relative z-10">
            <div className="p-4 border-b border-white/5 flex gap-4">
              <div className="relative flex-1 max-w-sm">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Search requests..." className="pl-9 bg-black/20" />
              </div>
            </div>
            <div className="overflow-x-auto">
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
                    <tr><td colSpan={6} className="px-6 py-8 text-center">Loading...</td></tr>
                  ) : submissions?.map((sub) => (
                    <tr key={sub.id} className="border-b border-white/5 hover:bg-white/5">
                      <td className="px-6 py-4">
                        <div className="font-medium text-foreground">{sub.fullName}</div>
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
                          className={`bg-transparent border border-white/10 rounded px-2 py-1 text-xs outline-none ${
                            sub.status === 'new' ? 'text-cyan-400' :
                            sub.status === 'in_review' ? 'text-yellow-400' :
                            sub.status === 'contacted' ? 'text-blue-400' : 'text-green-400'
                          }`}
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
                        <Button variant="ghost" size="sm" onClick={() => alert(sub.aiProposal)}>
                          View AI Proposal <ArrowUpRight className="ml-1 w-3 h-3" />
                        </Button>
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
      </main>
    </div>
  );
}

export default function AdminPage() {
  const [token, setToken] = useState(() => localStorage.getItem("adminToken"));

  const handleLogin = (newToken: string) => {
    localStorage.setItem("adminToken", newToken);
    setToken(newToken);
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    setToken(null);
  };

  if (!token) return <AdminLogin onLogin={handleLogin} />;
  return <AdminDashboard onLogout={handleLogout} />;
}
