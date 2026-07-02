import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import TopHeader from './components/TopHeader';
import AnalyticsSummary from './components/AnalyticsSummary';
import InteractiveCharts from './components/InteractiveCharts';
import TaskManager from './components/TaskManager';
import ActivityFeed from './components/ActivityFeed';
import TaskDetailDrawer from './components/TaskDetailDrawer';
import NewTaskModal from './components/NewTaskModal';
import NewProjectModal from './components/NewProjectModal';
import CommandPalette from './components/CommandPalette';
import TeamList from './components/TeamList';

import { 
  INITIAL_PROJECTS, 
  INITIAL_TASKS, 
  INITIAL_ACTIVITIES, 
  INITIAL_NOTIFICATIONS, 
  TEAM_MEMBERS,
  CURRENT_USER 
} from './data';
import { Project, Task, Activity, Notification, User, TaskStatus } from './types';
import { 
  Sparkles, 
  CheckSquare, 
  Activity as ActivityIcon, 
  Layers, 
  ChevronRight, 
  Calendar,
  AlertTriangle,
  FolderOpen,
  ArrowRight,
  Plus
} from 'lucide-react';

export default function App() {
  // State initialization with localStorage fallbacks
  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('vertex_projects');
    return saved ? JSON.parse(saved) : INITIAL_PROJECTS;
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('vertex_tasks');
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });

  const [activities, setActivities] = useState<Activity[]>(() => {
    const saved = localStorage.getItem('vertex_activities');
    return saved ? JSON.parse(saved) : INITIAL_ACTIVITIES;
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem('vertex_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [teamMembers, setTeamMembers] = useState<User[]>(() => {
    const saved = localStorage.getItem('vertex_team_members');
    return saved ? JSON.parse(saved) : TEAM_MEMBERS;
  });

  // App navigation & layout states
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Modals visibility states
  const [isNewTaskOpen, setIsNewTaskOpen] = useState(false);
  const [isNewProjectOpen, setIsNewProjectOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  // Sync state with localStorage
  useEffect(() => {
    localStorage.setItem('vertex_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('vertex_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('vertex_activities', JSON.stringify(activities));
  }, [activities]);

  useEffect(() => {
    localStorage.setItem('vertex_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('vertex_team_members', JSON.stringify(teamMembers));
  }, [teamMembers]);

  // Bind keybind ⌘K or Ctrl+K for command palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Handlers for task mutation
  const handleAddTask = (newTaskData: Omit<Task, 'id' | 'key' | 'createdAt'>) => {
    const assocProj = projects.find(p => p.id === newTaskData.projectId);
    const projKey = assocProj ? assocProj.key : 'TASK';
    
    // Find highest index for key increments
    const projTasks = tasks.filter(t => t.projectId === newTaskData.projectId);
    const numbers = projTasks.map(t => {
      const parts = t.key.split('-');
      return parts.length > 1 ? parseInt(parts[1], 10) : 100;
    });
    const nextNumber = numbers.length > 0 ? Math.max(...numbers) + 1 : 101;

    const newTask: Task = {
      ...newTaskData,
      id: `t-${Date.now()}`,
      key: `${projKey}-${nextNumber}`,
      createdAt: new Date().toISOString().split('T')[0]
    };

    setTasks(prev => [newTask, ...prev]);

    // Push Activity
    const newActivity: Activity = {
      id: `act-${Date.now()}`,
      type: 'task_created',
      user: CURRENT_USER,
      message: 'created task',
      timestamp: 'Just now',
      entityName: newTask.title
    };
    setActivities(prev => [newActivity, ...prev]);

    // Update project stats counter
    setProjects(prevProjs => 
      prevProjs.map(p => 
        p.id === newTaskData.projectId ? { ...p, taskCount: p.taskCount + 1 } : p
      )
    );
  };

  const handleUpdateTask = (updatedTask: Task) => {
    setTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t));

    // If task was selected, update detail card in real time
    if (selectedTask?.id === updatedTask.id) {
      setSelectedTask(updatedTask);
    }

    // Add status activity if shifted
    const oldTask = tasks.find(t => t.id === updatedTask.id);
    if (oldTask && oldTask.status !== updatedTask.status) {
      const newActivity: Activity = {
        id: `act-${Date.now()}`,
        type: updatedTask.status === 'done' ? 'task_completed' : 'status_changed',
        user: CURRENT_USER,
        message: updatedTask.status === 'done' ? 'completed task' : `moved to ${updatedTask.status.replace('_', ' ')}`,
        timestamp: 'Just now',
        entityName: updatedTask.title
      };
      setActivities(prev => [newActivity, ...prev]);
    }
  };

  const handleDeleteTask = (id: string) => {
    const taskToDelete = tasks.find(t => t.id === id);
    setTasks(prev => prev.filter(t => t.id !== id));
    if (selectedTask?.id === id) {
      setSelectedTask(null);
    }

    if (taskToDelete) {
      setProjects(prevProjs => 
        prevProjs.map(p => 
          p.id === taskToDelete.projectId ? { ...p, taskCount: Math.max(0, p.taskCount - 1) } : p
        )
      );
    }
  };

  // Handlers for project mutation
  const handleAddProject = (newProjData: Omit<Project, 'id' | 'progress' | 'memberCount' | 'taskCount'>) => {
    const newProject: Project = {
      ...newProjData,
      id: `p-${Date.now()}`,
      progress: 0,
      memberCount: 1,
      taskCount: 0
    };

    setProjects(prev => [...prev, newProject]);

    // Push activity log
    const newActivity: Activity = {
      id: `act-${Date.now()}`,
      type: 'project_created',
      user: CURRENT_USER,
      message: 'initialized project',
      timestamp: 'Just now',
      entityName: newProject.name
    };
    setActivities(prev => [newActivity, ...prev]);
  };

  // Team Invite Handler
  const handleAddMember = (newMemData: Omit<User, 'id'>) => {
    const newMember: User = {
      ...newMemData,
      id: `u-${Date.now()}`
    };
    setTeamMembers(prev => [...prev, newMember]);
  };

  // Notifications manipulation
  const handleMarkNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const handleClearAllNotifications = () => {
    setNotifications([]);
  };

  // Select project from sidebar or palette
  const handleSelectProject = (projId: string) => {
    setSelectedProjectId(projId);
    setActiveTab('project-detail');
  };

  // Dynamic simulation of teamwork activity
  const handleTriggerRandomActivity = () => {
    const randomTeamUser = teamMembers[Math.floor(Math.random() * teamMembers.length)];
    if (randomTeamUser.id === CURRENT_USER.id) return; // Keep it realistic

    const actionPool = [
      {
        type: 'status_changed',
        message: 'moved task to In Review',
        notifTitle: 'Task awaiting code review',
        notifBody: `${randomTeamUser.name} pushed code to review queue.`
      },
      {
        type: 'comment_added',
        message: 'commented on architectural requirements',
        notifTitle: 'New reply from partner',
        notifBody: `${randomTeamUser.name}: "Agreed. Let's schedule the compliance scan."`
      },
      {
        type: 'task_completed',
        message: 'completed milestone deliverable',
        notifTitle: 'Milestone resolved!',
        notifBody: `${randomTeamUser.name} resolved a high priority webhook task.`
      }
    ];

    const pickAction = actionPool[Math.floor(Math.random() * actionPool.length)];
    const randomTask = tasks[Math.floor(Math.random() * tasks.length)];

    // Push simulated activity
    const newActivity: Activity = {
      id: `act-${Date.now()}`,
      type: pickAction.type as any,
      user: randomTeamUser,
      message: pickAction.message,
      timestamp: '1 min ago',
      entityName: randomTask.title
    };

    setActivities(prev => [newActivity, ...prev]);

    // Push simulated notification
    const newNotif: Notification = {
      id: `n-${Date.now()}`,
      title: pickAction.notifTitle,
      message: pickAction.notifBody,
      read: false,
      type: pickAction.type === 'task_completed' ? 'update' : 'mention',
      timestamp: 'Just now'
    };

    setNotifications(prev => [newNotif, ...prev]);

    // Optionally update task status in state if status_changed is simulated
    if (pickAction.type === 'status_changed') {
      const updatedTask = { ...randomTask, status: 'in_review' as TaskStatus };
      setTasks(prev => prev.map(t => t.id === randomTask.id ? updatedTask : t));
    } else if (pickAction.type === 'task_completed') {
      const updatedTask = { ...randomTask, status: 'done' as TaskStatus };
      setTasks(prev => prev.map(t => t.id === randomTask.id ? updatedTask : t));
    }
  };

  // Get tasks specific to the selected project
  const currentProject = projects.find(p => p.id === selectedProjectId);
  const projectTasks = tasks.filter(t => t.projectId === selectedProjectId);

  // Highest priority tasks for Overview Dashboard (Urgent / High)
  const priorityFocusTasks = tasks
    .filter(t => t.priority === 'urgent' || t.priority === 'high')
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans antialiased text-slate-800">
      
      {/* 1. Sidebar Left */}
      <Sidebar 
        projects={projects}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedProjectId={selectedProjectId}
        setSelectedProjectId={setSelectedProjectId}
        currentUser={CURRENT_USER}
        onOpenNewProjectModal={() => setIsNewProjectOpen(true)}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />

      {/* 2. Main content viewport */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        
        {/* Top bar search and notifications */}
        <TopHeader 
          notifications={notifications}
          onMarkNotificationRead={handleMarkNotificationRead}
          onClearAllNotifications={handleClearAllNotifications}
          onOpenNewTaskModal={() => setIsNewTaskOpen(true)}
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          isSidebarOpen={isSidebarOpen}
          onSearch={(val) => {
            setSearchQuery(val);
            setActiveTab('tasks'); // jump to task management instantly on typing search query!
          }}
          searchQuery={searchQuery}
          teamMembers={teamMembers}
          onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        />

        {/* Dynamic Inner views container */}
        <main className="flex-1 p-6 space-y-6 max-w-7xl w-full mx-auto">
          
          {/* Active view switcher */}
          {activeTab === 'dashboard' && (
            <>
              {/* Header block */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="font-display font-bold text-xl text-slate-900 tracking-tight">Welcome back, Sarah</h1>
                    <span className="bg-indigo-50 border border-indigo-100 text-indigo-600 font-semibold text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Sparkles size={10} className="animate-spin" />
                      Vertex Analytics Core
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">Workspace stats are in healthy parameters. You have {tasks.filter(t => t.status !== 'done' && t.assignee.id === CURRENT_USER.id).length} pending items.</p>
                </div>

                <div className="flex gap-2.5">
                  <button
                    onClick={() => setIsNewProjectOpen(true)}
                    className="px-3.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-800 hover:border-slate-300 transition duration-150 cursor-pointer flex items-center gap-1.5"
                  >
                    <Plus size={14} />
                    New Project
                  </button>
                  <button
                    onClick={() => setIsNewTaskOpen(true)}
                    className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-xs font-semibold text-white shadow-xs hover:shadow-md transition duration-150 cursor-pointer flex items-center gap-1.5"
                  >
                    <CheckSquare size={14} />
                    Create Task
                  </button>
                </div>
              </div>

              {/* Analytics grid row */}
              <AnalyticsSummary tasks={tasks} projects={projects} />

              {/* Rich dual visual charts row */}
              <InteractiveCharts />

              {/* Two Column Layout: Focus tasks vs Activity feed */}
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                
                {/* Left side: Priority task list focus (3/5 width) */}
                <div className="lg:col-span-3 space-y-6">
                  
                  {/* Task focus list */}
                  <div className="bg-white border border-slate-100 rounded-xl p-5 hover:border-slate-200 transition duration-300 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-display font-semibold text-sm text-slate-800 flex items-center gap-2">
                          <AlertTriangle size={15} className="text-amber-500 animate-pulse" />
                          High-Priority Action Sprints
                        </h3>
                        <p className="text-[11px] text-slate-400 mt-0.5">Critical scope milestones requiring immediate executive resolving</p>
                      </div>
                      
                      <button 
                        onClick={() => setActiveTab('tasks')}
                        className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition flex items-center gap-1"
                      >
                        All Tasks
                        <ChevronRight size={14} />
                      </button>
                    </div>

                    <div className="divide-y divide-slate-150">
                      {priorityFocusTasks.map((task) => (
                        <div 
                          key={task.id}
                          onClick={() => setSelectedTask(task)}
                          className="py-3 flex items-center justify-between gap-3 hover:bg-slate-50/50 transition cursor-pointer px-1 rounded-lg"
                        >
                          <div className="flex items-center gap-3 overflow-hidden">
                            <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
                            <div className="overflow-hidden">
                              <h4 className="text-xs font-semibold text-slate-800 truncate leading-snug">{task.title}</h4>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-[9px] font-mono font-bold text-slate-400 uppercase">{task.key}</span>
                                <span className="text-slate-300 text-[10px]">•</span>
                                <span className="text-[10px] text-slate-500">{task.assignee.name}</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2.5">
                            <span className="text-[9px] font-mono text-slate-400 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded">
                              Due {task.dueDate}
                            </span>
                            <span className="text-[9px] font-bold text-rose-600 bg-rose-50 border border-rose-100 px-2 py-0.5 rounded-full uppercase tracking-wider">
                              {task.priority}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Projects bento block */}
                  <div className="bg-white border border-slate-100 rounded-xl p-5 hover:border-slate-200 transition duration-300 shadow-sm">
                    <h3 className="font-display font-semibold text-sm text-slate-800 mb-1 flex items-center gap-2">
                      <Layers size={15} className="text-indigo-600" />
                      Active Workspace Initiatives
                    </h3>
                    <p className="text-[11px] text-slate-400 mb-4">Milestones, completion status, and effort ratios for active groups</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {projects.slice(0, 4).map((p) => (
                        <div 
                          key={p.id}
                          onClick={() => handleSelectProject(p.id)}
                          className="p-4 border border-slate-150 rounded-xl hover:border-indigo-200 hover:shadow-md transition duration-200 cursor-pointer group"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="text-xs font-bold text-slate-800 group-hover:text-indigo-600 transition truncate">{p.name}</h4>
                            <span className="text-[9px] font-mono text-indigo-600 bg-indigo-50 border border-indigo-100 px-1.5 py-0.5 rounded font-bold">
                              {p.key}
                            </span>
                          </div>
                          
                          {/* Progress slider bar */}
                          <div className="space-y-1">
                            <div className="flex justify-between text-[10px]">
                              <span className="text-slate-400 font-medium">Progress</span>
                              <span className="font-bold text-slate-700">{p.progress}%</span>
                            </div>
                            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-indigo-600 rounded-full transition-all duration-300"
                                style={{ width: `${p.progress}%` }}
                              />
                            </div>
                          </div>

                          <div className="flex justify-between items-center mt-3 pt-2.5 border-t border-slate-50 text-[10px] text-slate-400 font-sans">
                            <span>{p.taskCount} tasks logged</span>
                            <span className="flex items-center gap-1 text-indigo-500 font-semibold group-hover:underline">
                              Manage project
                              <ArrowRight size={10} />
                            </span>
                          </div>

                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Right side: Realtime collaboration activity log (2/5 width) */}
                <div className="lg:col-span-2">
                  <ActivityFeed 
                    activities={activities}
                    onTriggerRandomActivity={handleTriggerRandomActivity}
                  />
                </div>

              </div>
            </>
          )}

          {activeTab === 'tasks' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="font-display font-bold text-xl text-slate-900 tracking-tight">Milestone Task Registry</h1>
                  <p className="text-xs text-slate-400 mt-1">Assign roles, manage active status boards, filter estimates, and inspect deliverables</p>
                </div>
                
                <button
                  onClick={() => setIsNewTaskOpen(true)}
                  className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-sans font-semibold text-xs px-3.5 py-2 rounded-lg shadow-sm hover:shadow-md transition duration-200 cursor-pointer"
                >
                  <Plus size={15} />
                  New Task
                </button>
              </div>

              <TaskManager 
                tasks={tasks}
                projects={projects}
                teamMembers={teamMembers}
                onAddTask={handleAddTask}
                onUpdateTask={handleUpdateTask}
                onDeleteTask={handleDeleteTask}
                onSelectTask={setSelectedTask}
              />
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display font-bold text-xl text-slate-900 tracking-tight">Workspace Data Intelligence</h1>
                <p className="text-xs text-slate-400 mt-1">Establish velocity standards, inspect project allocations, and review sprint burndown trajectories</p>
              </div>

              {/* Complete analytics layout */}
              <AnalyticsSummary tasks={tasks} projects={projects} />
              <InteractiveCharts />

              {/* Fictional report parameters */}
              <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm">
                <h3 className="font-display font-semibold text-xs text-slate-800 mb-3 uppercase tracking-wider">Historical Team Velocity (Weekly Sprints)</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                  <div className="p-4 border border-slate-100 rounded-xl bg-slate-50/50">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Average Scope Cycle Time</span>
                    <span className="font-display font-bold text-xl text-slate-800 block mt-1">3.4 Days</span>
                    <span className="text-[10px] text-emerald-600 bg-emerald-50 border border-emerald-100 rounded px-1.5 py-0.5 mt-2 inline-block font-bold">12% Faster</span>
                  </div>

                  <div className="p-4 border border-slate-100 rounded-xl bg-slate-50/50">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Scope Burn Rate</span>
                    <span className="font-display font-bold text-xl text-slate-800 block mt-1">14.8 Pts / Spt</span>
                    <span className="text-[10px] text-slate-500 bg-slate-100 border border-slate-200 rounded px-1.5 py-0.5 mt-2 inline-block font-semibold">Optimal Range</span>
                  </div>

                  <div className="p-4 border border-slate-100 rounded-xl bg-slate-50/50">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Vulnerability SLA Compliance</span>
                    <span className="font-display font-bold text-xl text-slate-800 block mt-1">100% Secure</span>
                    <span className="text-[10px] text-indigo-600 bg-indigo-50 border border-indigo-100 rounded px-1.5 py-0.5 mt-2 inline-block font-bold">SOC2 Cert Ready</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'team' && (
            <div className="space-y-5">
              <div>
                <h1 className="font-display font-bold text-xl text-slate-900 tracking-tight">Active Workspace Collaborators</h1>
                <p className="text-xs text-slate-400 mt-1">Manage team permissions, authorize work access keys, invite colleagues, and audit roles</p>
              </div>

              <TeamList 
                members={teamMembers}
                onAddMember={handleAddMember}
              />
            </div>
          )}

          {/* Project detail tab */}
          {activeTab === 'project-detail' && currentProject && (
            <div className="space-y-6">
              
              {/* Back navigation */}
              <button 
                onClick={() => {
                  setActiveTab('dashboard');
                  setSelectedProjectId(null);
                }}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition flex items-center gap-1 cursor-pointer"
              >
                ← Back to Overview
              </button>

              {/* Project Title Block */}
              <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`w-3 h-3 rounded-full ${
                        currentProject.color === 'indigo' ? 'bg-indigo-500' :
                        currentProject.color === 'blue' ? 'bg-blue-500' :
                        currentProject.color === 'purple' ? 'bg-purple-500' : 'bg-emerald-500'
                      }`} />
                      <h1 className="font-display font-bold text-xl text-slate-900 tracking-tight">{currentProject.name}</h1>
                      <span className="text-xs font-mono font-bold text-slate-400 bg-slate-50 border border-slate-100 px-2 py-0.5 rounded">
                        Key: {currentProject.key}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-2 max-w-2xl leading-relaxed">{currentProject.description}</p>
                  </div>

                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-slate-400 font-semibold uppercase tracking-wider text-[10px]">Category:</span>
                    <span className="bg-indigo-50 border border-indigo-100 text-indigo-600 font-bold px-2.5 py-1 rounded-full uppercase tracking-wider text-[9px]">
                      {currentProject.category}
                    </span>
                  </div>
                </div>

                <div className="border-t border-slate-100 my-5 pt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Project Progress</span>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-indigo-600 rounded-full transition-all"
                          style={{ width: `${currentProject.progress}%` }}
                        />
                      </div>
                      <span className="text-xs font-bold text-slate-700">{currentProject.progress}%</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Associated Tasks</span>
                    <span className="font-display font-bold text-base text-slate-800 block mt-1">{projectTasks.length} Milestones</span>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Project Health Index</span>
                    <span className="font-display font-bold text-base text-emerald-600 block mt-1">Excellent (SOC2 Compliant)</span>
                  </div>
                </div>
              </div>

              {/* Tasks specific to this project */}
              <div>
                <h3 className="font-display font-semibold text-sm text-slate-800 mb-4">Milestone Tasks inside {currentProject.name}</h3>
                
                <TaskManager 
                  tasks={projectTasks}
                  projects={[currentProject]}
                  teamMembers={teamMembers}
                  onAddTask={handleAddTask}
                  onUpdateTask={handleUpdateTask}
                  onDeleteTask={handleDeleteTask}
                  onSelectTask={setSelectedTask}
                />
              </div>

            </div>
          )}

        </main>
      </div>

      {/* 3. Global Floating Flyout Drawers and Modals */}
      
      {/* Task Detail Slide-over drawer */}
      <TaskDetailDrawer 
        task={selectedTask}
        onClose={() => setSelectedTask(null)}
        projects={projects}
        teamMembers={teamMembers}
        onUpdateTask={handleUpdateTask}
        onDeleteTask={handleDeleteTask}
      />

      {/* New Task creation Modal popover */}
      <NewTaskModal 
        isOpen={isNewTaskOpen}
        onClose={() => setIsNewTaskOpen(false)}
        projects={projects}
        teamMembers={teamMembers}
        onAddTask={handleAddTask}
      />

      {/* New Project creation Modal popover */}
      <NewProjectModal 
        isOpen={isNewProjectOpen}
        onClose={() => setIsNewProjectOpen(false)}
        onAddProject={handleAddProject}
      />

      {/* Command Palette popup widget */}
      <CommandPalette 
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        tasks={tasks}
        projects={projects}
        onSelectTask={setSelectedTask}
        onSelectProject={handleSelectProject}
        setActiveTab={setActiveTab}
        onOpenNewTask={() => setIsNewTaskOpen(true)}
        onOpenNewProject={() => setIsNewProjectOpen(true)}
      />

    </div>
  );
}
