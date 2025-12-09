import { Card, CardHeader, Icon, ProgressBar } from '../components/ui';

interface KPI {
  id: string;
  name: string;
  target: number;
  achieved: number;
  unit: string;
}

const kpis: KPI[] = [
  { id: '1', name: 'Households Reached', target: 5000, achieved: 3750, unit: 'households' },
  { id: '2', name: 'Health Workers Trained', target: 200, achieved: 185, unit: 'workers' },
  { id: '3', name: 'Community Meetings Held', target: 50, achieved: 42, unit: 'meetings' },
  { id: '4', name: 'Schools Supported', target: 30, achieved: 28, unit: 'schools' },
];

const regions = [
  { name: 'Mwanza', beneficiaries: 850, percentage: 35 },
  { name: 'Arusha', beneficiaries: 620, percentage: 25 },
  { name: 'Dodoma', beneficiaries: 480, percentage: 20 },
  { name: 'Dar es Salaam', beneficiaries: 500, percentage: 20 },
];

export function Monitoring() {
  return (
    <>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">M&E Dashboard</h2>
          <p className="text-slate-500 text-sm">Monitor key performance indicators and program outcomes.</p>
        </div>
        <div className="flex gap-2">
          <select className="text-sm border-slate-300 dark:border-slate-600 dark:bg-dark-bg rounded h-10 px-3">
            <option>All Projects</option>
            <option>CHI-001</option>
            <option>EDU-002</option>
          </select>
          <select className="text-sm border-slate-300 dark:border-slate-600 dark:bg-dark-bg rounded h-10 px-3">
            <option>Q4 2023</option>
            <option>Q3 2023</option>
            <option>Q2 2023</option>
          </select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {kpis.map((kpi) => {
          const percentage = Math.round((kpi.achieved / kpi.target) * 100);
          return (
            <Card key={kpi.id}>
              <div className="flex justify-between items-start mb-3">
                <p className="text-sm font-bold text-slate-600 dark:text-slate-400">{kpi.name}</p>
                <span className={`text-xs font-bold px-2 py-1 rounded ${
                  percentage >= 90 ? 'bg-green-100 text-success' :
                  percentage >= 70 ? 'bg-amber-100 text-warning' :
                  'bg-red-100 text-danger'
                }`}>
                  {percentage}%
                </span>
              </div>
              <p className="text-2xl font-extrabold text-slate-900 dark:text-white mb-1">
                {kpi.achieved.toLocaleString()}
                <span className="text-sm text-slate-400 font-normal"> / {kpi.target.toLocaleString()}</span>
              </p>
              <ProgressBar
                value={kpi.achieved}
                max={kpi.target}
                color={percentage >= 90 ? 'success' : percentage >= 70 ? 'warning' : 'danger'}
                size="sm"
              />
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Regional Distribution */}
        <Card>
          <h3 className="font-bold mb-4 flex items-center gap-2">
            <Icon name="map" className="text-primary" /> Regional Distribution
          </h3>
          <div className="space-y-4">
            {regions.map((region) => (
              <div key={region.name}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-slate-700 dark:text-slate-300">{region.name}</span>
                  <span className="text-slate-500">{region.beneficiaries} beneficiaries ({region.percentage}%)</span>
                </div>
                <ProgressBar value={region.percentage} max={100} color="primary" size="sm" />
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Activities */}
        <Card padding="none">
          <CardHeader title="Recent M&E Activities" />
          <div className="divide-y divide-slate-100 dark:divide-slate-700">
            <ActivityItem
              icon="fact_check"
              iconColor="text-success"
              title="Field Verification Completed"
              description="CHI-001 • Mwanza Region"
              time="2 hours ago"
            />
            <ActivityItem
              icon="upload_file"
              iconColor="text-primary"
              title="Quarterly Report Submitted"
              description="EDU-002 • Q3 2023"
              time="Yesterday"
            />
            <ActivityItem
              icon="groups"
              iconColor="text-purple-600"
              title="Beneficiary Survey Conducted"
              description="150 respondents • Arusha"
              time="3 days ago"
            />
            <ActivityItem
              icon="assessment"
              iconColor="text-warning"
              title="Impact Assessment Started"
              description="WAT-003 • Final Evaluation"
              time="1 week ago"
            />
          </div>
        </Card>
      </div>
    </>
  );
}

interface ActivityItemProps {
  icon: string;
  iconColor: string;
  title: string;
  description: string;
  time: string;
}

function ActivityItem({ icon, iconColor, title, description, time }: ActivityItemProps) {
  return (
    <div className="p-4 flex items-start gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/50">
      <div className={`p-2 rounded-lg bg-slate-100 dark:bg-slate-700 ${iconColor}`}>
        <Icon name={icon} />
      </div>
      <div className="flex-1">
        <p className="font-bold text-sm text-slate-900 dark:text-white">{title}</p>
        <p className="text-xs text-slate-500">{description}</p>
      </div>
      <span className="text-xs text-slate-400">{time}</span>
    </div>
  );
}

