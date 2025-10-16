import { Card } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Activity } from 'lucide-react';

interface Process {
  name: string;
  cpu: number;
  memory: number;
  pid: number;
}

interface ProcessTableProps {
  processes: Process[];
}

export const ProcessTable = ({ processes }: ProcessTableProps) => {
  const getStatusColor = (value: number) => {
    if (value > 15) return 'text-error';
    if (value > 8) return 'text-warning';
    return 'text-success';
  };

  return (
    <Card className="border-border bg-card/50 backdrop-blur-xl overflow-hidden animate-slide-up">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
      
      <div className="relative p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg bg-primary/10">
            <Activity className="h-5 w-5 text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">Top Processes</h3>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="text-muted-foreground">Process</TableHead>
                <TableHead className="text-muted-foreground">PID</TableHead>
                <TableHead className="text-muted-foreground text-right">CPU %</TableHead>
                <TableHead className="text-muted-foreground text-right">Memory %</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {processes.map((process) => (
                <TableRow key={process.pid} className="border-border hover:bg-muted/30">
                  <TableCell className="font-medium text-foreground">
                    {process.name}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {process.pid}
                  </TableCell>
                  <TableCell className={`text-right font-mono ${getStatusColor(process.cpu)}`}>
                    {process.cpu.toFixed(1)}%
                  </TableCell>
                  <TableCell className={`text-right font-mono ${getStatusColor(process.memory)}`}>
                    {process.memory.toFixed(1)}%
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </Card>
  );
};
