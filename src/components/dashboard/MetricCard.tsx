import Card from '@/components/ui/Card';

interface MetricCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon: string;
  color: 'blue' | 'green' | 'purple' | 'orange' | 'red' | 'teal';
  badge?: string;
  badgeColor?: string;
  description?: string;
  progress?: number;
}

const colorMap = {
  blue: {
    bg: 'bg-blue-50',
    text: 'text-blue-600',
    icon: 'bg-blue-100',
    bar: 'bg-blue-500',
  },
  green: {
    bg: 'bg-green-50',
    text: 'text-green-600',
    icon: 'bg-green-100',
    bar: 'bg-green-500',
  },
  purple: {
    bg: 'bg-purple-50',
    text: 'text-purple-600',
    icon: 'bg-purple-100',
    bar: 'bg-purple-500',
  },
  orange: {
    bg: 'bg-orange-50',
    text: 'text-orange-600',
    icon: 'bg-orange-100',
    bar: 'bg-orange-500',
  },
  red: {
    bg: 'bg-red-50',
    text: 'text-red-600',
    icon: 'bg-red-100',
    bar: 'bg-red-500',
  },
  teal: {
    bg: 'bg-teal-50',
    text: 'text-teal-600',
    icon: 'bg-teal-100',
    bar: 'bg-teal-500',
  },
};

export default function MetricCard({
  title,
  value,
  unit,
  icon,
  color,
  badge,
  badgeColor,
  description,
  progress,
}: MetricCardProps) {
  const colors = colorMap[color];

  return (
    <Card className="p-5">
      <div className="flex items-start justify-between mb-3">
        <div className={`w-10 h-10 rounded-xl ${colors.icon} flex items-center justify-center text-xl`}>
          {icon}
        </div>
        {badge && (
          <span
            className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
              badgeColor || `${colors.bg} ${colors.text}`
            }`}
          >
            {badge}
          </span>
        )}
      </div>
      <div className="mt-1">
        <p className="text-sm text-gray-500 font-medium">{title}</p>
        <div className="flex items-baseline gap-1 mt-0.5">
          <p className={`text-2xl font-bold ${colors.text}`}>{value}</p>
          {unit && <span className="text-sm text-gray-400">{unit}</span>}
        </div>
        {description && <p className="text-xs text-gray-400 mt-1">{description}</p>}
      </div>
      {progress !== undefined && (
        <div className="mt-3">
          <div className="w-full bg-gray-100 rounded-full h-1.5">
            <div
              className={`h-1.5 rounded-full ${colors.bar} transition-all duration-500`}
              style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
            />
          </div>
        </div>
      )}
    </Card>
  );
}
