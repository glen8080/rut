import { StatCard, Card, CardHeader, Icon } from '../components/ui';

export function Dashboard() {
  return (
    <>
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Active Projects"
          value={14}
          icon="folder_open"
          iconBgColor="bg-blue-50"
          iconColor="text-primary"
          subtitle={
            <span className="flex items-center text-green-600 font-bold">
              <Icon name="trending_up" className="text-sm mr-1" /> +2 New this month
            </span>
          }
        />
        <StatCard
          title="Staff Count"
          value={48}
          icon="group"
          iconBgColor="bg-purple-50"
          iconColor="text-purple-600"
          subtitle={<span className="text-slate-500">42 Active, 6 Inactive</span>}
        />
        <StatCard
          title="Pending Reports"
          value={7}
          icon="pending_actions"
          iconBgColor="bg-amber-50"
          iconColor="text-warning"
          subtitle={<span className="text-warning font-bold">Requires Attention</span>}
        />
        <StatCard
          title="Leave Status"
          value={3}
          icon="event_available"
          iconBgColor="bg-green-50"
          iconColor="text-success"
          subtitle={<span className="text-slate-500">People currently on leave</span>}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Announcements */}
        <Card className="lg:col-span-2" padding="none">
          <CardHeader
            title="Announcement Board"
            action={
              <button className="text-primary text-sm font-semibold hover:underline">
                View All
              </button>
            }
          />
          <div className="p-5 space-y-4">
            <div className="flex gap-4 p-4 bg-blue-50 dark:bg-blue-900/10 rounded-lg border border-blue-100 dark:border-blue-800">
              <Icon name="campaign" className="text-primary mt-1" />
              <div>
                <h4 className="font-bold text-blue-900 dark:text-blue-100">
                  Monthly General Staff Meeting
                </h4>
                <p className="text-sm text-blue-800 dark:text-blue-200 mt-1">
                  Scheduled for next Monday at 10:00 AM in the Main Hall. Please review the attached agenda.
                </p>
                <p className="text-xs text-blue-600 dark:text-blue-400 mt-2 font-semibold">
                  Posted by Admin • 2 hours ago
                </p>
              </div>
            </div>
            <div className="flex gap-4 p-4 bg-orange-50 dark:bg-orange-900/10 rounded-lg border border-orange-100 dark:border-orange-800">
              <Icon name="warning" className="text-warning mt-1" />
              <div>
                <h4 className="font-bold text-orange-900 dark:text-orange-100">
                  Timesheet Submission Deadline
                </h4>
                <p className="text-sm text-orange-800 dark:text-orange-200 mt-1">
                  Reminder: Submit all project timesheets by EOD Friday to ensure payroll processing.
                </p>
                <p className="text-xs text-orange-600 dark:text-orange-400 mt-2 font-semibold">
                  Posted by Finance • 5 hours ago
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Upcoming Deadlines */}
        <Card padding="none">
          <CardHeader title="Upcoming Deadlines" />
          <div className="divide-y divide-slate-100 dark:divide-slate-700">
            <DeadlineItem month="Oct" day={25} title="Q3 Financial Report" subtitle="Project: CHI-001" urgent />
            <DeadlineItem month="Oct" day={28} title="Donor Review Meeting" subtitle="Location: Conference Room A" />
            <DeadlineItem month="Nov" day={1} title="Workplan Submission" subtitle="All Departments" />
          </div>
        </Card>
      </div>
    </>
  );
}

interface DeadlineItemProps {
  month: string;
  day: number;
  title: string;
  subtitle: string;
  urgent?: boolean;
}

function DeadlineItem({ month, day, title, subtitle, urgent }: DeadlineItemProps) {
  return (
    <div className="p-4 flex gap-3 items-center">
      <div
        className={`w-12 h-12 rounded-lg flex flex-col items-center justify-center font-bold border ${
          urgent
            ? 'bg-red-50 text-danger border-red-100'
            : 'bg-slate-50 text-slate-600 border-slate-100'
        }`}
      >
        <span className="text-xs uppercase">{month}</span>
        <span className="text-lg leading-none">{day}</span>
      </div>
      <div>
        <p className="text-sm font-bold text-slate-900 dark:text-white">{title}</p>
        <p className="text-xs text-slate-500">{subtitle}</p>
      </div>
    </div>
  );
}

