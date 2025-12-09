import { NavLink } from 'react-router-dom';
import { Icon } from '../ui';
import { cn } from '../../utils/cn';
import { useAuth } from '../../context/AuthContext';

interface NavItemData {
  id: string;
  label: string;
  icon: string;
  path: string;
}

interface NavSection {
  title: string;
  items: NavItemData[];
}

const navSections: NavSection[] = [
  {
    title: '',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: 'dashboard', path: '/' },
    ],
  },
  {
    title: 'Administration',
    items: [
      { id: 'staff', label: 'Staff Records', icon: 'badge', path: '/staff' },
      { id: 'leave', label: 'Leave Management', icon: 'event_busy', path: '/leave' },
      { id: 'timesheet', label: 'Timesheet & Workplan', icon: 'schedule', path: '/timesheet' },
      { id: 'policies', label: 'Policies & HR', icon: 'gavel', path: '/policies' },
    ],
  },
  {
    title: 'Communication',
    items: [
      { id: 'chat', label: 'Team Chat', icon: 'chat', path: '/chat' },
      { id: 'approvals', label: 'Report Approvals', icon: 'fact_check', path: '/approvals' },
    ],
  },
  {
    title: 'Programs',
    items: [
      { id: 'projects', label: 'Projects Overview', icon: 'folder_open', path: '/projects' },
      { id: 'beneficiaries', label: 'Beneficiaries', icon: 'diversity_3', path: '/beneficiaries' },
    ],
  },
  {
    title: 'Finance',
    items: [
      { id: 'finance', label: 'Reports & Payroll', icon: 'payments', path: '/finance' },
    ],
  },
  {
    title: 'M & E',
    items: [
      { id: 'monitoring', label: 'M&E Dashboard', icon: 'analytics', path: '/monitoring' },
    ],
  },
];

export function Sidebar() {
  const { user, logout } = useAuth();

  return (
    <aside className="w-72 bg-white dark:bg-dark-surface border-r border-slate-200 dark:border-slate-700 flex flex-col z-20 shadow-sm">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b border-slate-100 dark:border-slate-700">
        <Icon name="grid_view" className="text-primary text-3xl mr-3" />
        <span className="font-extrabold text-xl tracking-tight text-slate-800 dark:text-white">
          RUTMIS
        </span>
      </div>

      {/* Scrollable Navigation */}
      <div className="flex-1 overflow-y-auto custom-scroll py-4 px-3 space-y-1">
        {navSections.map((section, sectionIndex) => (
          <div key={sectionIndex}>
            {section.title && (
              <div className="pt-4 pb-1 px-3 text-xs font-bold text-slate-400 uppercase tracking-wider">
                {section.title}
              </div>
            )}
            {section.items.map((item) => (
              <NavLink
                key={item.id}
                to={item.path}
                className={({ isActive }) =>
                  cn(
                    'nav-item cursor-pointer flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary/10 text-primary'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50'
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon name={item.icon} filled={isActive} />
                    {item.label}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        ))}
      </div>

      {/* User Profile Stub */}
      <div className="p-4 border-t border-slate-100 dark:border-slate-700">
        <div
          className="flex items-center gap-3 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 p-2 rounded-lg transition-colors"
          onClick={logout}
        >
          <img
            src={user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&background=0D8ABC&color=fff`}
            alt="User"
            className="w-9 h-9 rounded-full"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
              {user?.name || 'John Doe'}
            </p>
            <p className="text-xs text-slate-500 truncate">{user?.role || 'System Admin'}</p>
          </div>
          <Icon name="logout" className="text-slate-400 text-lg" />
        </div>
      </div>
    </aside>
  );
}

