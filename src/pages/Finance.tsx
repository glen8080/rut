import { Card, CardHeader, Icon, Badge, Button, ProgressBar } from '../components/ui';

interface PayrollEntry {
  id: string;
  name: string;
  department: string;
  baseSalary: string;
  allowances: string;
  deductions: string;
  netPay: string;
  status: 'Paid' | 'Pending' | 'Processing';
}

const payrollData: PayrollEntry[] = [
  { id: '1', name: 'Sarah Johnson', department: 'Finance', baseSalary: '$2,500', allowances: '$300', deductions: '$150', netPay: '$2,650', status: 'Paid' },
  { id: '2', name: 'David Kim', department: 'Programs', baseSalary: '$2,800', allowances: '$400', deductions: '$200', netPay: '$3,000', status: 'Pending' },
];

const budgetItems = [
  { name: 'Personnel Costs', allocated: 150000, spent: 120000 },
  { name: 'Program Activities', allocated: 200000, spent: 145000 },
  { name: 'Operations', allocated: 50000, spent: 35000 },
];

export function Finance() {
  return (
    <>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Finance & Payroll Control</h2>
          <p className="text-slate-500 text-sm">Manage budgets, expenses, and staff payroll.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" icon="download">Export Report</Button>
          <Button icon="payments">Process Payroll</Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card className="border-l-4 border-primary">
          <p className="text-sm text-slate-500">Total Budget</p>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white">$400,000</p>
        </Card>
        <Card className="border-l-4 border-success">
          <p className="text-sm text-slate-500">Total Spent</p>
          <p className="text-2xl font-extrabold text-success">$300,000</p>
        </Card>
        <Card className="border-l-4 border-warning">
          <p className="text-sm text-slate-500">Remaining</p>
          <p className="text-2xl font-extrabold text-warning">$100,000</p>
        </Card>
        <Card className="border-l-4 border-purple-500">
          <p className="text-sm text-slate-500">Monthly Payroll</p>
          <p className="text-2xl font-extrabold text-purple-600">$45,000</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Budget Overview */}
        <Card className="lg:col-span-1">
          <h3 className="font-bold mb-4 flex items-center gap-2">
            <Icon name="account_balance" className="text-primary" /> Budget Overview
          </h3>
          <div className="space-y-4">
            {budgetItems.map((item) => (
              <div key={item.name}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-600 dark:text-slate-400">{item.name}</span>
                  <span className="font-bold">
                    ${(item.spent / 1000).toFixed(0)}k / ${(item.allocated / 1000).toFixed(0)}k
                  </span>
                </div>
                <ProgressBar
                  value={item.spent}
                  max={item.allocated}
                  color={item.spent / item.allocated > 0.9 ? 'danger' : 'primary'}
                />
              </div>
            ))}
          </div>
        </Card>

        {/* Payroll Table */}
        <Card className="lg:col-span-2" padding="none">
          <CardHeader
            title="October 2023 Payroll"
            action={
              <Badge variant="warning">2 Pending</Badge>
            }
          />
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 uppercase font-bold text-xs">
                <tr>
                  <th className="px-4 py-3">Employee</th>
                  <th className="px-4 py-3">Base Salary</th>
                  <th className="px-4 py-3">Allowances</th>
                  <th className="px-4 py-3">Deductions</th>
                  <th className="px-4 py-3">Net Pay</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {payrollData.map((entry) => (
                  <tr key={entry.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <img
                          src={`https://ui-avatars.com/api/?name=${encodeURIComponent(entry.name)}&size=32`}
                          className="w-8 h-8 rounded-full"
                          alt={entry.name}
                        />
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white">{entry.name}</p>
                          <p className="text-xs text-slate-500">{entry.department}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">{entry.baseSalary}</td>
                    <td className="px-4 py-3 text-success">+{entry.allowances}</td>
                    <td className="px-4 py-3 text-danger">-{entry.deductions}</td>
                    <td className="px-4 py-3 font-bold">{entry.netPay}</td>
                    <td className="px-4 py-3">
                      <Badge variant={entry.status === 'Paid' ? 'success' : entry.status === 'Pending' ? 'warning' : 'info'}>
                        {entry.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </>
  );
}

