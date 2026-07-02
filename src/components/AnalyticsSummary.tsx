import React from 'react';
import { 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  Users2, 
  ArrowUpRight, 
  ArrowDownRight,
  TrendingDown,
  Activity
} from 'lucide-react';
import { Task, Project } from '../types';

interface AnalyticsSummaryProps {
  tasks: Task[];
  projects: Project[];
}

export default function AnalyticsSummary({ tasks, projects }: AnalyticsSummaryProps) {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'done').length;
  const activeTasks = tasks.filter(t => t.status === 'in_progress' || t.status === 'in_review').length;
  
  // Calculate completion percentage
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  
  // Calculate total story points estimate of active/completed tasks
  const totalEstimate = tasks.reduce((acc, curr) => acc + (curr.estimate || 0), 0);
  const completedEstimate = tasks
    .filter(t => t.status === 'done')
    .reduce((acc, curr) => acc + (curr.estimate || 0), 0);

  // Velocity rate (fictional target reference)
  const targetPoints = 40;
  const currentVelocityPercent = Math.round((completedEstimate / targetPoints) * 100);

  const activeProjectsCount = projects.filter(p => p.status === 'active').length;

  const stats = [
    {
      id: 'stat-completion',
      title: 'Task Completion Rate',
      value: `${completionRate}%`,
      subText: `${completedTasks} of ${totalTasks} completed`,
      trend: '+4.2%',
      trendUp: true,
      icon: CheckCircle2,
      color: 'indigo',
      bgClass: 'from-indigo-500/10 to-indigo-500/5 text-indigo-600',
      progressBar: true,
      progressVal: completionRate
    },
    {
      id: 'stat-active',
      title: 'Active In-Progress',
      value: activeTasks.toString(),
      subText: 'Assigned to active sprints',
      trend: '-1.8%',
      trendUp: false,
      icon: Clock,
      color: 'blue',
      bgClass: 'from-blue-500/10 to-blue-500/5 text-blue-600',
      progressBar: false,
      progressVal: 0
    },
    {
      id: 'stat-velocity',
      title: 'Sprint Velocity',
      value: `${completedEstimate} pts`,
      subText: `Target is ${targetPoints} story pts`,
      trend: `+${currentVelocityPercent}%`,
      trendUp: currentVelocityPercent > 70,
      icon: TrendingUp,
      color: 'emerald',
      bgClass: 'from-emerald-500/10 to-emerald-500/5 text-emerald-600',
      progressBar: true,
      progressVal: Math.min(currentVelocityPercent, 100)
    },
    {
      id: 'stat-projects',
      title: 'Active Projects',
      value: activeProjectsCount.toString(),
      subText: `${projects.length} workspace projects total`,
      trend: 'Steady',
      trendUp: true,
      icon: Users2,
      color: 'purple',
      bgClass: 'from-purple-500/10 to-purple-500/5 text-purple-600',
      progressBar: false,
      progressVal: 0
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {stats.map((stat) => {
        const IconComponent = stat.icon;
        return (
          <div 
            key={stat.id}
            id={stat.id}
            className="bg-white border border-slate-100 rounded-xl p-5 hover:border-slate-200 hover:shadow-lg hover:shadow-slate-100/50 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">{stat.title}</span>
                <div className={`p-2 rounded-lg bg-gradient-to-br ${stat.bgClass}`}>
                  <IconComponent size={16} />
                </div>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="font-display font-bold text-2xl text-slate-800 tracking-tight">{stat.value}</span>
                
                {stat.trend !== 'Steady' ? (
                  <span className={`flex items-center gap-0.5 text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${
                    stat.trendUp 
                      ? 'bg-emerald-50 text-emerald-600' 
                      : 'bg-rose-50 text-rose-600'
                  }`}>
                    {stat.trendUp ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                    {stat.trend}
                  </span>
                ) : (
                  <span className="text-[10px] font-semibold text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded-full">
                    {stat.trend}
                  </span>
                )}
              </div>
              
              <p className="text-[11px] text-slate-500 mt-1 font-sans">{stat.subText}</p>
            </div>

            {/* Micro progress bar for metrics that support it */}
            {stat.progressBar && (
              <div className="mt-4">
                <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${
                      stat.color === 'indigo' ? 'bg-indigo-600' :
                      stat.color === 'emerald' ? 'bg-emerald-500' : 'bg-blue-600'
                    }`}
                    style={{ width: `${stat.progressVal}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
