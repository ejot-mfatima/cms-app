interface StatsCardProps {
  label: string;
  value: number;
  icon: string;
  color: 'indigo' | 'green' | 'amber' | 'blue';
}

const COLOR_MAP: Record<StatsCardProps['color'], string> = {
  indigo: 'bg-indigo-50 text-indigo-700',
  green: 'bg-green-50 text-green-700',
  amber: 'bg-amber-50 text-amber-700',
  blue: 'bg-blue-50 text-blue-700',
};

export default function StatsCard({ label, value, icon, color }: StatsCardProps) {
  return (
    <div className={`rounded-xl p-4 ${COLOR_MAP[color]}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium opacity-80">{label}</span>
        <span className="text-lg">{icon}</span>
      </div>
      <p className="text-2xl font-bold">{value.toLocaleString()}</p>
    </div>
  );
}
