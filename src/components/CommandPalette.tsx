import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  Command, 
  CheckSquare, 
  LayoutDashboard, 
  BarChart3, 
  Users, 
  Plus, 
  Folder, 
  X,
  Keyboard
} from 'lucide-react';
import { Task, Project } from '../types';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  tasks: Task[];
  projects: Project[];
  onSelectTask: (task: Task) => void;
  onSelectProject: (projectId: string) => void;
  setActiveTab: (tab: string) => void;
  onOpenNewTask: () => void;
  onOpenNewProject: () => void;
}

export default function CommandPalette({
  isOpen,
  onClose,
  tasks,
  projects,
  onSelectTask,
  onSelectProject,
  setActiveTab,
  onOpenNewTask,
  onOpenNewProject
}: CommandPaletteProps) {
  if (!isOpen) return null;

  const [search, setSearch] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const filteredTasks = tasks.filter(t => 
    t.title.toLowerCase().includes(search.toLowerCase()) ||
    t.key.toLowerCase().includes(search.toLowerCase())
  ).slice(0, 4);

  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.key.toLowerCase().includes(search.toLowerCase())
  ).slice(0, 3);

  const commands = [
    { 
      label: 'Create New Task', 
      shortcut: 'N', 
      icon: Plus, 
      action: () => { onOpenNewTask(); onClose(); } 
    },
    { 
      label: 'Create New Project', 
      shortcut: 'P', 
      icon: Folder, 
      action: () => { onOpenNewProject(); onClose(); } 
    },
    { 
      label: 'Go to Overview', 
      shortcut: 'O', 
      icon: LayoutDashboard, 
      action: () => { setActiveTab('dashboard'); onClose(); } 
    },
    { 
      label: 'Go to My Tasks Board', 
      shortcut: 'T', 
      icon: CheckSquare, 
      action: () => { setActiveTab('tasks'); onClose(); } 
    },
    { 
      label: 'Go to Analytics Insights', 
      shortcut: 'A', 
      icon: BarChart3, 
      action: () => { setActiveTab('analytics'); onClose(); } 
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4">
      {/* Backdrop blur */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Palette Box */}
      <div className="bg-white rounded-xl border border-slate-150 w-full max-w-xl overflow-hidden shadow-2xl relative z-10 animate-in fade-in slide-in-from-top-4 duration-200">
        
        {/* Search input field */}
        <div className="p-4 border-b border-slate-100 flex items-center gap-3 bg-slate-50/50">
          <Search size={18} className="text-slate-400" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a command, search tasks, or filter projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-transparent text-sm text-slate-800 placeholder-slate-400 focus:outline-none"
          />
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded border border-slate-200 bg-white text-[9px] font-mono font-medium text-slate-400">
            <span>ESC to close</span>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition"
          >
            <X size={14} />
          </button>
        </div>

        {/* Search results stack */}
        <div className="max-h-96 overflow-y-auto p-2 divide-y divide-slate-50">
          
          {/* Section: COMMANDS */}
          {search === '' && (
            <div className="py-2 px-3">
              <h4 className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-2">Popular Quick Actions</h4>
              <div className="space-y-1">
                {commands.map((cmd, idx) => {
                  const Icon = cmd.icon;
                  return (
                    <button
                      key={idx}
                      onClick={cmd.action}
                      className="w-full flex items-center justify-between p-2 rounded-lg text-xs font-semibold text-slate-600 hover:text-indigo-600 hover:bg-indigo-50/30 transition text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon size={14} className="text-slate-400 group-hover:text-indigo-600" />
                        <span>{cmd.label}</span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 px-1.5 py-0.5 rounded bg-slate-50 border border-slate-100">
                        {cmd.shortcut}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Section: TASKS */}
          {filteredTasks.length > 0 && (
            <div className="py-2 px-3">
              <h4 className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-2">Milestone Tasks ({filteredTasks.length})</h4>
              <div className="space-y-1">
                {filteredTasks.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      onSelectTask(t);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between p-2 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50 transition text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 overflow-hidden">
                      <CheckSquare size={13} className="text-slate-400 shrink-0" />
                      <span className="truncate">{t.title}</span>
                    </div>
                    <span className="text-[9px] font-mono font-bold text-slate-400 shrink-0">
                      {t.key}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Section: PROJECTS */}
          {filteredProjects.length > 0 && (
            <div className="py-2 px-3">
              <h4 className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-2">Workspace Projects</h4>
              <div className="space-y-1">
                {filteredProjects.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      onSelectProject(p.id);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between p-2 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50 transition text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 overflow-hidden">
                      <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                        p.color === 'indigo' ? 'bg-indigo-500' :
                        p.color === 'blue' ? 'bg-blue-500' :
                        p.color === 'purple' ? 'bg-purple-500' : 'bg-emerald-500'
                      }`} />
                      <span className="truncate">{p.name}</span>
                    </div>
                    <span className="text-[9px] font-mono font-bold text-slate-400 shrink-0 uppercase px-1.5 py-0.5 rounded bg-slate-50">
                      {p.key}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {filteredTasks.length === 0 && filteredProjects.length === 0 && search !== '' && (
            <div className="py-8 text-center text-slate-400 text-xs">
              No results found for "<span className="font-bold">{search}</span>".
            </div>
          )}

        </div>

        {/* Footer info bar */}
        <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
          <div className="flex items-center gap-2">
            <Keyboard size={12} />
            <span>Navigation Hotkeys enabled</span>
          </div>
          <span>Vertex Project Control</span>
        </div>

      </div>
    </div>
  );
}
