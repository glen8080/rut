import { ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { Icon } from './Icon';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: string;
  iconBgColor?: string;
  iconColor?: string;
  subtitle?: ReactNode;
  className?: string;
}

export function StatCard({
  title,
  value,
  icon,
  iconBgColor = 'bg-blue-50',
  iconColor = 'text-primary',
  subtitle,
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        'bg-white dark:bg-dark-surface p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700',
        className
      )}
    >
      <div className="flex justify-between items-start">
        <div>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            {title}
          </p>
          <p className="text-3xl font-bold text-slate-900 dark:text-white mt-2">
            {value}
          </p>
        </div>
        <span className={cn('p-2 rounded-lg', iconBgColor)}>
          <Icon name={icon} className={iconColor} />
        </span>
      </div>
      {subtitle && (
        <div className="mt-4 text-xs">
          {subtitle}
        </div>
      )}
    </div>
  );
}

