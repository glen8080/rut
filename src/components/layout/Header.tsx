import { Icon } from '../ui';

interface HeaderProps {
  title: string;
}

export function Header({ title }: HeaderProps) {
  return (
    <header className="h-16 bg-white dark:bg-dark-surface border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-6 shadow-sm z-10">
      <div className="flex items-center gap-4">
        <h2 className="text-lg font-bold text-slate-800 dark:text-white">{title}</h2>
      </div>
      <div className="flex items-center gap-4">
        <button className="relative p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full">
          <Icon name="notifications" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-danger rounded-full border border-white"></span>
        </button>
        <button className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full">
          <Icon name="settings" />
        </button>
        <div className="h-6 w-px bg-slate-200 dark:bg-slate-700"></div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded">
            Online
          </span>
        </div>
      </div>
    </header>
  );
}

