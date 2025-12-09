import { Card, CardHeader, Icon, Badge, Button } from '../components/ui';

interface Beneficiary {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female';
  region: string;
  project: string;
  status: 'Active' | 'Graduated' | 'Inactive';
}

const beneficiaries: Beneficiary[] = [
  { id: 'BEN-001', name: 'Amina Hassan', age: 28, gender: 'Female', region: 'Mwanza', project: 'CHI-001', status: 'Active' },
  { id: 'BEN-002', name: 'John Mwita', age: 35, gender: 'Male', region: 'Arusha', project: 'EDU-002', status: 'Active' },
  { id: 'BEN-003', name: 'Grace Kimaro', age: 42, gender: 'Female', region: 'Dodoma', project: 'CHI-001', status: 'Graduated' },
];

const stats = [
  { label: 'Total Registered', value: '2,450', icon: 'groups', color: 'text-primary', bg: 'bg-blue-50' },
  { label: 'Active', value: '1,890', icon: 'check_circle', color: 'text-success', bg: 'bg-green-50' },
  { label: 'Graduated', value: '520', icon: 'school', color: 'text-purple-600', bg: 'bg-purple-50' },
  { label: 'Regions Covered', value: '12', icon: 'location_on', color: 'text-warning', bg: 'bg-amber-50' },
];

export function Beneficiaries() {
  return (
    <>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Beneficiary Database</h2>
          <p className="text-slate-500 text-sm">Track and manage program beneficiaries across all projects.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" icon="upload">Import</Button>
          <Button icon="person_add">Add Beneficiary</Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {stats.map((stat) => (
          <Card key={stat.label} className="flex items-center gap-4">
            <div className={`p-3 rounded-lg ${stat.bg}`}>
              <Icon name={stat.icon} className={stat.color} />
            </div>
            <div>
              <p className="text-2xl font-extrabold text-slate-900 dark:text-white">{stat.value}</p>
              <p className="text-xs text-slate-500">{stat.label}</p>
            </div>
          </Card>
        ))}
      </div>

      {/* Table */}
      <Card padding="none">
        <CardHeader
          title="Beneficiary Records"
          action={
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Search..."
                className="text-sm border-slate-300 dark:border-slate-600 dark:bg-dark-bg rounded h-8 px-3 w-48"
              />
              <select className="text-sm border-slate-300 dark:border-slate-600 dark:bg-dark-bg rounded h-8 px-2">
                <option>All Projects</option>
                <option>CHI-001</option>
                <option>EDU-002</option>
              </select>
              <select className="text-sm border-slate-300 dark:border-slate-600 dark:bg-dark-bg rounded h-8 px-2">
                <option>All Regions</option>
                <option>Mwanza</option>
                <option>Arusha</option>
                <option>Dodoma</option>
              </select>
            </div>
          }
        />
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 uppercase font-bold text-xs">
              <tr>
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Age / Gender</th>
                <th className="px-6 py-4">Region</th>
                <th className="px-6 py-4">Project</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {beneficiaries.map((b) => (
                <tr key={b.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <td className="px-6 py-4 font-mono text-xs text-slate-500">{b.id}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={`https://ui-avatars.com/api/?name=${encodeURIComponent(b.name)}&background=random`}
                        className="w-8 h-8 rounded-full"
                        alt={b.name}
                      />
                      <span className="font-bold text-slate-900 dark:text-white">{b.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {b.age} / {b.gender}
                  </td>
                  <td className="px-6 py-4">{b.region}</td>
                  <td className="px-6 py-4">
                    <span className="text-primary font-medium">{b.project}</span>
                  </td>
                  <td className="px-6 py-4">
                    <Badge
                      variant={
                        b.status === 'Active' ? 'success' : b.status === 'Graduated' ? 'info' : 'neutral'
                      }
                    >
                      {b.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-primary p-1">
                      <Icon name="visibility" />
                    </button>
                    <button className="text-slate-400 hover:text-primary p-1">
                      <Icon name="edit" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center">
          <p className="text-sm text-slate-500">Showing 1-3 of 2,450 beneficiaries</p>
          <div className="flex gap-1">
            <button className="px-3 py-1 text-sm border border-slate-300 dark:border-slate-600 rounded hover:bg-slate-50 dark:hover:bg-slate-800">
              Previous
            </button>
            <button className="px-3 py-1 text-sm bg-primary text-white rounded">1</button>
            <button className="px-3 py-1 text-sm border border-slate-300 dark:border-slate-600 rounded hover:bg-slate-50 dark:hover:bg-slate-800">
              2
            </button>
            <button className="px-3 py-1 text-sm border border-slate-300 dark:border-slate-600 rounded hover:bg-slate-50 dark:hover:bg-slate-800">
              Next
            </button>
          </div>
        </div>
      </Card>
    </>
  );
}

