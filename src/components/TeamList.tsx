import React, { useState } from 'react';
import { Mail, Shield, Plus, CheckCircle, Search, Info, PlusCircle } from 'lucide-react';
import { User } from '../types';

interface TeamListProps {
  members: User[];
  onAddMember: (member: Omit<User, 'id'>) => void;
}

export default function TeamList({ members, onAddMember }: TeamListProps) {
  const [search, setSearch] = useState('');
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberEmail, setNewMemberEmail] = useState('');
  const [newMemberRole, setNewMemberRole] = useState('Frontend Engineer');
  const [isAdding, setIsAdding] = useState(false);
  const [notification, setNotification] = useState('');

  const filteredMembers = members.filter(m => 
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.role.toLowerCase().includes(search.toLowerCase()) ||
    m.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemberName.trim() || !newMemberEmail.trim()) {
      alert('Please fill in name and email.');
      return;
    }

    onAddMember({
      name: newMemberName.trim(),
      email: newMemberEmail.trim(),
      role: newMemberRole,
      avatar: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 999999)}?auto=format&fit=crop&w=150&q=80`
    });

    setNotification(`Successfully sent an invitation to ${newMemberEmail}`);
    setNewMemberName('');
    setNewMemberEmail('');
    setIsAdding(false);

    setTimeout(() => setNotification(''), 4000);
  };

  return (
    <div className="space-y-6">
      
      {/* Search and invite actions header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={15} />
          <input
            type="text"
            placeholder="Search collaborators..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 rounded-lg border border-slate-150 bg-slate-50 focus:bg-white focus:outline-none focus:border-indigo-500 text-xs text-slate-700 transition"
          />
        </div>

        <button
          onClick={() => setIsAdding(!isAdding)}
          id="btn-add-collaborator-toggle"
          className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs px-3 py-1.5 rounded-lg shadow-sm hover:shadow transition duration-200 cursor-pointer self-start sm:self-center"
        >
          <Plus size={14} />
          Invite Coworker
        </button>
      </div>

      {notification && (
        <div className="bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-xl p-3 text-xs flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
          <CheckCircle size={15} />
          {notification}
        </div>
      )}

      {/* Invite Member Drawer/Dropdown Form */}
      {isAdding && (
        <div className="bg-slate-50 border border-slate-150 rounded-xl p-5 animate-in slide-in-from-top-4 duration-200">
          <h4 className="font-display font-semibold text-xs text-slate-800 mb-3 flex items-center gap-2">
            <PlusCircle size={14} className="text-indigo-600" />
            Send Workspace Invitation
          </h4>
          <form onSubmit={handleInvite} className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <input
              type="text"
              placeholder="Full Name"
              required
              value={newMemberName}
              onChange={(e) => setNewMemberName(e.target.value)}
              className="p-2 border border-slate-200 rounded-lg bg-white text-xs text-slate-700 focus:outline-none focus:border-indigo-500"
            />
            <input
              type="email"
              placeholder="Work Email"
              required
              value={newMemberEmail}
              onChange={(e) => setNewMemberEmail(e.target.value)}
              className="p-2 border border-slate-200 rounded-lg bg-white text-xs text-slate-700 focus:outline-none focus:border-indigo-500"
            />
            <select
              value={newMemberRole}
              onChange={(e) => setNewMemberRole(e.target.value)}
              className="p-2 border border-slate-200 rounded-lg bg-white text-xs text-slate-600 focus:outline-none cursor-pointer"
            >
              <option value="Senior Frontend Engineer">Senior Frontend Engineer</option>
              <option value="UI/UX Designer">UI/UX Designer</option>
              <option value="Backend Engineer">Backend Engineer</option>
              <option value="Product Lead">Product Lead</option>
              <option value="QA Specialist">QA Specialist</option>
              <option value="DevOps Specialist">DevOps Specialist</option>
            </select>
            <div className="flex gap-2">
              <button
                type="submit"
                id="btn-collaborator-invite-submit"
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg py-2 transition"
              >
                Send Invite
              </button>
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="px-3 border border-slate-200 text-slate-500 text-xs font-semibold rounded-lg hover:bg-slate-100 transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Grid of collaborators */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredMembers.map((member) => (
          <div 
            key={member.id}
            className="bg-white border border-slate-100 rounded-xl p-5 hover:border-slate-200 hover:shadow-lg transition-all duration-300 relative group overflow-hidden"
          >
            {/* Background geometric accents */}
            <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-slate-50 opacity-0 group-hover:opacity-100 transition duration-300" />
            
            <div className="flex gap-4 items-center relative z-10">
              {/* Profile Avatar with fallback */}
              <div className="relative shrink-0">
                <img 
                  src={member.avatar} 
                  alt={member.name} 
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover ring-4 ring-slate-100" 
                />
                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white" />
              </div>

              {/* Bio & Details */}
              <div className="overflow-hidden">
                <h4 className="font-display font-semibold text-xs text-slate-800 truncate">{member.name}</h4>
                <p className="text-[10px] text-slate-400 font-medium truncate mb-1">{member.role}</p>
                
                <div className="flex items-center gap-1 text-[10px] text-slate-500">
                  <Mail size={11} className="text-slate-400 shrink-0" />
                  <span className="truncate">{member.email}</span>
                </div>
              </div>
            </div>

            {/* Role indicator badge */}
            <div className="border-t border-slate-50 mt-4 pt-3 flex items-center justify-between text-[10px]">
              <span className="text-slate-400 flex items-center gap-1 font-medium">
                <Shield size={11} className="text-indigo-400" />
                Authorized Active Member
              </span>
              <span className="text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider text-[8px]">
                ONLINE
              </span>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
