import { useState } from 'react';
import { 
  LayoutDashboard, 
  Settings, 
  Video, 
  Database, 
  Cpu, 
  Play, 
  Pause, 
  RotateCcw,
  Plus,
  Trash2,
  Save,
  Cloud,
  Youtube,
  AlertCircle,
  CheckCircle2,
  Terminal,
  Activity,
  Zap,
  Layers
} from 'lucide-react';

// Types
type Status = 'scripted' | 'rendering' | 'rendered' | 'uploading' | 'uploaded' | 'failed';

interface VideoItem {
  id: string;
  pillar: string;
  prompt: string;
  status: Status;
  scheduled_time?: string;
  youtube_url?: string;
  progress: number;
}

interface Pillar {
  id: string;
  name: string;
  description: string;
  active: boolean;
  order: number;
}

interface SystemStats {
  total_created: number;
  total_uploaded: number;
  failures: number;
  daily_limit: number;
  total_target: number;
  is_running: boolean;
  gpu_detected: boolean;
  gpu_mode: 'auto' | 'force_gpu' | 'force_cpu';
}

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [logs, setLogs] = useState<{msg: string, time: string, level: 'info' | 'warn' | 'error'}[]>([]);
  const [stats, setStats] = useState<SystemStats>({
    total_created: 14,
    total_uploaded: 8,
    failures: 0,
    daily_limit: 6,
    total_target: 240,
    is_running: false,
    gpu_detected: true,
    gpu_mode: 'auto'
  });

  const [pillars, setPillars] = useState<Pillar[]>([
    { id: '1', name: 'CoinRestoration', description: 'Ultra macro, antique corroded coins.', active: true, order: 1 },
    { id: '2', name: 'BrainrotComedy', description: 'Fast-paced internet humor.', active: true, order: 2 },
    { id: '3', name: 'DogRescueStory', description: 'Emotional AI narratives.', active: true, order: 3 },
    { id: '4', name: 'MinecraftChatStory', description: 'Gameplay with stories.', active: true, order: 4 },
    { id: '5', name: 'SatisfyingTransformation', description: 'Oddly satisfying cleaning.', active: true, order: 5 },
    { id: '6', name: 'AI_Dog_Human_Story', description: 'Heartwarming bonding.', active: true, order: 6 },
  ]);

  const [videos, setVideos] = useState<VideoItem[]>([
    { id: 'v1', pillar: 'CoinRestoration', prompt: 'Antique Roman coin polishing sequence...', status: 'uploaded', youtube_url: 'https://youtu.be/abc', progress: 100 },
    { id: 'v2', pillar: 'BrainrotComedy', prompt: 'Gen-Alpha slang contest in space...', status: 'uploading', progress: 45 },
    { id: 'v3', pillar: 'DogRescueStory', prompt: 'Stray puppy finds a warm home...', status: 'rendering', progress: 12 },
    { id: 'v4', pillar: 'MinecraftChatStory', prompt: 'Steve discovers a secret city...', status: 'scripted', progress: 0 },
  ]);

  const addLog = (msg: string, level: 'info' | 'warn' | 'error' = 'info') => {
    setLogs(prev => [{ msg, time: new Date().toLocaleTimeString(), level }, ...prev.slice(0, 49)]);
  };

  const toggleAutomation = () => {
    setStats(prev => ({ ...prev, is_running: !prev.is_running }));
    addLog(stats.is_running ? "Automation engine stopped." : "Automation engine started. Initializing GPU...", stats.is_running ? 'warn' : 'info');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col">
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-600 rounded-lg">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg tracking-tight">AI SHORTS</h1>
              <p className="text-[10px] text-indigo-400 font-mono uppercase tracking-widest">Engine V2.0</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {[
            { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
            { id: 'videos', icon: Video, label: 'Content Factory' },
            { id: 'pillars', icon: Layers, label: 'Content Pillars' },
            { id: 'settings', icon: Settings, label: 'System Settings' },
            { id: 'logs', icon: Terminal, label: 'Engine Logs' },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === item.id 
                  ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-600/20' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 bg-slate-900/50 border-t border-slate-800">
          <div className="flex items-center gap-2 mb-2">
            <div className={`w-2 h-2 rounded-full ${stats.is_running ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
            <span className="text-xs font-mono">{stats.is_running ? 'SYSTEM ONLINE' : 'SYSTEM IDLE'}</span>
          </div>
          <div className="flex items-center gap-2">
            <Cpu className="w-3 h-3 text-slate-500" />
            <span className="text-[10px] text-slate-500 font-mono uppercase">
              {stats.gpu_detected ? 'NVIDIA GPU READY' : 'CPU FALLBACK MODE'}
            </span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/10 via-slate-950 to-slate-950">
        
        {/* Header */}
        <header className="h-20 border-b border-slate-800/50 backdrop-blur-md sticky top-0 z-10 px-8 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold capitalize">{activeTab}</h2>
            <p className="text-xs text-slate-500">Portable GPU Content Automation Engine</p>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleAutomation}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-bold transition-all ${
                stats.is_running 
                  ? 'bg-red-500/10 text-red-500 border border-red-500/50 hover:bg-red-500/20' 
                  : 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-600/20'
              }`}
            >
              {stats.is_running ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
              {stats.is_running ? 'STOP ENGINE' : 'START AUTOMATION'}
            </button>
          </div>
        </header>

        <div className="p-8">
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: 'Total Produced', value: stats.total_created, icon: Video, color: 'text-indigo-400' },
                  { label: 'Total Uploaded', value: stats.total_uploaded, icon: Youtube, color: 'text-red-400' },
                  { label: 'Daily Remaining', value: stats.daily_limit - (stats.total_uploaded % stats.daily_limit), icon: Activity, color: 'text-emerald-400' },
                  { label: 'Target Completion', value: `${((stats.total_uploaded / stats.total_target) * 100).toFixed(1)}%`, icon: CheckCircle2, color: 'text-amber-400' },
                ].map((stat, i) => (
                  <div key={i} className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl">
                    <div className="flex justify-between items-start mb-4">
                      <div className={`p-2 rounded-lg bg-slate-800 ${stat.color}`}>
                        <stat.icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Live Status</span>
                    </div>
                    <div className="text-3xl font-bold">{stat.value}</div>
                    <div className="text-sm text-slate-500 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Progress & Quick Actions */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden">
                  <div className="p-6 border-b border-slate-800 flex justify-between items-center">
                    <h3 className="font-semibold flex items-center gap-2">
                      <Activity className="w-4 h-4 text-indigo-400" />
                      Queue Health
                    </h3>
                    <div className="flex gap-2">
                      <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-xs">
                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> 
                        8 Online
                      </div>
                    </div>
                  </div>
                  <div className="p-6 h-[300px] flex items-end gap-2">
                    {/* Simplified Chart Visual */}
                    {[40, 70, 45, 90, 65, 80, 50, 60, 95, 100, 85, 75, 40, 60].map((h, i) => (
                      <div key={i} className="flex-1 bg-indigo-600/20 rounded-t-sm relative group">
                         <div 
                          className="absolute bottom-0 left-0 right-0 bg-indigo-500 rounded-t-sm transition-all duration-1000" 
                          style={{ height: `${h}%` }}
                        />
                        <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-[10px] px-2 py-1 rounded pointer-events-none whitespace-nowrap">
                          {h} renders
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
                  <h3 className="font-semibold mb-6">Engine Controls</h3>
                  <div className="space-y-4">
                    <button className="w-full flex items-center justify-between p-4 bg-slate-800/50 hover:bg-slate-800 rounded-xl transition-colors border border-slate-700/50">
                      <div className="flex items-center gap-3">
                        <RotateCcw className="w-5 h-5 text-indigo-400" />
                        <span className="text-sm font-medium">Reset Counters</span>
                      </div>
                    </button>
                    <button className="w-full flex items-center justify-between p-4 bg-slate-800/50 hover:bg-slate-800 rounded-xl transition-colors border border-slate-700/50">
                      <div className="flex items-center gap-3">
                        <Database className="w-5 h-5 text-emerald-400" />
                        <span className="text-sm font-medium">Clear Queue Cache</span>
                      </div>
                    </button>
                    <button className="w-full flex items-center justify-between p-4 bg-slate-800/50 hover:bg-slate-800 rounded-xl transition-colors border border-slate-700/50">
                      <div className="flex items-center gap-3">
                        <Cloud className="w-5 h-5 text-sky-400" />
                        <span className="text-sm font-medium">Manual Cloud Sync</span>
                      </div>
                    </button>
                  </div>

                  <div className="mt-8 p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl">
                    <div className="flex gap-3">
                      <AlertCircle className="w-5 h-5 text-amber-500 shrink-0" />
                      <div>
                        <p className="text-xs font-bold text-amber-500 uppercase">Resource Alert</p>
                        <p className="text-[11px] text-amber-500/80 mt-1">
                          VRAM usage high (7.2GB / 8GB). Engine will auto-throttle if limit reached.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'videos' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div className="flex gap-4">
                  {['all', 'scripted', 'rendering', 'uploaded', 'failed'].map(f => (
                    <button key={f} className="px-4 py-1.5 rounded-full bg-slate-800 text-xs font-medium capitalize border border-slate-700 hover:border-indigo-500 transition-colors">
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-800/50 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-800">
                      <th className="px-6 py-4">Video Content</th>
                      <th className="px-6 py-4">Pillar</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Progress</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {videos.map(video => (
                      <tr key={video.id} className="hover:bg-slate-800/30 transition-colors">
                        <td className="px-6 py-4">
                          <div className="max-w-xs overflow-hidden">
                            <p className="text-sm font-medium truncate">{video.prompt}</p>
                            <p className="text-[10px] text-slate-500 mt-1 font-mono uppercase">{video.id}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-2.5 py-1 bg-indigo-500/10 text-indigo-400 rounded text-[10px] font-bold uppercase border border-indigo-500/20">
                            {video.pillar}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className={`w-1.5 h-1.5 rounded-full ${
                              video.status === 'uploaded' ? 'bg-emerald-500' : 
                              video.status === 'failed' ? 'bg-red-500' : 'bg-indigo-500 animate-pulse'
                            }`} />
                            <span className="text-xs capitalize text-slate-300">{video.status}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="w-24 bg-slate-800 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-indigo-500 h-full transition-all duration-500" style={{ width: `${video.progress}%` }} />
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="p-2 hover:bg-slate-700 rounded-lg text-slate-400">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'pillars' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <p className="text-sm text-slate-400 max-w-xl">
                  Automation strictly rotates through active pillars. Drag and drop to reorder the rotation sequence.
                </p>
                <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-sm font-bold">
                  <Plus className="w-4 h-4" /> Add Pillar
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pillars.map((pillar, i) => (
                  <div key={pillar.id} className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl relative group">
                    <div className="absolute top-4 right-4 flex gap-2">
                      <button className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-500 hover:text-white transition-colors">
                        <Settings className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 flex items-center justify-center bg-slate-800 rounded text-xs font-bold text-slate-400 border border-slate-700">
                        {i + 1}
                      </div>
                      <h4 className="font-bold text-lg">{pillar.name}</h4>
                    </div>
                    <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                      {pillar.description}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${pillar.active ? 'bg-green-500' : 'bg-slate-600'}`} />
                        <span className="text-[10px] font-bold text-slate-500 uppercase">{pillar.active ? 'Active' : 'Disabled'}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <button className="text-[10px] font-bold text-indigo-400 hover:underline">REORDER</button>
                        <button className="text-[10px] font-bold text-red-400 hover:underline">DELETE</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="max-w-4xl space-y-8">
              {/* GPU Settings */}
              <section className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-lg border border-indigo-500/20">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Hardware & Rendering</h3>
                    <p className="text-xs text-slate-500">Configure how the engine handles video production.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest">GPU Mode</label>
                    <select 
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                      value={stats.gpu_mode}
                      onChange={(e) => setStats({...stats, gpu_mode: e.target.value as any})}
                    >
                      <option value="auto">Auto-Detect (Recommended)</option>
                      <option value="force_gpu">Force GPU (NVIDIA Cuda)</option>
                      <option value="force_cpu">Force CPU Fallback</option>
                    </select>
                  </div>
                  <div className="space-y-4">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Renderer Source</label>
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        readOnly
                        value="https://github.com/SkyworkAI/SkyReels-V2"
                        className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-500 focus:outline-none"
                      />
                      <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs font-bold transition-colors">
                        SYNC
                      </button>
                    </div>
                  </div>
                  <div className="md:col-span-2 space-y-4 pt-4 border-t border-slate-800">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-bold">Batch Mode Production</h4>
                        <p className="text-[11px] text-slate-500">Render all queued scripts in one session (Good for OVH trial GPU windows)</p>
                      </div>
                      <div className="w-12 h-6 bg-indigo-600 rounded-full flex items-center px-1 cursor-pointer">
                        <div className="w-4 h-4 bg-white rounded-full ml-auto" />
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-bold">Simulation Mode</h4>
                        <p className="text-[11px] text-slate-500">Skip heavy rendering, generate logs only (Dry run)</p>
                      </div>
                      <div className="w-12 h-6 bg-slate-700 rounded-full flex items-center px-1 cursor-pointer">
                        <div className="w-4 h-4 bg-white rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* YouTube & AI Integration */}
              <section className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-2 bg-red-500/10 text-red-500 rounded-lg border border-red-500/20">
                    <Youtube className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">External Integrations</h3>
                    <p className="text-xs text-slate-500">API keys are AES encrypted before storage.</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="space-y-4">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Ollama API Endpoint (Local)</label>
                    <input 
                      type="text" 
                      placeholder="http://localhost:11434"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest">YouTube Client Secret (JSON)</label>
                    <textarea 
                      placeholder='{ "web": { "client_id": "...", "client_secret": "..." } }'
                      className="w-full h-32 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none"
                    />
                  </div>
                </div>
                
                <div className="mt-8 flex gap-4">
                  <button className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl font-bold transition-all shadow-lg shadow-indigo-600/20">
                    <Save className="w-4 h-4" /> Save Configuration
                  </button>
                  <button className="px-6 py-3 bg-slate-800 hover:bg-slate-700 rounded-xl font-bold transition-all border border-slate-700">
                    Test Connections
                  </button>
                </div>
              </section>
            </div>
          )}

          {activeTab === 'logs' && (
            <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden flex flex-col h-[calc(100vh-200px)]">
              <div className="p-4 bg-slate-900 border-b border-slate-800 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-indigo-500 rounded-full animate-pulse" />
                  <span className="text-xs font-bold font-mono">ENGINE_STDOUT_STREAM</span>
                </div>
                <button 
                  onClick={() => setLogs([])}
                  className="text-[10px] font-bold text-slate-500 hover:text-white"
                >
                  CLEAR LOGS
                </button>
              </div>
              <div className="flex-1 p-6 font-mono text-sm overflow-y-auto space-y-2">
                {logs.length === 0 ? (
                  <div className="text-slate-700 italic">No logs generated for current session...</div>
                ) : (
                  logs.map((log, i) => (
                    <div key={i} className="flex gap-4">
                      <span className="text-slate-600 shrink-0">[{log.time}]</span>
                      <span className={`${
                        log.level === 'error' ? 'text-red-400' : 
                        log.level === 'warn' ? 'text-amber-400' : 'text-slate-400'
                      }`}>
                        {log.level.toUpperCase()}: {log.msg}
                      </span>
                    </div>
                  ))
                )}
                {stats.is_running && (
                  <div className="flex gap-4 animate-pulse">
                    <span className="text-slate-600">[{new Date().toLocaleTimeString()}]</span>
                    <span className="text-indigo-400">INFO: Worker_Thread_01 polling queue...</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
