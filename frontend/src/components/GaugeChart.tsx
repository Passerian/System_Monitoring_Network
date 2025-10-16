import { Card } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';

interface GaugeChartProps {
  title: string;
  value: number;
  max: number;
  unit: string;
  icon: LucideIcon;
  status?: 'success' | 'warning' | 'error';
}

export const GaugeChart = ({ 
  title, 
  value, 
  max, 
  unit, 
  icon: Icon,
  status = 'success' 
}: GaugeChartProps) => {
  const percentage = (value / max) * 100;
  
  const statusColors = {
    success: 'text-success',
    warning: 'text-warning',
    error: 'text-error',
  };

  const getStatusColor = () => {
    if (percentage > 90) return 'error';
    if (percentage > 70) return 'warning';
    return 'success';
  };

  const displayStatus = status || getStatusColor();

  return (
    <Card className="relative overflow-hidden border-border bg-card/50 backdrop-blur-xl p-6 transition-all hover:bg-card/70 animate-slide-up">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
      
      <div className="relative">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Icon className="h-5 w-5 text-primary" />
            </div>
            <h3 className="text-sm font-medium text-foreground">{title}</h3>
          </div>
        </div>

        <div className="relative pt-1">
          <div className="flex items-center justify-center mb-4">
            <span className={`text-4xl font-bold ${statusColors[displayStatus]}`}>
              {percentage.toFixed(1)}%
            </span>
          </div>

          <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ease-out ${
                displayStatus === 'error' ? 'bg-error' :
                displayStatus === 'warning' ? 'bg-warning' :
                'bg-success'
              }`}
              style={{ width: `${Math.min(100, percentage)}%` }}
            />
          </div>

          <div className="flex justify-between mt-2 text-xs text-muted-foreground">
            <span>{value.toFixed(1)} {unit}</span>
            <span>{max.toFixed(1)} {unit}</span>
          </div>
        </div>
      </div>
    </Card>
  );
};
