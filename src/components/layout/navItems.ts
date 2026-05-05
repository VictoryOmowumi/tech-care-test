import { Home, Users, Calendar, MessageSquare, CreditCard } from 'lucide-react';

export const navItems = [
  { name: 'Overview', path: '/', icon: Home },
  { name: 'Patients', path: '/patients', icon: Users },
  { name: 'Schedule', path: '/schedule', icon: Calendar },
  { name: 'Message', path: '/messages', icon: MessageSquare },
  { name: 'Transactions', path: '/transactions', icon: CreditCard },
];
