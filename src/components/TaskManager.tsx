import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  SlidersHorizontal, 
  Columns, 
  Rows, 
  Calendar, 
  Tag, 
  AlertCircle, 
  User as UserIcon,
  CheckCircle,
  MoreHorizontal,
  ChevronRight,
  User2,
  Trash2,
  Clock,
  ArrowRightLeft,
  ChevronDown,
  Edit,
  Sparkles
} from 'lucide-react';
import { Task, Project, User, TaskStatus, TaskPriority } from '../types';

interface TaskManagerProps {
  tasks: Task[];
  projects: Project[];
  teamMembers: User[];
  onAddTask: (task: Omit<Task, 'id' | 'key' | 'createdAt'>) => void;
  onUpdateTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
  onSelectTask: (task: Task) => void;
}

export default function TaskManager({
  tasks,
  projects,
  teamMembers,
  onAddTask,
  onUpdateTask,
  onDeleteTask,
  onSelectTask
}: TaskManagerProps) {
  const [viewMode, setViewMode] = useState<'board' | 'list'>('board');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [assigneeFilter, setAssigneeFilter] = useState<string>('all');
  const [projectFilter, setProjectFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Status lists
  const statuses: { id: TaskStatus; label: string; color: string; border: string; bg: string }[] = [
    { id: 'backlog', label: 'Backlog', color: 'bg-slate-400', border: 'border-slate-100', bg: 'bg-slate-50/50' },
    { id: 'todo', label: 'To Do', color: 'bg-blue-500', border: 'border-blue-100', bg: 'bg-blue-50/10' },
    { id: 'in_progress', label: 'In Progress', color: 'bg-amber-500', border: 'border-amber-100', bg: 'bg-amber-50/10' },
    { id: 'in_review', label: 'In Review', color: 'bg-purple-500', border: 'border-purple-100', bg: 'bg-purple-50/10' },
    { id: 'done', label: 'Done', color: 'bg-emerald-500', border: 'border-emerald-100', bg: 'bg-emerald-50/10' },
  ];

  // Helper for priority icons/colors
  const getPriorityBadge = (priority: TaskPriority) => {
    switch (priority) {
      case 'urgent':
        return { text: 'Urgent', style: 'bg-rose-50 text-rose-600 border-rose-100' };
      case 'high':
        return { text: 'High', style: 'bg-amber-50 text-amber-600 border-amber-100' };
      case 'medium':
        return { text: 'Medium', style: 'bg-blue-50 text-blue-600 border-blue-100' };
      default:
        return { text: 'Low', style: 'bg-slate-50 text-slate-500 border-slate-100' };
    }
  };

  const getProjectDetails = (projectId: string) => {
    const proj = projects.find(p => p.id === projectId);
    return proj ? { name: proj.name, color: proj.color, key: proj.key } : { name: 'Unknown', color: 'slate', key: 'PR' };
  };

  const getProjectBadgeColor = (color: string) => {
    switch (color) {
      case 'blue': return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'indigo': return 'bg-indigo-50 text-indigo-600 border-indigo-100';
      case 'purple': return 'bg-purple-50 text-purple-600 border-purple-100';
      case 'emerald': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'rose': return 'bg-rose-50 text-rose-600 border-rose-100';
      default: return 'bg-slate-50 text-slate-500 border-slate-100';
    }
  };

  // Filter tasks
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          task.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          task.key.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;
    const matchesAssignee = assigneeFilter === 'all' || task.assignee.id === assigneeFilter;
    const matchesProject = projectFilter === 'all' || task.projectId === projectFilter;
    const matchesStatus = statusFilter === 'all' || task.status === statusFilter;

    return matchesSearch && matchesPriority && matchesAssignee && matchesProject && matchesStatus;
  });

  // Cycle status for rapid testing
  const cycleStatus = (task: Task) => {
    const statusOrder: TaskStatus[] = ['backlog', 'todo', 'in_progress', 'in_review', 'done'];
    const currentIndex = statusOrder.indexOf(task.status);
    const nextIndex = (currentIndex + 1) % statusOrder.length;
    const updatedTask = { ...task, status: statusOrder[nextIndex] };
    onUpdateTask(updatedTask);
  };

  // Fast Mark as Done
  const handleToggleDone = (task: Task, e: React.MouseEvent) => {
    e.stopPropagation();
    const updatedTask: Task = {
      ...task,
      status: task.status === 'done' ? 'todo' : 'done'
    };
    onUpdateTask(updatedTask);
  };

  return (
    <div className="space-y-5">
      
      {/* Search & Filters Controls */}
      <div className="bg-white border border-slate-100 rounded-xl p-4 shadow-sm hover:border-slate-150 transition">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Left search */}
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={15} />
            <input
              id="task-search-input"
              type="text"
              placeholder="Search active tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-1.5 rounded-lg border border-slate-150 bg-slate-50 focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100/50 text-xs text-slate-700 transition"
            />
          </div>

          {/* Right Actions & Layout Toggle */}
          <div className="flex flex-wrap items-center gap-3">
            
            {/* Filter Priority Dropdown */}
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-150 px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-slate-600">
              <span className="text-slate-400 text-[10px]">Priority:</span>
              <select 
                id="filter-priority"
                value={priorityFilter} 
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="bg-transparent focus:outline-none font-semibold text-slate-700 cursor-pointer"
              >
                <option value="all">All Priorities</option>
                <option value="urgent">Urgent</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>

            {/* Filter Project Dropdown */}
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-150 px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-slate-600">
              <span className="text-slate-400 text-[10px]">Project:</span>
              <select 
                id="filter-project"
                value={projectFilter} 
                onChange={(e) => setProjectFilter(e.target.value)}
                className="bg-transparent focus:outline-none font-semibold text-slate-700 cursor-pointer max-w-[120px]"
              >
                <option value="all">All Projects</option>
                {projects.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>

            {/* Filter Assignee Dropdown */}
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-150 px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-slate-600">
              <span className="text-slate-400 text-[10px]">Assignee:</span>
              <select 
                id="filter-assignee"
                value={assigneeFilter} 
                onChange={(e) => setAssigneeFilter(e.target.value)}
                className="bg-transparent focus:outline-none font-semibold text-slate-700 cursor-pointer max-w-[120px]"
              >
                <option value="all">All Assignees</option>
                {teamMembers.map(m => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
            </div>

            {/* Layout Toggle */}
            <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
              <button
                onClick={() => setViewMode('board')}
                id="btn-board-view"
                className={`p-1.5 rounded-md transition cursor-pointer ${viewMode === 'board' ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-400 hover:text-slate-700'}`}
                title="Board View"
              >
                <Columns size={14} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                id="btn-list-view"
                className={`p-1.5 rounded-md transition cursor-pointer ${viewMode === 'list' ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-400 hover:text-slate-700'}`}
                title="List View"
              >
                <Rows size={14} />
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Primary Kanban Board View */}
      {viewMode === 'board' ? (
        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-4 overflow-x-auto pb-4">
          {statuses.map((status) => {
            const statusTasks = filteredTasks.filter(t => t.status === status.id);
            return (
              <div 
                key={status.id} 
                id={`column-${status.id}`}
                className={`rounded-xl border ${status.border} ${status.bg} p-3 min-w-[220px] flex flex-col max-h-[640px]`}
              >
                {/* Column Title and Counter */}
                <div className="flex items-center justify-between mb-3 px-1">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${status.color} shadow-xs`} />
                    <h4 className="font-display font-semibold text-xs text-slate-800">{status.label}</h4>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
                    {statusTasks.length}
                  </span>
                </div>

                {/* Task Stack */}
                <div className="space-y-3 overflow-y-auto flex-1 pr-0.5 max-h-[580px] custom-scroll">
                  {statusTasks.length === 0 ? (
                    <div className="border border-dashed border-slate-200 rounded-lg p-6 text-center text-[10px] text-slate-400">
                      No tasks
                    </div>
                  ) : (
                    statusTasks.map((task) => {
                      const proj = getProjectDetails(task.projectId);
                      const priority = getPriorityBadge(task.priority);
                      return (
                        <div
                          key={task.id}
                          id={`task-card-${task.id}`}
                          onClick={() => onSelectTask(task)}
                          className="bg-white border border-slate-150 rounded-xl p-3.5 shadow-xs hover:shadow-md hover:border-slate-300 transition-all duration-200 cursor-pointer group relative"
                        >
                          {/* Task Tag & Key */}
                          <div className="flex items-center justify-between mb-2">
                            <span className={`text-[9px] font-semibold px-2 py-0.5 rounded-full border ${getProjectBadgeColor(proj.color)}`}>
                              {proj.key} • {proj.name.substring(0, 12)}...
                            </span>
                            <span className="text-[9px] font-mono font-bold text-slate-400 group-hover:text-slate-600 transition">
                              {task.key}
                            </span>
                          </div>

                          {/* Task Title */}
                          <h5 className="text-xs font-semibold text-slate-800 leading-snug group-hover:text-indigo-600 transition mb-1.5 break-words">
                            {task.title}
                          </h5>

                          {/* Task description preview */}
                          {task.description && (
                            <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed mb-3">
                              {task.description}
                            </p>
                          )}

                          {/* Divider */}
                          <div className="border-t border-slate-100 my-2 pt-2.5 flex items-center justify-between">
                            
                            {/* Priority badge */}
                            <span className={`text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md border ${priority.style}`}>
                              {priority.text}
                            </span>

                            {/* Estimate and Assignee */}
                            <div className="flex items-center gap-2">
                              {task.estimate > 0 && (
                                <span className="text-[9px] font-mono text-slate-400 bg-slate-50 border border-slate-100 px-1.5 py-0.5 rounded" title="Story points estimate">
                                  {task.estimate} pts
                                </span>
                              )}
                              
                              <div className="relative shrink-0">
                                <img 
                                  src={task.assignee.avatar} 
                                  alt={task.assignee.name} 
                                  referrerPolicy="no-referrer"
                                  className="w-5 h-5 rounded-full object-cover border border-slate-200" 
                                />
                                <div className="absolute bottom-0 right-0 w-1.5 h-1.5 rounded-full bg-emerald-500 border border-white" />
                              </div>
                            </div>

                          </div>

                          {/* Super convenient rapid testing quick menu icons on hover */}
                          <div className="absolute top-2.5 right-2 opacity-0 group-hover:opacity-100 flex items-center gap-1 bg-white/90 backdrop-blur-xs pl-2 rounded-l-lg transition-all duration-200">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                cycleStatus(task);
                              }}
                              className="p-1 rounded text-slate-400 hover:text-indigo-600 hover:bg-slate-50"
                              title="Advance Status"
                            >
                              <ArrowRightLeft size={11} />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onDeleteTask(task.id);
                              }}
                              className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                              title="Delete Task"
                            >
                              <Trash2 size={11} />
                            </button>
                          </div>

                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Minimalist List View (Similar to Linear) */
        <div className="bg-white border border-slate-100 rounded-xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  <th className="py-3 px-4 w-10"></th>
                  <th className="py-3 px-2 w-24">Key</th>
                  <th className="py-3 px-3">Title</th>
                  <th className="py-3 px-3 w-32">Project</th>
                  <th className="py-3 px-3 w-28">Status</th>
                  <th className="py-3 px-3 w-24">Priority</th>
                  <th className="py-3 px-3 w-28">Due Date</th>
                  <th className="py-3 px-3 w-20">Estimate</th>
                  <th className="py-3 px-4 w-28">Assignee</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {filteredTasks.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="py-12 text-center text-slate-400">
                      No matching tasks found.
                    </td>
                  </tr>
                ) : (
                  filteredTasks.map((task) => {
                    const proj = getProjectDetails(task.projectId);
                    const priority = getPriorityBadge(task.priority);
                    const isCompleted = task.status === 'done';
                    return (
                      <tr 
                        key={task.id}
                        id={`task-row-${task.id}`}
                        onClick={() => onSelectTask(task)}
                        className="hover:bg-slate-50/50 transition cursor-pointer group"
                      >
                        <td className="py-3 px-4">
                          <button
                            onClick={(e) => handleToggleDone(task, e)}
                            className={`w-4.5 h-4.5 rounded-md border flex items-center justify-center transition cursor-pointer ${
                              isCompleted 
                                ? 'bg-emerald-500 border-emerald-500 text-white' 
                                : 'border-slate-300 hover:border-indigo-500 hover:bg-indigo-50/25'
                            }`}
                          >
                            {isCompleted && <CheckCircle size={12} />}
                          </button>
                        </td>

                        <td className="py-3 px-2 font-mono font-semibold text-[10px] text-slate-400 group-hover:text-slate-600 transition">
                          {task.key}
                        </td>

                        <td className="py-3 px-3 font-semibold text-slate-700">
                          <div className="flex flex-col">
                            <span className={`${isCompleted ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                              {task.title}
                            </span>
                            <span className="text-[10px] text-slate-400 font-normal line-clamp-1 mt-0.5 md:hidden">
                              {task.description}
                            </span>
                          </div>
                        </td>

                        <td className="py-3 px-3">
                          <span className={`text-[9px] font-semibold px-2 py-0.5 rounded-full border ${getProjectBadgeColor(proj.color)}`}>
                            {proj.key}
                          </span>
                        </td>

                        <td className="py-3 px-3">
                          <div className="flex items-center gap-1.5">
                            <span className={`w-2 h-2 rounded-full ${
                              task.status === 'backlog' ? 'bg-slate-400' :
                              task.status === 'todo' ? 'bg-blue-500' :
                              task.status === 'in_progress' ? 'bg-amber-500' :
                              task.status === 'in_review' ? 'bg-purple-500' : 'bg-emerald-500'
                            }`} />
                            <span className="text-[10px] font-medium text-slate-600 capitalize">
                              {task.status.replace('_', ' ')}
                            </span>
                          </div>
                        </td>

                        <td className="py-3 px-3">
                          <span className={`text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border ${priority.style}`}>
                            {priority.text}
                          </span>
                        </td>

                        <td className="py-3 px-3 text-slate-500 font-mono text-[10px]">
                          {task.dueDate}
                        </td>

                        <td className="py-3 px-3">
                          <span className="text-[10px] font-mono text-slate-500 bg-slate-50 border border-slate-100 px-1.5 py-0.5 rounded">
                            {task.estimate} pts
                          </span>
                        </td>

                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <img 
                              src={task.assignee.avatar} 
                              alt={task.assignee.name} 
                              referrerPolicy="no-referrer"
                              className="w-5 h-5 rounded-full object-cover border border-slate-100" 
                            />
                            <span className="text-[10px] text-slate-600 truncate max-w-[80px]">
                              {task.assignee.name.split(' ')[0]}
                            </span>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
