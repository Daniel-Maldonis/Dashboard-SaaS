import React from 'react';
import { 
  CheckCircle, 
  MessageSquare, 
  PlusCircle, 
  RefreshCw, 
  FolderPlus,
  UserCheck,
  Zap
} from 'lucide-react';
import { Activity } from '../types';

interface ActivityFeedProps {
  activities: Activity[];
  onTriggerRandomActivity: () => void;
}

export default function ActivityFeed({ activities, onTriggerRandomActivity }: ActivityFeedProps) {
  
  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'task_completed':
        return { icon: CheckCircle, color: 'text-emerald-500 bg-emerald-50 border-emerald-100' };
      case 'task_created':
        return { icon: PlusCircle, color: 'text-indigo-500 bg-indigo-50 border-indigo-100' };
      case 'status_changed':
        return { icon: RefreshCw, color: 'text-amber-500 bg-amber-50 border-amber-100' };
      case 'comment_added':
        return { icon: MessageSquare, color: 'text-blue-500 bg-blue-50 border-blue-100' };
      case 'project_created':
        return { icon: FolderPlus, color: 'text-purple-500 bg-purple-50 border-purple-100' };
      default:
        return { icon: Zap, color: 'text-slate-500 bg-slate-50 border-slate-100' };
    }
  };

  return (
    <div className="bg-white border border-slate-100 rounded-xl p-5 hover:border-slate-200 hover:shadow-lg transition-all duration-300">
      
      {/* Activity Title & Trigger Button */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="font-display font-semibold text-sm text-slate-800">Workspace Activity Log</h3>
          <p className="text-[11px] text-slate-400 mt-0.5">Real-time collaboration feed from active integrations</p>
        </div>
        
        {/* Simulation trigger */}
        <button
          id="btn-simulate-activity"
          onClick={onTriggerRandomActivity}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-150 hover:bg-slate-50 text-[10px] font-bold text-slate-600 hover:text-indigo-600 transition cursor-pointer"
          title="Simulate team work"
        >
          <Zap size={12} className="text-amber-500" />
          Simulate Activity
        </button>
      </div>

      {/* Timeline items */}
      <div className="relative pl-4 space-y-5">
        
        {/* Vertical trace line */}
        <div className="absolute left-[7px] top-2 bottom-2 w-[1.5px] bg-slate-100" />

        {activities.map((item, idx) => {
          const cfg = getActivityIcon(item.type);
          const Icon = cfg.icon;
          return (
            <div key={item.id || idx} className="relative flex gap-3.5 items-start group">
              
              {/* Outer circle icon wrapper */}
              <div className={`w-4.5 h-4.5 rounded-full border flex items-center justify-center shrink-0 absolute left-[-13px] z-10 bg-white ${cfg.color} shadow-xs`}>
                <Icon size={10} />
              </div>

              {/* Activity Details */}
              <div className="flex-1 min-w-0 pl-1.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  
                  {/* Actor and Description */}
                  <div className="text-xs text-slate-600">
                    <span className="font-semibold text-slate-800 hover:text-indigo-600 cursor-pointer">{item.user.name}</span>
                    {' '}{item.message}{' '}
                    <span className="font-medium text-slate-700 bg-slate-50 border border-slate-100 rounded px-1.5 py-0.5 text-[10px] whitespace-normal inline-block mt-0.5 sm:mt-0">
                      {item.entityName}
                    </span>
                  </div>

                  {/* Date or timestamp */}
                  <span className="text-[9px] font-mono font-medium text-slate-400 shrink-0 self-start sm:self-center">
                    {item.timestamp}
                  </span>

                </div>

                {/* Sub-text context */}
                <div className="flex items-center gap-2 mt-2">
                  <img 
                    src={item.user.avatar} 
                    alt={item.user.name} 
                    referrerPolicy="no-referrer"
                    className="w-4 h-4 rounded-full object-cover border border-slate-150" 
                  />
                  <span className="text-[10px] text-slate-400 font-sans">{item.user.role}</span>
                </div>

              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
