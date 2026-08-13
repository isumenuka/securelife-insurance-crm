import { Icon } from '@iconify/react';
import { useState } from 'react';
import { Lead, User, UserRole } from '../../types';

interface UserManagementProps {
  users: User[];
  leads: Lead[];
  activeRole?: UserRole;
  onAddUser?: (user: User) => void;
}

const ROLE_BADGE: Record<string, string> = {
  Admin: 'bg-primary-fixed text-on-primary-fixed-variant',
  Advisor: 'bg-secure-teal-light text-on-secondary-container',
  Customer: 'bg-surface-container-highest text-on-surface-variant',
};

const ROLE_ICON: Record<string, string> = {
  Admin: 'admin_panel_settings',
  Advisor: 'support_agent',
  Customer: 'person',
};

export function UserManagement({ users, leads, activeRole = 'Admin', onAddUser }: UserManagementProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'Advisor' as UserRole,
  });

  const getLeadCount = (userId: string) => leads.filter(l => l.assignedAdvisorId === userId).length;
  const getEnrolledCount = (userId: string) => leads.filter(l => l.assignedAdvisorId === userId && l.status === 'Enrolled').length;

  const advisors = users.filter(u => u.role === 'Advisor');
  const admins = users.filter(u => u.role === 'Admin');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    const newUser: User = {
      id: `usr-${formData.role.toLowerCase()}-${Date.now()}`,
      name: formData.name,
      email: formData.email,
      role: formData.role,
      avatarUrl: `https://images.unsplash.com/photo-${1507003211169 + Math.floor(Math.random()*10000)}?auto=format&fit=crop&q=80&w=150`
    };

    if (onAddUser) {
      onAddUser(newUser);
    }
    setShowAddModal(false);
    setFormData({ name: '', email: '', role: 'Advisor' });
  };

  return (
    <div className="p-6 md:p-10 max-w-[1280px] mx-auto space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-2xl md:text-3xl text-on-surface">Users & Staff</h2>
          <p className="text-sm text-on-surface-variant mt-1">Manage team members, roles, and performance in Supabase.</p>
        </div>

        {activeRole === 'Admin' && (
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-primary text-on-primary hover:bg-trust-blue-deep py-2 px-4 rounded-md text-sm font-medium flex items-center gap-2 transition-colors self-start md:self-auto"
          >
            <Icon icon="material-symbols:person-add" className="text-[18px]" />
            Add Staff Member
          </button>
        )}
      </div>

      {/* Stats Strip */}
      <div className="bg-surface-container-lowest border border-outline-variant/40 rounded-xl overflow-hidden shadow-sm flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-outline-variant/30">
        {[
          { label: 'Total Staff', value: users.length, icon: 'group' },
          { label: 'Advisors', value: advisors.length, icon: 'support-agent' },
          { label: 'Admins', value: admins.length, icon: 'admin-panel-settings' },
          { label: 'Total Leads', value: leads.length, icon: 'people' },
        ].map(({ label, value, icon }) => (
          <div key={label} className="flex-1 p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">{label}</p>
              <p className="font-display font-bold text-2xl text-on-surface">{value}</p>
            </div>
            <div className="w-8 h-8 rounded-md bg-surface-gray flex items-center justify-center text-on-surface-variant border border-outline-variant/50">
              <Icon icon={`material-symbols:${icon}`} className="text-[18px]" />
            </div>
          </div>
        ))}
      </div>

      {/* All Users Table */}
      <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/40 shadow-sm overflow-hidden">
        <div className="border-b border-outline-variant/30 px-6 py-4">
          <h3 className="font-semibold text-sm text-on-surface">Team Directory</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-gray/30 border-b border-outline-variant/40">
                <th className="py-3 px-6 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Name</th>
                <th className="py-3 px-6 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Email</th>
                <th className="py-3 px-6 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Role</th>
                <th className="py-3 px-6 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Leads Assigned</th>
                <th className="py-3 px-6 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Enrolled</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/30">
              {users.map(user => {
                const initials = user.name.split(' ').map(n => n[0]).join('').slice(0, 2);
                return (
                  <tr key={user.id} className="hover:bg-surface-gray/50 transition-colors">
                    <td className="py-3 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-surface-gray border border-outline-variant/50 text-on-surface-variant flex items-center justify-center font-bold text-[11px] shrink-0">
                          {initials}
                        </div>
                        <span className="font-medium text-sm text-on-surface">{user.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-6 text-[12px] text-on-surface-variant">{user.email}</td>
                    <td className="py-3 px-6">
                      <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded border text-[10px] font-bold tracking-wide uppercase ${ROLE_BADGE[user.role] || 'border-outline-variant/40 text-on-surface-variant'}`}>
                        <Icon icon={`material-symbols:${ROLE_ICON[user.role] || 'person'}`} className="text-[12px]" />
                        {user.role}
                      </span>
                    </td>
                    <td className="py-3 px-6 text-sm text-on-surface">
                      {user.role === 'Advisor' ? (
                        <span className="font-medium">{getLeadCount(user.id)}</span>
                      ) : (
                        <span className="text-on-surface-variant">-</span>
                      )}
                    </td>
                    <td className="py-3 px-6 text-sm text-on-surface">
                      {user.role === 'Advisor' ? (
                        <span className="font-medium text-success-green">{getEnrolledCount(user.id)}</span>
                      ) : (
                        <span className="text-on-surface-variant">-</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Advisor Performance Cards */}
      {advisors.length > 0 && (
        <div>
          <h3 className="font-display font-bold text-lg text-on-surface mb-4">Advisor Performance</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {advisors.map(advisor => {
              const assigned = getLeadCount(advisor.id);
              const enrolled = getEnrolledCount(advisor.id);
              const rate = assigned > 0 ? Math.round((enrolled / assigned) * 100) : 0;
              const initials = advisor.name.split(' ').map(n => n[0]).join('').slice(0, 2);

              return (
                <div key={advisor.id} className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/40 p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-surface-gray border border-outline-variant/50 text-on-surface-variant flex items-center justify-center font-bold text-xs">
                      {initials}
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-on-surface">{advisor.name}</p>
                      <p className="text-xs text-on-surface-variant">{advisor.email}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3 text-center border-t border-outline-variant/30 pt-4">
                    {[
                      { label: 'Assigned', value: assigned },
                      { label: 'Enrolled', value: enrolled },
                      { label: 'Rate', value: `${rate}%` },
                    ].map(({ label, value }) => (
                      <div key={label}>
                        <p className="font-display font-bold text-xl text-on-surface">{value}</p>
                        <p className="text-xs text-on-surface-variant mt-0.5">{label}</p>
                      </div>
                    ))}
                  </div>

                  {/* Progress bar */}
                  <div className="mt-4">
                    <div className="w-full bg-surface-variant rounded-full h-1.5">
                      <div
                        className="bg-secondary h-1.5 rounded-full transition-all duration-500"
                        style={{ width: `${rate}%` }}
                      />
                    </div>
                    <p className="text-xs text-on-surface-variant mt-1 text-right">{rate}% conversion</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Add Staff Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-trust-blue-deep/40 backdrop-blur-sm">
          <div className="bg-surface-container-lowest rounded-2xl shadow-xl w-full max-w-md p-6 border border-outline-variant">
            <div className="flex justify-between items-center mb-4 border-b border-outline-variant/30 pb-3">
              <h3 className="font-display font-bold text-lg text-on-surface">Add Staff Member</h3>
              <button onClick={() => setShowAddModal(false)} className="text-on-surface-variant hover:text-primary">
                <Icon icon="material-symbols:close" className="text-xl" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1">Full Name</label>
                <input
                  type="text" required
                  value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Jane Smith"
                  className="w-full p-2.5 rounded-lg border border-outline-variant/50 text-sm focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1">Email Address</label>
                <input
                  type="email" required
                  value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })}
                  placeholder="jane.s@securelife.com"
                  className="w-full p-2.5 rounded-lg border border-outline-variant/50 text-sm focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1">Role</label>
                <select
                  value={formData.role} onChange={e => setFormData({ ...formData, role: e.target.value as UserRole })}
                  className="w-full p-2.5 rounded-lg border border-outline-variant/50 text-sm focus:border-primary focus:outline-none"
                >
                  <option value="Advisor">Advisor</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button" onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-sm font-medium text-on-surface-variant border border-outline-variant/50 rounded-lg hover:bg-surface-gray"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium bg-primary text-on-primary rounded-lg hover:bg-trust-blue-deep"
                >
                  Save Staff Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
