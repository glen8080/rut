import { useState } from 'react';
import { Card, Button, Icon } from '../components/ui';

interface TimesheetRow {
  id: string;
  projectCode: string;
  task: string;
  hours: number[];
}

const initialRows: TimesheetRow[] = [
  {
    id: '1',
    projectCode: 'RUT-CHI-001 (Health)',
    task: 'Community Sensitization Meeting',
    hours: [8, 8, 0, 0, 0, 0],
  },
  {
    id: '2',
    projectCode: 'RUT-EDU-002 (Education)',
    task: 'Report Writing',
    hours: [0, 0, 8, 8, 8, 0],
  },
];

const projectOptions = ['RUT-CHI-001 (Health)', 'RUT-EDU-002 (Education)'];
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function Timesheet() {
  const [rows, setRows] = useState<TimesheetRow[]>(initialRows);

  const getRowTotal = (hours: number[]) => hours.reduce((a, b) => a + b, 0);
  const getDayTotal = (dayIndex: number) => rows.reduce((sum, row) => sum + row.hours[dayIndex], 0);
  const getWeekTotal = () => rows.reduce((sum, row) => sum + getRowTotal(row.hours), 0);

  const updateHours = (rowId: string, dayIndex: number, value: number) => {
    setRows(rows.map(row =>
      row.id === rowId
        ? { ...row, hours: row.hours.map((h, i) => (i === dayIndex ? value : h)) }
        : row
    ));
  };

  const addRow = () => {
    setRows([...rows, {
      id: Date.now().toString(),
      projectCode: projectOptions[0],
      task: '',
      hours: [0, 0, 0, 0, 0, 0],
    }]);
  };

  const deleteRow = (id: string) => {
    setRows(rows.filter(row => row.id !== id));
  };

  return (
    <Card padding="none">
      <div className="border-b border-slate-200 dark:border-slate-700 p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-50 dark:bg-slate-800/50">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Weekly Timesheet</h2>
          <p className="text-sm text-slate-500">
            Period: <span className="font-bold text-slate-800 dark:text-slate-200">Oct 23 - Oct 29, 2023</span> •
            Status: <span className="text-warning font-bold">Draft</span>
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary">Save Draft</Button>
          <Button>Submit for Approval</Button>
        </div>
      </div>

      <div className="p-6">
        {/* Tabs */}
        <div className="flex border-b border-slate-200 dark:border-slate-700 mb-6">
          <button className="px-6 py-3 border-b-2 border-primary text-primary font-bold">Time Entry</button>
          <button className="px-6 py-3 border-b-2 border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
            Workplan Progress
          </button>
        </div>

        {/* Grid */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold uppercase text-xs">
              <tr>
                <th className="p-3 text-left w-64">Project Code</th>
                <th className="p-3 text-left w-80">Activity / Task Description</th>
                {days.map((day) => (
                  <th key={day} className="p-3 text-center w-16">{day}</th>
                ))}
                <th className="p-3 text-center w-16 bg-slate-200 dark:bg-slate-700">Total</th>
                <th className="p-3 text-center w-12"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {rows.map((row) => (
                <tr key={row.id}>
                  <td className="p-2">
                    <select
                      className="w-full text-sm border-slate-300 dark:border-slate-600 dark:bg-dark-bg rounded focus:ring-primary h-9"
                      value={row.projectCode}
                      onChange={(e) =>
                        setRows(rows.map(r => r.id === row.id ? { ...r, projectCode: e.target.value } : r))
                      }
                    >
                      {projectOptions.map((opt) => (
                        <option key={opt}>{opt}</option>
                      ))}
                    </select>
                  </td>
                  <td className="p-2">
                    <input
                      type="text"
                      className="w-full text-sm border-slate-300 dark:border-slate-600 dark:bg-dark-bg rounded focus:ring-primary h-9"
                      placeholder="Describe task..."
                      value={row.task}
                      onChange={(e) =>
                        setRows(rows.map(r => r.id === row.id ? { ...r, task: e.target.value } : r))
                      }
                    />
                  </td>
                  {row.hours.map((hours, i) => (
                    <td key={i} className="p-2">
                      <input
                        type="number"
                        className="w-full text-center border-slate-300 dark:border-slate-600 dark:bg-dark-bg rounded h-9"
                        value={hours}
                        onChange={(e) => updateHours(row.id, i, parseInt(e.target.value) || 0)}
                      />
                    </td>
                  ))}
                  <td className="p-2 bg-slate-50 dark:bg-slate-800 text-center font-bold">
                    {getRowTotal(row.hours)}
                  </td>
                  <td className="p-2 text-center text-danger cursor-pointer hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
                      onClick={() => deleteRow(row.id)}>
                    <Icon name="delete" className="text-lg" />
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-slate-100 dark:bg-slate-800 font-bold">
                <td colSpan={2} className="p-3 text-right text-slate-600 dark:text-slate-400">Weekly Total:</td>
                {days.map((_, i) => (
                  <td key={i} className="p-3 text-center">{getDayTotal(i)}</td>
                ))}
                <td className="p-3 text-center bg-slate-200 dark:bg-slate-700 text-primary">{getWeekTotal()}</td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>
        <Button variant="ghost" icon="add" className="mt-4" onClick={addRow}>
          Add Row
        </Button>
      </div>
    </Card>
  );
}

