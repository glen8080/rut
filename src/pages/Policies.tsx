import { Card, Icon, Button } from '../components/ui';

const policies = [
  {
    id: '1',
    title: 'Code of Conduct 2025',
    description: 'Mandatory for all staff',
    icon: 'description',
    iconColor: 'text-primary',
    signed: true,
  },
  {
    id: '2',
    title: 'Child Protection Policy',
    description: 'Updated Oct 2025',
    icon: 'security',
    iconColor: 'text-slate-500',
    signed: false,
  },
];

export function Policies() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Daily Attendance */}
      <Card className="lg:col-span-1">
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <Icon name="pin_drop" className="text-primary" /> Daily Check-In
        </h3>
        <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg mb-6 text-center border border-dashed border-slate-300">
          <Icon name="satellite_alt" className="text-slate-400 animate-pulse" />
          <p className="text-xs text-slate-500 mt-1">Locating: Dar es Salaam HQ...</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <button className="h-24 bg-success hover:bg-green-600 text-white rounded-xl font-bold flex flex-col items-center justify-center gap-1 shadow-lg shadow-green-500/20 transition-all">
            <Icon name="login" className="text-3xl" /> Check In
          </button>
          <button className="h-24 bg-slate-200 text-slate-400 cursor-not-allowed rounded-xl font-bold flex flex-col items-center justify-center gap-1">
            <Icon name="logout" className="text-3xl" /> Check Out
          </button>
        </div>
        <p className="text-xs text-center mt-4 text-slate-500">Server Time: 08:42 AM</p>
      </Card>

      {/* Policies List */}
      <Card className="lg:col-span-2">
        <h3 className="font-bold text-lg mb-4">Organizational Policies</h3>
        <div className="space-y-3">
          {policies.map((policy) => (
            <div
              key={policy.id}
              className={`flex items-center justify-between p-4 border border-slate-200 dark:border-slate-700 rounded-lg ${
                policy.signed ? 'bg-slate-50 dark:bg-slate-800/50' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white dark:bg-slate-700 rounded border border-slate-200 dark:border-slate-600">
                  <Icon name={policy.icon} className={policy.iconColor} />
                </div>
                <div>
                  <p className="font-bold text-sm">{policy.title}</p>
                  <p className="text-xs text-slate-500">{policy.description}</p>
                </div>
              </div>
              {policy.signed ? (
                <span className="flex items-center gap-1 text-success text-xs font-bold bg-green-50 px-2 py-1 rounded border border-green-100">
                  <Icon name="check_circle" className="text-sm" /> Signed
                </span>
              ) : (
                <Button size="sm">Read & Sign</Button>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700">
          <h4 className="font-bold text-sm mb-2">Suggestion Box</h4>
          <textarea
            className="w-full rounded-lg border-slate-300 dark:border-slate-600 dark:bg-dark-bg text-sm p-3"
            rows={2}
            placeholder="Share an anonymous suggestion or report an issue..."
          ></textarea>
          <button className="mt-2 text-xs font-bold bg-slate-800 text-white px-4 py-2 rounded hover:bg-slate-700">
            Submit Anonymously
          </button>
        </div>
      </Card>
    </div>
  );
}

