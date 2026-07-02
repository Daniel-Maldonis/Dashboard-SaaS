import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  Bell, 
  Menu, 
  Plus, 
  ChevronRight, 
  Check, 
  Trash2,
  Sparkles,
  Command,
  Settings,
  User,
  Info
} from 'lucide-react';
import { Notification, User as TeamUser } from '../types';

interface TopHeaderProps {
  notifications: Notification[];
  onMarkNotificationRead: (id: string) => void;
  onClearAllNotifications: () => void;
  onOpenNewTaskModal: () => void;
  onToggleSidebar: () => void;
  isSidebarOpen: boolean;
  onSearch: (query: string) => void;
  searchQuery: string;
  teamMembers: TeamUser[];
  onOpenCommandPalette: () => void;
}

export default function TopHeader({
  notifications,
  onMarkNotificationRead,
  onClearAllNotifications,
  onOpenNewTaskModal,
  onToggleSidebar,
  isSidebarOpen,
  onSearch,
  searchQuery,
  teamMembers,
  onOpenCommandPalette
}: TopHeaderProps) {
  const [notifPanelOpen, setNotifPanelOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  // Close notifications on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setNotifPanelOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="h-16 bg-white/85 backdrop-blur-md border-b border-slate-100 px-6 flex items-center justify-between sticky top-0 z-30">
      
      {/* Left Search / Sidebar Toggle */}
      <div className="flex items-center gap-4 flex-1 max-w-md">
        <button
          id="toggle-sidebar-button"
          onClick={onToggleSidebar}
          className="p-1.5 rounded-lg text-slate-500 hover:text-slate-700 hover:bg-slate-50 transition"
          title={isSidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
        >
          <Menu size={20} />
        </button>

        {/* Global Search bar */}
        <div className="relative w-full group hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={16} />
          <input
            id="global-search-input"
            type="text"
            placeholder="Search tasks, projects, or tags... (⌘K)"
            value={searchQuery}
            onChange={(e) => onSearch(e.target.value)}
            onFocus={onOpenCommandPalette}
            className="w-full pl-9 pr-12 py-1.5 rounded-lg bg-slate-50 border border-slate-100 hover:bg-slate-100/50 focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100/50 text-xs text-slate-700 placeholder-slate-400 transition"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-0.5 px-1.5 py-0.5 rounded border border-slate-200 bg-white text-[9px] font-medium text-slate-400 pointer-events-none select-none">
            <span>⌘</span><span>K</span>
          </div>
        </div>

        {/* Mobile Search Indicator */}
        <button 
          id="btn-search-mobile"
          onClick={onOpenCommandPalette}
          className="sm:hidden p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-slate-50 transition"
        >
          <Search size={18} />
        </button>
      </div>

      {/* Right Actions & Avatars */}
      <div className="flex items-center gap-4">
        
        {/* Avatars Pile (Workspace members online) */}
        <div className="hidden lg:flex items-center -space-x-2">
          {teamMembers.slice(0, 4).map((member) => (
            <div key={member.id} className="relative group cursor-pointer">
              <img 
                src={member.avatar} 
                alt={member.name} 
                referrerPolicy="no-referrer"
                className="w-7 h-7 rounded-full border-2 border-white object-cover" 
              />
              <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 border-2 border-white" />
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 hidden group-hover:block bg-slate-800 text-white text-[10px] py-1 px-2 rounded-md shadow-lg whitespace-nowrap z-50">
                {member.name} • <span className="text-slate-300">{member.role}</span>
              </div>
            </div>
          ))}
          {teamMembers.length > 4 && (
            <div className="w-7 h-7 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[10px] font-semibold text-slate-500">
              +{teamMembers.length - 4}
            </div>
          )}
        </div>

        <div className="h-4 w-[1px] bg-slate-100 hidden lg:block" />

        {/* Notifications Popover */}
        <div className="relative" ref={notifRef}>
          <button
            id="notification-bell-btn"
            onClick={() => setNotifPanelOpen(!notifPanelOpen)}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-50 relative transition cursor-pointer"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white animate-pulse" />
            )}
          </button>

          {notifPanelOpen && (
            <div className="absolute right-0 mt-2.5 w-80 bg-white border border-slate-150 rounded-xl shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2">
              <div className="px-4 py-3 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h4 className="font-display font-semibold text-xs text-slate-800">Notifications</h4>
                  <p className="text-[10px] text-slate-400">{unreadCount} unread items</p>
                </div>
                {unreadCount > 0 && (
                  <button 
                    id="btn-clear-notifications"
                    onClick={onClearAllNotifications}
                    className="text-[10px] font-medium text-indigo-600 hover:text-indigo-800 transition"
                  >
                    Clear all
                  </button>
                )}
              </div>

              <div className="max-h-64 overflow-y-auto divide-y divide-slate-50">
                {notifications.length === 0 ? (
                  <div className="px-4 py-8 text-center">
                    <Info className="mx-auto text-slate-300 mb-2" size={18} />
                    <p className="text-xs text-slate-400 font-medium">All caught up!</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">We will alert you on changes.</p>
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <div 
                      key={notif.id} 
                      className={`p-3 hover:bg-slate-50 transition relative ${notif.read ? 'opacity-70' : 'bg-indigo-50/15'}`}
                    >
                      <div className="flex gap-2.5">
                        <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${
                          notif.type === 'mention' ? 'bg-indigo-500' :
                          notif.type === 'alert' ? 'bg-rose-500' : 'bg-blue-500'
                        }`} />
                        <div className="flex-1">
                          <h5 className="text-xs font-semibold text-slate-800">{notif.title}</h5>
                          <p className="text-[11px] text-slate-500 mt-0.5 leading-normal">{notif.message}</p>
                          <span className="text-[9px] text-slate-400 font-mono mt-1 block">{notif.timestamp}</span>
                        </div>
                        {!notif.read && (
                          <button
                            onClick={() => onMarkNotificationRead(notif.id)}
                            className="p-1 rounded text-slate-400 hover:text-indigo-600 hover:bg-slate-100 shrink-0 self-start"
                            title="Mark as read"
                          >
                            <Check size={12} />
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Create Task Button */}
        <button
          id="btn-new-task-header"
          onClick={onOpenNewTaskModal}
          className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-sans font-medium text-xs px-3 py-1.5 rounded-lg shadow-sm hover:shadow-md transition duration-200 cursor-pointer"
        >
          <Plus size={14} />
          <span className="hidden sm:inline">New Task</span>
        </button>

      </div>
    </header>
  );
}
