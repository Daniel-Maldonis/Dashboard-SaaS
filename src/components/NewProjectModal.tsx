import React, { useState } from 'react';
import { X, FolderHeart, Info } from 'lucide-react';
import { Project } from '../types';

interface NewProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProject: (project: Omit<Project, 'id' | 'progress' | 'memberCount' | 'taskCount'>) => void;
}

export default function NewProjectModal({
  isOpen,
  onClose,
  onAddProject
}: NewProjectModalProps) {
  if (!isOpen) return null;

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [key, setKey] = useState('');
  const [category, setCategory] = useState('Engineering');
  const [color, setColor] = useState('indigo');
  const [status, setStatus] = useState<'planning' | 'active' | 'completed' | 'on_hold'>('active');
  const [error, setError] = useState('');

  const colors = [
    { value: 'indigo', label: 'Indigo' },
    { value: 'blue', label: 'Blue' },
    { value: 'purple', label: 'Purple' },
    { value: 'emerald', label: 'Emerald' },
    { value: 'rose', label: 'Rose' },
  ];

  const categories = ['Engineering', 'Design', 'Product', 'Marketing', 'Sales', 'Security'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Project Name is required');
      return;
    }

    if (!key.trim() || key.length > 8) {
      setError('Project Key is required and should be 2-8 characters');
      return;
    }

    onAddProject({
      name: name.trim(),
      description: description.trim(),
      key: key.trim().toUpperCase(),
      category,
      color,
      status
    });

    setName('');
    setDescription('');
    setKey('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dimmed backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity" 
        onClick={onClose} 
      />

      {/* Modal box */}
      <div className="bg-white rounded-2xl border border-slate-150 max-w-md w-full overflow-hidden shadow-2xl relative z-10 animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FolderHeart className="text-indigo-600 animate-bounce" size={18} />
            <h3 className="font-display font-semibold text-sm text-slate-800">Add Workspace Project</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {error && (
            <div className="bg-rose-50 text-rose-600 text-xs p-3 rounded-lg border border-rose-100 flex items-center gap-2">
              <Info size={14} />
              {error}
            </div>
          )}

          {/* Project Name */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Project Name *</label>
            <input
              id="new-project-name-input"
              type="text"
              placeholder="e.g. NextGen Webhooks API"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                // Auto generate project key
                if (e.target.value && !key) {
                  const words = e.target.value.split(' ');
                  const proposedKey = words.map(w => w[0]).join('').substring(0, 4).toUpperCase();
                  setKey(proposedKey);
                }
              }}
              className="w-full text-xs text-slate-700 p-2.5 bg-slate-50 border border-slate-150 rounded-lg focus:bg-white focus:outline-none focus:border-indigo-500 transition"
            />
          </div>

          {/* Key and Category */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Project Key *</label>
              <input
                type="text"
                maxLength={8}
                placeholder="e.g. API"
                value={key}
                onChange={(e) => setKey(e.target.value.toUpperCase())}
                className="w-full text-xs text-slate-700 p-2.5 bg-slate-50 border border-slate-150 rounded-lg focus:bg-white focus:outline-none focus:border-indigo-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full text-xs text-slate-700 p-2.5 bg-slate-50 border border-slate-150 rounded-lg focus:bg-white focus:outline-none cursor-pointer"
              >
                {categories.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Color & Status */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Accent Theme Color</label>
              <select
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="w-full text-xs text-slate-700 p-2.5 bg-slate-50 border border-slate-150 rounded-lg focus:bg-white focus:outline-none cursor-pointer"
              >
                {colors.map(col => (
                  <option key={col.value} value={col.value}>{col.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Initial Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full text-xs text-slate-700 p-2.5 bg-slate-50 border border-slate-150 rounded-lg focus:bg-white focus:outline-none cursor-pointer"
              >
                <option value="planning">Planning</option>
                <option value="active">Active</option>
                <option value="completed">Completed</option>
                <option value="on_hold">On Hold</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Project Objective</label>
            <textarea
              placeholder="Enter high level goal for this workspace project..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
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
              id="btn-create-project-submit"
              className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm hover:shadow transition cursor-pointer"
            >
              Create Project
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
