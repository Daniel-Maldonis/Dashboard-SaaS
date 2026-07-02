import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Layers, 
  CheckSquare, 
  BarChart3, 
  Users, 
  Settings, 
  ChevronDown, 
  Plus, 
  Sparkles,
  Command,
  ChevronLeft,
  ChevronRight,
  LogOut,
  FolderDot
} from 'lucide-react';
import { Project, User } from '../types';

interface SidebarProps {
  projects: Project[];
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedProjectId: string | null;
  setSelectedProjectId: (id: string | null) => void;
  currentUser: User;
  onOpenNewProjectModal: () => void;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (isOpen: boolean) => void;
}

export default function Sidebar({
  projects,
  activeTab,
  setActiveTab,
  selectedProjectId,
  setSelectedProjectId,
  currentUser,
  onOpenNewProjectModal,
  isSidebarOpen,
  setIsSidebarOpen
}: SidebarProps) {
  const [workspaceMenuOpen, setWorkspaceMenuOpen] = useState(false);

  const mainNavItems = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'tasks', label: 'My Tasks', icon: CheckSquare },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'team', label: 'Team Members', icon: Users },
  ];

  const handleProjectClick = (projectId: string) => {
    setSelectedProjectId(projectId);
    setActiveTab('project-detail');
  };

  const getProjectColorClass = (color: string) => {
    switch (color) {
      case 'blue': return 'bg-blue-500 text-blue-500';
      case 'indigo': return 'bg-indigo-500 text-indigo-500';
      case 'purple': return 'bg-purple-500 text-purple-500';
      case 'emerald': return 'bg-emerald-500 text-emerald-500';
      case 'rose': return 'bg-rose-500 text-rose-500';
      default: return 'bg-slate-500 text-slate-500';
    }
  };

  return (
    <>
      {/* Mobile sidebar overlay */}
      {!isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/30 z-40 md:hidden backdrop-blur-xs"
          onClick={() => setIsSidebarOpen(true)}
        />
      )}

      <aside 
        id="sidebar-container"
        className={`fixed md:sticky top-0 left-0 z-50 h-screen w-64 bg-white border-r border-slate-150 flex flex-col justify-between transition-all duration-300 transform 
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'} 
          ${isSidebarOpen ? 'md:w-64' : 'md:w-0 md:opacity-0 md:overflow-hidden md:border-r-0'}
        `}
      >
        {/* Top Branding Section */}
        <div>
          <div className="h-16 border-b border-slate-100 px-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-semibold shadow-md shadow-indigo-200">
                <Command size={18} className="animate-pulse" />
              </div>
              <span className="font-display font-bold text-lg text-slate-900 tracking-tight">vertex.io</span>
            </div>
            
            <button 
              id="toggle-sidebar-mobile"
              className="md:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            >
              <ChevronLeft size={18} />
            </button>
          </div>

          {/* Workspace Dropdown */}
          <div className="px-3 py-4">
            <div className="relative">
              <button 
                id="workspace-dropdown-btn"
                onClick={() => setWorkspaceMenuOpen(!workspaceMenuOpen)}
                className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-slate-100 hover:bg-slate-50 transition text-left cursor-pointer"
              >
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <div className="w-5 h-5 rounded-md bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 text-xs font-bold shrink-0">
                    V
                  </div>
                  <span className="font-sans font-medium text-xs text-slate-700 truncate">Vertex HQ</span>
                </div>
                <ChevronDown size={14} className={`text-slate-400 transition-transform duration-200 ${workspaceMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {workspaceMenuOpen && (
                <div className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-slate-100 rounded-lg shadow-lg py-1.5 z-50 animate-in fade-in slide-in-from-top-1">
                  <div className="px-3 py-1 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Workspaces</div>
                  <button 
                    className="w-full text-left px-3 py-2 text-xs text-slate-700 hover:bg-slate-50 font-medium flex items-center gap-2"
                    onClick={() => setWorkspaceMenuOpen(false)}
                  >
                    <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                    Vertex HQ
                  </button>
                  <button 
                    className="w-full text-left px-3 py-2 text-xs text-slate-500 hover:bg-slate-50 flex items-center gap-2"
                    onClick={() => setWorkspaceMenuOpen(false)}
                  >
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    Freelance Projects
                  </button>
                  <div className="border-t border-slate-100 my-1"></div>
                  <button 
                    className="w-full text-left px-3 py-2 text-xs text-indigo-600 hover:bg-indigo-50 font-medium flex items-center gap-1.5"
                    onClick={() => setWorkspaceMenuOpen(false)}
                  >
                    <Plus size={14} />
                    Create Workspace
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="px-3 space-y-1">
            {mainNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSelectedProjectId(null);
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                    isActive 
                      ? 'bg-indigo-50 text-indigo-600' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <Icon size={16} className={isActive ? 'text-indigo-600' : 'text-slate-400'} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Projects Divider / List */}
          <div className="mt-8 px-3">
            <div className="flex items-center justify-between px-3 mb-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Projects</span>
              <button 
                id="btn-add-project-sidebar"
                onClick={onOpenNewProjectModal}
                className="p-1 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition"
                title="Create project"
              >
                <Plus size={14} />
              </button>
            </div>

            <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
              {projects.map((project) => {
                const isSelected = selectedProjectId === project.id;
                const dotColor = getProjectColorClass(project.color).split(' ')[0];
                return (
                  <button
                    key={project.id}
                    id={`sidebar-project-${project.id}`}
                    onClick={() => handleProjectClick(project.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition cursor-pointer ${
                      isSelected 
                        ? 'bg-slate-100 text-slate-900' 
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      <span className={`w-2 h-2 rounded-full shrink-0 ${dotColor}`}></span>
                      <span className="truncate">{project.name}</span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 shrink-0 uppercase px-1.5 py-0.5 rounded bg-slate-50 border border-slate-100">
                      {project.key}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Upgrade Banner & User Section */}
        <div>
          {/* Upgrade Card */}
          <div className="px-4 py-4 mx-3 mb-4 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 text-white relative overflow-hidden shadow-md shadow-indigo-100">
            <div className="absolute right-[-20px] top-[-20px] w-24 h-24 rounded-full bg-white/10" />
            <div className="absolute left-[-10px] bottom-[-20px] w-16 h-16 rounded-full bg-white/5" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-1 bg-white/20 backdrop-blur-xs w-max px-2 py-0.5 rounded-full text-[9px] font-bold tracking-wider uppercase mb-2">
                <Sparkles size={10} />
                PRO PLAN
              </div>
              <h4 className="font-display font-semibold text-xs mb-1">Scale Project Velocity</h4>
              <p className="text-[10px] text-indigo-100 leading-relaxed mb-3">Get advanced timelines, charts & unlimited tasks.</p>
              <button 
                id="btn-upgrade-sidebar"
                className="w-full bg-white text-indigo-600 font-sans font-semibold text-[11px] py-1.5 rounded-lg shadow-xs hover:bg-slate-50 transition cursor-pointer"
              >
                Upgrade Workspace
              </button>
            </div>
          </div>

          {/* User profile section */}
          <div className="border-t border-slate-100 p-4 flex items-center justify-between">
            <div className="flex items-center gap-3 overflow-hidden">
              <img 
                src={currentUser.avatar} 
                alt={currentUser.name} 
                referrerPolicy="no-referrer"
                className="w-9 h-9 rounded-full object-cover ring-2 ring-indigo-50"
              />
              <div className="overflow-hidden">
                <div className="text-xs font-semibold text-slate-800 truncate">{currentUser.name}</div>
                <div className="text-[10px] text-slate-400 truncate">{currentUser.role}</div>
              </div>
            </div>
            
            <button 
              id="btn-logout"
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition"
              title="Sign Out"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
