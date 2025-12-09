import { Button, Card, Icon, Badge } from '../components/ui';

const staffData = [
  {
    id: 'RUT-042',
    name: 'Sarah Johnson',
    role: 'Finance Officer',
    department: 'Finance Dept',
    email: 'sarah@rutmis.org',
    phone: '+255 700 123 456',
    status: 'Active' as const,
  },
  {
    id: 'RUT-045',
    name: 'David K',
    role: 'Project Lead',
    department: 'Programs Dept',
    email: 'david@rutmis.org',
    phone: '+255 712 987 654',
    status: 'Active' as const,
  },
];

export function Staff() {
  return (
    <>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Staff Directory</h2>
          <p className="text-slate-500 text-sm">Manage employee records, roles, and permissions.</p>
        </div>
        <Button icon="person_add">Add New Staff</Button>
      </div>

      <Card padding="none">
        <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex gap-4">
          <input
            type="text"
            placeholder="Search staff..."
            className="flex-1 rounded-lg border-slate-300 dark:border-slate-600 dark:bg-dark-bg h-10 px-3 text-sm"
          />
          <select className="rounded-lg border-slate-300 dark:border-slate-600 dark:bg-dark-bg h-10 px-3 text-sm">
            <option>All Departments</option>
            <option>Programs</option>
            <option>Finance</option>
          </select>
          <select className="rounded-lg border-slate-300 dark:border-slate-600 dark:bg-dark-bg h-10 px-3 text-sm">
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 uppercase font-bold text-xs">
              <tr>
                <th className="px-6 py-4">Employee</th>
                <th className="px-6 py-4">Role & Dept</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {staffData.map((staff) => (
                <tr key={staff.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <td className="px-6 py-4 flex items-center gap-3">
                    <img
                      src={`https://ui-avatars.com/api/?name=${encodeURIComponent(staff.name)}&background=random`}
                      className="w-10 h-10 rounded-full"
                      alt={staff.name}
                    />
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">{staff.name}</p>
                      <p className="text-xs text-slate-500">ID: {staff.id}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-medium">{staff.role}</p>
                    <p className="text-xs text-slate-500">{staff.department}</p>
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                    {staff.email}
                    <br />
                    {staff.phone}
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={staff.status === 'Active' ? 'success' : 'neutral'}>
                      {staff.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-primary">
                      <Icon name="edit" />
                    </button>
                    <button className="text-slate-400 hover:text-danger ml-2">
                      <Icon name="delete" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}

