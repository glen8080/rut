import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

const pageTitles: Record<string, string> = {
  '/': 'Dashboard Overview',
  '/staff': 'Staff Management',
  '/leave': 'Leave Requests',
  '/timesheet': 'Timesheets & Workplans',
  '/policies': 'Policies & Attendance',
  '/chat': 'Team Communication',
  '/approvals': 'Pending Approvals',
  '/projects': 'Program Projects',
  '/beneficiaries': 'Beneficiary Data',
  '/finance': 'Finance Management',
  '/monitoring': 'M&E Dashboard',
};

export function MainLayout() {
  const location = useLocation();
  const title = pageTitles[location.pathname] || 'RUTMIS';

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <main className="flex-1 flex flex-col h-full overflow-hidden bg-secondary dark:bg-dark-bg relative">
        <Header title={title} />
        <div className="flex-1 overflow-y-auto p-6 lg:p-8 space-y-6 custom-scroll">
          <div className="animate-fade-in">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}

