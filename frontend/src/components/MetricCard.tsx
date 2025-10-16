import { Card } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';
import { Line, LineChart, ResponsiveContainer } from 'recharts';

interface MetricCardProps {
  title: string;
  value: string;
  unit?: string;
  icon: LucideIcon;
  trend?: number[];
  status?: 'success' | 'warning' | 'error';
  subtitle?: string;
}

export const MetricCard = ({ 
  title, 
  value, 
  unit, 
  icon: Icon, 
  trend = [],
  status = 'success',
  subtitle 
}: MetricCardProps) => {
  const statusColors = {
    success: 'text-success',
    warning: 'text-warning',
    error: 'text-error',
  };

  const chartData = trend.map((value, index) => ({ value, index }));

  return (
    <Card className="relative overflow-hidden border-border bg-card/50 backdrop-blur-xl p-6 transition-all hover:bg-card/70 hover:shadow-[0_0_30px_-5px_hsl(var(--primary)/0.3)] animate-slide-up">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
      
      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Icon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{title}</p>
              {subtitle && (
                <p className="text-xs text-muted-foreground/70 mt-0.5">{subtitle}</p>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-baseline gap-2 mb-4">
          <span className={`text-3xl font-bold ${statusColors[status]}`}>
            {value}
          </span>
          {unit && (
            <span className="text-sm text-muted-foreground">{unit}</span>
          )}
        </div>

        {trend.length > 0 && (
          <div className="h-12 -mx-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={false}
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </Card>
  );
};
