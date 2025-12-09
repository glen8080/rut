import { Button, Card, Icon, Badge, ProgressBar } from '../components/ui';

const leaveBalances = [
  { type: 'Annual Leave', used: 15, total: 21, icon: 'beach_access', color: 'primary' as const },
  { type: 'Sick Leave', used: 2, total: 7, icon: 'medical_services', color: 'success' as const },
];

const leaveRequests = [
  {
    id: '1',
    employeeName: 'Sarah Johnson',
    type: 'Annual Leave',
    dates: 'Nov 12 - Nov 15',
    days: 4,
    status: 'Pending' as const,
  },
  {
    id: '2',
    employeeName: 'David Kim',
    type: 'Sick Leave',
    dates: 'Oct 20',
    days: 1,
    status: 'Approved' as const,
  },
];

export function Leave() {
  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Leave Management Portal</h2>
          <p className="text-sm text-slate-500">Track balances and manage requests.</p>
        </div>
        <Button icon="add_circle">New Request</Button>
      </div>

      {/* Balances Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {leaveBalances.map((balance) => (
          <div
            key={balance.type}
            className={`bg-white dark:bg-dark-surface p-6 rounded-xl border-l-4 shadow-sm ${
              balance.color === 'primary' ? 'border-primary' : 'border-success'
            }`}
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-bold text-slate-500 uppercase">{balance.type}</p>
                <p className="text-3xl font-extrabold text-slate-800 dark:text-white mt-1">
                  {balance.used}{' '}
                  <span className="text-sm text-slate-400 font-normal">/ {balance.total} Days</span>
                </p>
              </div>
              <span
                className={`p-2 rounded-lg ${
                  balance.color === 'primary'
                    ? 'bg-blue-50 dark:bg-blue-900/20 text-primary'
                    : 'bg-green-50 dark:bg-green-900/20 text-success'
                }`}
              >
                <Icon name={balance.icon} />
              </span>
            </div>
            {balance.type === 'Annual Leave' && (
              <ProgressBar value={balance.used} max={balance.total} className="mt-4" />
            )}
          </div>
        ))}
        <div className="bg-white dark:bg-dark-surface p-6 rounded-xl border-l-4 border-warning shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-bold text-slate-500 uppercase">Pending Approval</p>
              <p className="text-3xl font-extrabold text-slate-800 dark:text-white mt-1">
                1 <span className="text-sm text-slate-400 font-normal">Request</span>
              </p>
            </div>
            <span className="p-2 rounded-lg bg-amber-50 dark:bg-amber-900/20 text-warning">
              <Icon name="hourglass_top" />
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* List Section */}
        <Card className="lg:col-span-2" padding="none">
          <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
            <h3 className="font-bold text-slate-700 dark:text-white">Recent Requests</h3>
            <div className="flex gap-2">
              <button className="text-xs font-bold text-slate-500 bg-white dark:bg-dark-bg dark:text-slate-300 border border-slate-200 dark:border-slate-600 px-3 py-1 rounded hover:bg-slate-50 dark:hover:bg-slate-800">
                My Requests
              </button>
              <button className="text-xs font-bold text-primary bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 px-3 py-1 rounded">
                Team Requests
              </button>
            </div>
          </div>
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 uppercase font-bold text-xs">
              <tr>
                <th className="px-6 py-3">Employee</th>
                <th className="px-6 py-3">Type</th>
                <th className="px-6 py-3">Dates</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {leaveRequests.map((request) => (
                <tr key={request.id}>
                  <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">
                    {request.employeeName}
                  </td>
                  <td className="px-6 py-4">{request.type}</td>
                  <td className="px-6 py-4">
                    {request.dates}
                    <span className="text-xs text-slate-400 block">({request.days} Days)</span>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={request.status === 'Pending' ? 'warning' : 'success'}>
                      {request.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {request.status === 'Pending' ? (
                      <>
                        <button className="text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 p-1 rounded">
                          <Icon name="check_circle" />
                        </button>
                        <button className="text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 p-1 rounded">
                          <Icon name="cancel" />
                        </button>
                      </>
                    ) : (
                      <span className="text-slate-400">
                        <Icon name="more_horiz" />
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        {/* Calendar Widget */}
        <Card>
          <h3 className="font-bold mb-4 flex items-center gap-2 text-slate-900 dark:text-white">
            <Icon name="calendar_month" className="text-primary" /> Team Calendar
          </h3>
          <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold text-slate-400 mb-2">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
              <span key={i}>{d}</span>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1 text-sm">
            {[29, 30, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((day, i) => (
              <div
                key={i}
                className={`p-2 ${
                  day < 3
                    ? 'text-slate-300 dark:text-slate-600'
                    : [13, 14, 15].includes(day)
                    ? 'bg-blue-100 text-primary font-bold'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800 rounded'
                } ${day === 13 ? 'rounded-l-full' : ''} ${day === 15 ? 'rounded-r-full' : ''}`}
              >
                {day}
              </div>
            ))}
          </div>
          <div className="mt-6">
            <p className="text-xs font-bold uppercase text-slate-400 mb-2">Quick Policies</p>
            <ul className="text-sm space-y-2">
              <li className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                <span className="w-2 h-2 rounded-full bg-primary"></span> Annual: 21 Days/Year
              </li>
              <li className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                <span className="w-2 h-2 rounded-full bg-success"></span> Sick: Up to 7 Days w/o Note
              </li>
            </ul>
          </div>
        </Card>
      </div>
    </>
  );
}

