import { motion } from 'motion/react';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { AlertCircle, Clock } from 'lucide-react';
import { Ticket } from '../../lib/mockData';
import { formatDistanceToNow } from 'date-fns';

interface CriticalTicketCardProps {
  ticket: Ticket;
  delay?: number;
}

export function CriticalTicketCard({ ticket, delay = 0 }: CriticalTicketCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ scale: 1.01, x: 5 }}
    >
      <Card className="border-red-500/50 bg-red-500/5 hover:border-red-500 transition-colors">
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="flex items-center gap-2">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <AlertCircle className="h-5 w-5 text-red-500" />
              </motion.div>
              <Badge variant="destructive" className="font-mono">
                {ticket.id}
              </Badge>
              <Badge 
                variant="outline" 
                className={ticket.platform === 'TIE' ? 'border-blue-500 text-blue-500' : 'border-purple-500 text-purple-500'}
              >
                {ticket.platform}
              </Badge>
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              {formatDistanceToNow(ticket.createdAt, { addSuffix: true })}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Assignee: </span>
                <span>{ticket.assignee}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Dept: </span>
                <span>{ticket.department}</span>
              </div>
            </div>

            <p className="text-sm line-clamp-2">{ticket.summary}</p>

            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="text-xs">
                {ticket.category}
              </Badge>
              <Badge 
                variant={ticket.status === 'open' ? 'default' : 'secondary'}
                className="text-xs"
              >
                {ticket.status}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
