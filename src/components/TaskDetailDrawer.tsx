import React, { useState } from 'react';
import { 
  X, 
  User, 
  Calendar, 
  Tag, 
  CheckCircle, 
  AlertCircle, 
  MoreHorizontal, 
  MessageSquare, 
  Send,
  Trash2,
  Bookmark,
  ExternalLink,
  Plus,
  Edit
} from 'lucide-react';
import { Task, Project, User as TeamUser, TaskPriority, TaskStatus } from '../types';

interface TaskDetailDrawerProps {
  task: Task | null;
  onClose: () => void;
  projects: Project[];
  teamMembers: TeamUser[];
  onUpdateTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
}

interface Comment {
  id: string;
  user: TeamUser;
  text: string;
  timestamp: string;
}

export default function TaskDetailDrawer({
  task,
  onClose,
  projects,
  teamMembers,
  onUpdateTask,
  onDeleteTask
}: TaskDetailDrawerProps) {
  if (!task) return null;

  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState<Comment[]>([
    {
      id: 'c-1',
      user: teamMembers[2], // Elena
      text: "The Figma files have been refreshed and tokens exported. Let me know if we need another review.",
      timestamp: 'Yesterday at 3:45 PM'
    },
    {
      id: 'c-2',
      user: teamMembers[3], // Marcus
      text: "I am double-checking the web signature integrations, they look secure. Will push updates by tonight.",
      timestamp: 'Today at 9:15 AM'
    }
  ]);

  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);
  const [editedDesc, setEditedDesc] = useState(task.description);
  const [editedPriority, setEditedPriority] = useState(task.priority);
  const [editedStatus, setEditedStatus] = useState(task.status);
  const [editedAssigneeId, setEditedAssigneeId] = useState(task.assignee.id);

  // Sync edits if task changes
  React.useEffect(() => {
    setEditedTitle(task.title);
    setEditedDesc(task.description);
    setEditedPriority(task.priority);
    setEditedStatus(task.status);
    setEditedAssigneeId(task.assignee.id);
    setIsEditing(false);
  }, [task]);

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    
    const newComment: Comment = {
      id: `comm-${Date.now()}`,
      user: teamMembers[0], // Current Sarah
      text: commentText,
      timestamp: 'Just now'
    };
    
    setComments([...comments, newComment]);
    setCommentText('');
  };

  const handleSaveChanges = () => {
    const selectedAssignee = teamMembers.find(m => m.id === editedAssigneeId) || task.assignee;
    const updatedTask: Task = {
      ...task,
      title: editedTitle,
      description: editedDesc,
      priority: editedPriority,
      status: editedStatus,
      assignee: selectedAssignee
    };
    onUpdateTask(updatedTask);
    setIsEditing(false);
  };

  const currentProject = projects.find(p => p.id === task.projectId);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Dimmed backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Flyout panel */}
      <div className="relative w-full max-w-lg h-full bg-white shadow-2xl flex flex-col justify-between z-10 animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-slate-400">{task.key}</span>
            <span className="text-slate-200">•</span>
            <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded">
              {currentProject?.name || 'General Project'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onDeleteTask(task.id);
                onClose();
              }}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
              title="Delete task"
            >
              <Trash2 size={15} />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Scrollable Body content */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {isEditing ? (
            /* Editing State Form */
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Task Title</label>
                <input
                  type="text"
                  value={editedTitle}
                  onChange={(e) => setEditedTitle(e.target.value)}
                  className="w-full text-sm font-semibold text-slate-800 p-2.5 border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Description</label>
                <textarea
                  value={editedDesc}
                  onChange={(e) => setEditedDesc(e.target.value)}
                  rows={4}
                  className="w-full text-xs text-slate-600 p-2.5 border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Status</label>
                  <select
                    value={editedStatus}
                    onChange={(e) => setEditedStatus(e.target.value as TaskStatus)}
                    className="w-full text-xs text-slate-700 p-2 border border-slate-200 rounded-lg focus:outline-none"
                  >
                    <option value="backlog">Backlog</option>
                    <option value="todo">To Do</option>
                    <option value="in_progress">In Progress</option>
                    <option value="in_review">In Review</option>
                    <option value="done">Done</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Priority</label>
                  <select
                    value={editedPriority}
                    onChange={(e) => setEditedPriority(e.target.value as TaskPriority)}
                    className="w-full text-xs text-slate-700 p-2 border border-slate-200 rounded-lg focus:outline-none"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Assignee</label>
                <select
                  value={editedAssigneeId}
                  onChange={(e) => setEditedAssigneeId(e.target.value)}
                  className="w-full text-xs text-slate-700 p-2 border border-slate-200 rounded-lg focus:outline-none"
                >
                  {teamMembers.map(m => (
                    <option key={m.id} value={m.id}>{m.name} ({m.role})</option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  onClick={() => setIsEditing(false)}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-500 text-xs font-semibold hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveChanges}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700"
                >
                  Save Changes
                </button>
              </div>
            </div>
          ) : (
            /* Standard View State */
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                    task.priority === 'urgent' ? 'bg-rose-50 text-rose-600 border-rose-100' :
                    task.priority === 'high' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                    task.priority === 'medium' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                    'bg-slate-50 text-slate-500 border-slate-100'
                  }`}>
                    {task.priority} Priority
                  </span>
                  
                  <button
                    onClick={() => setIsEditing(true)}
                    className="flex items-center gap-1 text-[11px] font-semibold text-indigo-600 hover:text-indigo-800 transition"
                  >
                    <Edit size={12} />
                    Edit Task
                  </button>
                </div>

                <h2 className="text-base font-bold text-slate-900 leading-snug">
                  {task.title}
                </h2>
              </div>

              {/* Attributes block */}
              <div className="bg-slate-50 rounded-xl p-4 space-y-3.5 border border-slate-100 text-xs">
                <div className="grid grid-cols-3 gap-2">
                  <span className="text-slate-400 font-medium">Assignee</span>
                  <div className="col-span-2 flex items-center gap-2.5">
                    <img 
                      src={task.assignee.avatar} 
                      alt={task.assignee.name} 
                      referrerPolicy="no-referrer"
                      className="w-5.5 h-5.5 rounded-full object-cover" 
                    />
                    <div>
                      <div className="font-semibold text-slate-700">{task.assignee.name}</div>
                      <div className="text-[10px] text-slate-400">{task.assignee.role}</div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <span className="text-slate-400 font-medium">Due Date</span>
                  <span className="col-span-2 text-slate-700 font-mono font-medium flex items-center gap-1.5">
                    <Calendar size={13} className="text-slate-400" />
                    {task.dueDate}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <span className="text-slate-400 font-medium">Status</span>
                  <span className="col-span-2 text-slate-700 font-medium flex items-center gap-1.5 capitalize">
                    <span className={`w-2 h-2 rounded-full ${
                      task.status === 'backlog' ? 'bg-slate-400' :
                      task.status === 'todo' ? 'bg-blue-500' :
                      task.status === 'in_progress' ? 'bg-amber-500' :
                      task.status === 'in_review' ? 'bg-purple-500' : 'bg-emerald-500'
                    }`} />
                    {task.status.replace('_', ' ')}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <span className="text-slate-400 font-medium">Estimate</span>
                  <span className="col-span-2 text-slate-700 font-medium">
                    {task.estimate} story points (Fibonacci)
                  </span>
                </div>

                {task.tags.length > 0 && (
                  <div className="grid grid-cols-3 gap-2">
                    <span className="text-slate-400 font-medium">Tags</span>
                    <div className="col-span-2 flex flex-wrap gap-1">
                      {task.tags.map((tag, idx) => (
                        <span key={idx} className="bg-slate-200/50 text-slate-600 text-[10px] px-2 py-0.5 rounded font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Task description */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Description</h4>
                <p className="text-xs text-slate-600 leading-relaxed bg-white border border-slate-50 p-3 rounded-lg font-sans whitespace-pre-line">
                  {task.description || "No description provided for this milestone task."}
                </p>
              </div>

              <div className="border-t border-slate-100 my-4" />

              {/* Comments block */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <MessageSquare size={14} className="text-slate-400" />
                  Activity & Discussion ({comments.length})
                </h4>

                {/* Comment input form */}
                <form onSubmit={handlePostComment} className="flex gap-2.5 items-end">
                  <input
                    type="text"
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Write a status update or reply..."
                    className="flex-1 text-xs text-slate-700 p-2.5 bg-slate-50 hover:bg-slate-100/50 focus:bg-white focus:outline-none border border-slate-200 rounded-lg focus:border-indigo-500 transition"
                  />
                  <button
                    type="submit"
                    className="p-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition cursor-pointer shrink-0"
                    title="Send comment"
                  >
                    <Send size={14} />
                  </button>
                </form>

                {/* Comments stack */}
                <div className="space-y-3.5 pt-1">
                  {comments.map((comm) => (
                    <div key={comm.id} className="flex gap-3 bg-slate-50/50 hover:bg-slate-50 p-3 rounded-xl border border-slate-100/60 transition">
                      <img 
                        src={comm.user.avatar} 
                        alt={comm.user.name} 
                        referrerPolicy="no-referrer"
                        className="w-7 h-7 rounded-full object-cover border border-slate-200" 
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-slate-800">{comm.user.name}</span>
                          <span className="text-[9px] font-mono text-slate-400">{comm.timestamp}</span>
                        </div>
                        <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                          {comm.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
