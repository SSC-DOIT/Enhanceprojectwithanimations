import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Ticket } from '../../lib/mockData';
import { formatDistanceToNow } from 'date-fns';
import { Clock } from 'lucide-react';

interface TicketTableProps {
  tickets: Ticket[];
  title: string;
  showPlatform?: boolean;
}

export function TicketTable({ tickets, title, showPlatform = true }: TicketTableProps) {
  const getPriorityColor = (priority: number) => {
    if (priority >= 10) return 'destructive';
    if (priority >= 7) return 'default';
    return 'secondary';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
    >
      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  {showPlatform && <TableHead>Platform</TableHead>}
                  <TableHead>Priority</TableHead>
                  <TableHead>Assignee</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created</TableHead>
                  {tickets.some(t => t.responseTime) && <TableHead>Response Time</TableHead>}
                </TableRow>
              </TableHeader>
              <TableBody>
                {tickets.map((ticket, index) => (
                  <motion.tr
                    key={ticket.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="hover:bg-muted/50 transition-colors"
                  >
                    <TableCell className="font-mono text-sm">{ticket.id}</TableCell>
                    {showPlatform && (
                      <TableCell>
                        <Badge 
                          variant="outline"
                          className={ticket.platform === 'TIE' ? 'border-blue-500 text-blue-500' : 'border-purple-500 text-purple-500'}
                        >
                          {ticket.platform}
                        </Badge>
                      </TableCell>
                    )}
                    <TableCell>
                      <Badge variant={getPriorityColor(ticket.priority)}>
                        P{ticket.priority}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm">{ticket.assignee}</TableCell>
                    <TableCell className="text-sm">{ticket.department}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="text-xs">
                        {ticket.category}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={ticket.status === 'resolved' ? 'default' : 'outline'}>
                        {ticket.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3 text-muted-foreground" />
                        {formatDistanceToNow(ticket.createdAt, { addSuffix: true })}
                      </div>
                    </TableCell>
                    {tickets.some(t => t.responseTime) && (
                      <TableCell className="text-sm">
                        {ticket.responseTime ? `${ticket.responseTime} hrs` : '-'}
                      </TableCell>
                    )}
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
