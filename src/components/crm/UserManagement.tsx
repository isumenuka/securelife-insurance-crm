import { Lead, User } from '../../types';

interface UserManagementProps {
  users: User[];
  leads: Lead[];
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

export function UserManagement({ users, leads }: UserManagementProps) {
  const getLeadCount = (userId: string) => leads.filter(l => l.assignedAdvisorId === userId).length;
  const getEnrolledCount = (userId: string) => leads.filter(l => l.assignedAdvisorId === userId && l.status === 'Enrolled').length;

  const advisors = users.filter(u => u.role === 'Advisor');
  const admins = users.filter(u => u.role === 'Admin');

  return (
    <div className="p-6 md:p-10 max-w-[1280px] mx-auto space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="font-display font-bold text-2xl md:text-3xl text-on-surface">Users & Staff</h2>
        <p className="text-sm text-on-surface-variant mt-1">Manage team members, roles, and performance.</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Staff', value: users.length, icon: 'group', color: 'bg-primary/10 text-primary' },
          { label: 'Advisors', value: advisors.length, icon: 'support_agent', color: 'bg-secondary-fixed/30 text-secondary' },
          { label: 'Admins', value: admins.length, icon: 'admin_panel_settings', color: 'bg-primary-fixed text-primary' },
          { label: 'Total Leads', value: leads.length, icon: 'people', color: 'bg-tertiary-fixed/40 text-tertiary' },
        ].map(({ label, value, icon, color }) => (
          <div key={label} className="bg-surface-container-lowest rounded-xl p-5 shadow-ambient border border-outline-variant/20">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${color}`}>
              <span className="material-symbols-outlined">{icon}</span>
            </div>
            <p className="text-xs text-on-surface-variant font-semibold uppercase tracking-wider">{label}</p>
            <p className="font-display font-bold text-3xl text-on-surface mt-1">{value}</p>
          </div>
        ))}
      </div>

      {/* All Users Table */}
      <div className="bg-surface-container-lowest rounded-xl shadow-ambient border border-outline-variant/20 overflow-hidden">
        <div className="border-b border-surface-variant px-6 py-4">
          <h3 className="font-semibold text-sm text-on-surface">Team Directory</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant/50">
                <th className="py-4 px-6 text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Name</th>
                <th className="py-4 px-6 text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Email</th>
                <th className="py-4 px-6 text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Role</th>
                <th className="py-4 px-6 text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Leads Assigned</th>
                <th className="py-4 px-6 text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Enrolled</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/30">
              {users.map(user => {
                const initials = user.name.split(' ').map(n => n[0]).join('').slice(0, 2);
                return (
                  <tr key={user.id} className="hover:bg-surface-gray/50 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-primary-fixed-dim text-primary flex items-center justify-center font-semibold text-sm shrink-0">
                          {initials}
                        </div>
                        <span className="font-semibold text-sm text-on-surface">{user.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-sm text-on-surface-variant">{user.email}</td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${ROLE_BADGE[user.role] || 'bg-surface-container text-on-surface-variant'}`}>
                        <span className="material-symbols-outlined text-[14px]">{ROLE_ICON[user.role] || 'person'}</span>
                        {user.role}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-sm text-on-surface">
                      {user.role === 'Advisor' ? (
                        <span className="font-semibold">{getLeadCount(user.id)}</span>
                      ) : (
                        <span className="text-on-surface-variant">—</span>
                      )}
                    </td>
                    <td className="py-4 px-6 text-sm text-on-surface">
                      {user.role === 'Advisor' ? (
                        <span className="font-semibold text-success-green">{getEnrolledCount(user.id)}</span>
                      ) : (
                        <span className="text-on-surface-variant">—</span>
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
                <div key={advisor.id} className="bg-surface-container-lowest rounded-xl shadow-ambient border border-outline-variant/20 p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-primary-fixed-dim text-primary flex items-center justify-center font-semibold">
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
    </div>
  );
}
