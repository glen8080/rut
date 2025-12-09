import { Card, Icon, Badge, ProgressBar, Button } from '../components/ui';

interface Project {
  id: string;
  code: string;
  name: string;
  status: 'Active' | 'Completed' | 'On Hold';
  progress: number;
  budget: string;
  spent: string;
  lead: string;
  endDate: string;
}

const projects: Project[] = [
  {
    id: '1',
    code: 'CHI-001',
    name: 'Community Health Initiative',
    status: 'Active',
    progress: 65,
    budget: '$150,000',
    spent: '$97,500',
    lead: 'Sarah Johnson',
    endDate: 'Dec 2024',
  },
  {
    id: '2',
    code: 'EDU-002',
    name: 'Rural Education Program',
    status: 'Active',
    progress: 40,
    budget: '$200,000',
    spent: '$80,000',
    lead: 'David Kim',
    endDate: 'Mar 2025',
  },
  {
    id: '3',
    code: 'WAT-003',
    name: 'Clean Water Access',
    status: 'Completed',
    progress: 100,
    budget: '$75,000',
    spent: '$72,000',
    lead: 'Alice Mwangi',
    endDate: 'Sep 2023',
  },
];

export function Projects() {
  return (
    <>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Project Overview</h2>
          <p className="text-slate-500 text-sm">Manage and track all organizational projects.</p>
        </div>
        <Button icon="add_circle">New Project</Button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card className="text-center">
          <p className="text-3xl font-extrabold text-primary">14</p>
          <p className="text-sm text-slate-500">Total Projects</p>
        </Card>
        <Card className="text-center">
          <p className="text-3xl font-extrabold text-success">8</p>
          <p className="text-sm text-slate-500">Active</p>
        </Card>
        <Card className="text-center">
          <p className="text-3xl font-extrabold text-slate-400">5</p>
          <p className="text-sm text-slate-500">Completed</p>
        </Card>
        <Card className="text-center">
          <p className="text-3xl font-extrabold text-warning">1</p>
          <p className="text-sm text-slate-500">On Hold</p>
        </Card>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <Card key={project.id} className="hover:shadow-lg transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-xs font-bold text-primary">{project.code}</p>
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">{project.name}</h3>
              </div>
              <Badge
                variant={
                  project.status === 'Active'
                    ? 'success'
                    : project.status === 'Completed'
                    ? 'neutral'
                    : 'warning'
                }
              >
                {project.status}
              </Badge>
            </div>

            <div className="mb-4">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-500">Progress</span>
                <span className="font-bold">{project.progress}%</span>
              </div>
              <ProgressBar
                value={project.progress}
                max={100}
                color={project.progress === 100 ? 'success' : 'primary'}
              />
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm mb-4">
              <div>
                <p className="text-slate-500">Budget</p>
                <p className="font-bold">{project.budget}</p>
              </div>
              <div>
                <p className="text-slate-500">Spent</p>
                <p className="font-bold">{project.spent}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <img
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(project.lead)}&size=24`}
                  className="w-6 h-6 rounded-full"
                  alt={project.lead}
                />
                <span className="text-xs text-slate-500">{project.lead}</span>
              </div>
              <span className="text-xs text-slate-400">
                <Icon name="event" className="text-sm mr-1" />
                {project.endDate}
              </span>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}

