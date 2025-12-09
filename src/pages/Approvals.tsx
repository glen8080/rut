import { Card, CardHeader, Icon, Badge, Button } from '../components/ui';

interface Report {
  id: string;
  title: string;
  project: string;
  submittedBy: string;
  submittedDate: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

const reports: Report[] = [
  {
    id: '1',
    title: 'Q3 Narrative Report',
    project: 'CHI-001',
    submittedBy: 'Sarah Johnson',
    submittedDate: 'Oct 20, 2023',
    status: 'Pending',
  },
  {
    id: '2',
    title: 'Monthly Financial Summary',
    project: 'EDU-002',
    submittedBy: 'David Kim',
    submittedDate: 'Oct 18, 2023',
    status: 'Pending',
  },
  {
    id: '3',
    title: 'Field Visit Report',
    project: 'CHI-001',
    submittedBy: 'Alice Mwangi',
    submittedDate: 'Oct 15, 2023',
    status: 'Approved',
  },
];

export function Approvals() {
  const pendingCount = reports.filter((r) => r.status === 'Pending').length;

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Report Approvals Center</h2>
          <p className="text-sm text-slate-500">
            You have <span className="text-warning font-bold">{pendingCount} reports</span> awaiting your review.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Reports List */}
        <Card className="lg:col-span-2" padding="none">
          <CardHeader
            title="Pending Reports"
            action={
              <div className="flex gap-2">
                <select className="text-xs border-slate-300 dark:border-slate-600 dark:bg-dark-bg rounded h-8 px-2">
                  <option>All Projects</option>
                  <option>CHI-001</option>
                  <option>EDU-002</option>
                </select>
              </div>
            }
          />
          <div className="divide-y divide-slate-100 dark:divide-slate-700">
            {reports.map((report) => (
              <div key={report.id} className="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-slate-100 dark:bg-slate-700 rounded-lg">
                    <Icon name="description" className="text-slate-500" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">{report.title}</p>
                    <p className="text-xs text-slate-500">
                      Project: {report.project} • By: {report.submittedBy}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <Badge variant={report.status === 'Pending' ? 'warning' : report.status === 'Approved' ? 'success' : 'danger'}>
                      {report.status}
                    </Badge>
                    <p className="text-xs text-slate-400 mt-1">{report.submittedDate}</p>
                  </div>
                  {report.status === 'Pending' && (
                    <div className="flex gap-1">
                      <button className="p-2 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg">
                        <Icon name="check_circle" />
                      </button>
                      <button className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg">
                        <Icon name="cancel" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Stats */}
        <div className="space-y-6">
          <Card>
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Icon name="analytics" className="text-primary" /> Approval Stats
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600 dark:text-slate-400">Pending</span>
                <span className="font-bold text-warning">{pendingCount}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600 dark:text-slate-400">Approved (This Month)</span>
                <span className="font-bold text-success">12</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600 dark:text-slate-400">Rejected</span>
                <span className="font-bold text-danger">1</span>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Icon name="tips_and_updates" className="text-warning" /> Quick Actions
            </h3>
            <div className="space-y-2">
              <Button variant="secondary" className="w-full justify-start" icon="download">
                Export All Reports
              </Button>
              <Button variant="secondary" className="w-full justify-start" icon="notifications">
                Send Reminders
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}

