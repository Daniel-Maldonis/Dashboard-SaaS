import React, { useState } from 'react';
import { X, Check, ClipboardList, Info } from 'lucide-react';
import { Project, User, TaskPriority, TaskStatus, Task } from '../types';

interface NewTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  projects: Project[];
  teamMembers: User[];
  onAddTask: (task: Omit<Task, 'id' | 'key' | 'createdAt'>) => void;
}

export default function NewTaskModal({
  isOpen,
  onClose,
  projects,
  teamMembers,
  onAddTask
}: NewTaskModalProps) {
  if (!isOpen) return null;

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [projectId, setProjectId] = useState(projects[0]?.id || '');
  const [assigneeId, setAssigneeId] = useState(teamMembers[0]?.id || '');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [status, setStatus] = useState<TaskStatus>('todo');
  const [dueDate, setDueDate] = useState('2026-07-15');
  const [estimate, setEstimate] = useState(3);
  const [tagsInput, setTagsInput] = useState('Frontend, Feature');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('Task Title is required');
      return;
    }

    const selectedAssignee = teamMembers.find(m => m.id === assigneeId) || teamMembers[0];
    const tags = tagsInput
      .split(',')
      .map(t => t.trim())
      .filter(t => t.length > 0);

    onAddTask({
      title: title.trim(),
      description: description.trim(),
      projectId,
      status,
      priority,
      assignee: selectedAssignee,
      dueDate,
      estimate: Number(estimate) || 1,
      tags
    });

    // Reset Form
    setTitle('');
    setDescription('');
    setTagsInput('Frontend, Feature');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Semi-transparent Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity" 
        onClick={onClose} 
      />

      {/* Modal Card */}
      <div className="bg-white rounded-2xl border border-slate-150 max-w-lg w-full overflow-hidden shadow-2xl relative z-10 animate-in zoom-in-95 duration-200">
        
        {/* Title */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ClipboardList className="text-indigo-600" size={18} />
            <h3 className="font-display font-semibold text-sm text-slate-800">Create New Epic Task</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {error && (
            <div className="bg-rose-50 text-rose-600 text-xs p-3 rounded-lg border border-rose-100 flex items-center gap-2">
              <Info size={14} />
              {error}
            </div>
          )}

          {/* Title */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Task Title *</label>
            <input
              id="new-task-title-input"
              type="text"
              placeholder="e.g. Integrate custom billing portal widgets"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full text-xs text-slate-700 p-2.5 bg-slate-50 border border-slate-150 rounded-lg focus:bg-white focus:outline-none focus:border-indigo-500 transition"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Detailed Description</label>
            <textarea
              placeholder="Provide a thorough, high-level summary of the required design changes and API endpoints..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full text-xs text-slate-700 p-2.5 bg-slate-50 border border-slate-150 rounded-lg focus:bg-white focus:outline-none focus:border-indigo-500 transition"
            />
          </div>

          {/* Grid fields */}
          <div className="grid grid-cols-2 gap-4">
            
            {/* Project Selection */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Project</label>
              <select
                id="new-task-project"
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
                className="w-full text-xs text-slate-700 p-2.5 bg-slate-50 border border-slate-150 rounded-lg focus:bg-white focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                {projects.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>

            {/* Assignee Selection */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Assignee</label>
              <select
                id="new-task-assignee"
                value={assigneeId}
                onChange={(e) => setAssigneeId(e.target.value)}
                className="w-full text-xs text-slate-700 p-2.5 bg-slate-50 border border-slate-150 rounded-lg focus:bg-white focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                {teamMembers.map(m => (
                  <option key={m.id} value={m.id}>{m.name} ({m.role})</option>
                ))}
              </select>
            </div>

          </div>

          {/* Additional controls */}
          <div className="grid grid-cols-2 gap-4">
            
            {/* Priority Selection */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Priority</label>
              <select
                id="new-task-priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value as TaskPriority)}
                className="w-full text-xs text-slate-700 p-2.5 bg-slate-50 border border-slate-150 rounded-lg focus:bg-white focus:outline-none cursor-pointer"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>

            {/* Status Selection */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Status</label>
              <select
                id="new-task-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as TaskStatus)}
                className="w-full text-xs text-slate-700 p-2.5 bg-slate-50 border border-slate-150 rounded-lg focus:bg-white focus:outline-none cursor-pointer"
              >
                <option value="backlog">Backlog</option>
                <option value="todo">To Do</option>
                <option value="in_progress">In Progress</option>
                <option value="in_review">In Review</option>
                <option value="done">Done</option>
              </select>
            </div>

          </div>

          <div className="grid grid-cols-2 gap-4">
            
            {/* Due Date */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Due Date</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full text-xs text-slate-700 p-2.5 bg-slate-50 border border-slate-150 rounded-lg focus:bg-white focus:outline-none font-mono"
              />
            </div>

            {/* Estimate story points */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Estimate (Pts)</label>
              <input
                type="number"
                min="1"
                max="21"
                value={estimate}
                onChange={(e) => setEstimate(Number(e.target.value))}
                className="w-full text-xs text-slate-700 p-2.5 bg-slate-50 border border-slate-150 rounded-lg focus:bg-white focus:outline-none font-mono"
              />
            </div>

          </div>

          {/* Tags */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Tags (comma separated)</label>
            <input
              type="text"
              placeholder="e.g. Backend, Security, Billing"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              className="w-full text-xs text-slate-700 p-2.5 bg-slate-50 border border-slate-150 rounded-lg focus:bg-white focus:outline-none focus:border-indigo-500 transition"
            />
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-500 hover:text-slate-700 hover:bg-slate-50 border border-slate-200 rounded-lg transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              id="btn-create-task-submit"
              className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm hover:shadow transition cursor-pointer"
            >
              Create Task
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
