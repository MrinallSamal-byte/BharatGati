import {
  LayoutDashboard,
  Map,
  DollarSign,
  AlertTriangle,
  Construction,
  Zap,
  TrafficCone,
  Users,
  FileText,
  Settings,
} from 'lucide-react'
import { SidebarMenuItem } from './Sidebar'

export const adminMenuItems: SidebarMenuItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    href: '/admin/dashboard',
  },
  {
    id: 'traffic-heatmap',
    label: 'Traffic Heatmap',
    icon: Map,
    href: '/admin/traffic-heatmap',
  },
  {
    id: 'revenue',
    label: 'Revenue Analytics',
    icon: DollarSign,
    href: '/admin/revenue',
  },
  {
    id: 'accidents',
    label: 'Accidents',
    icon: AlertTriangle,
    href: '/admin/accidents',
  },
  {
    id: 'road-conditions',
    label: 'Road Conditions',
    icon: Construction,
    href: '/admin/road-conditions',
  },
  {
    id: 'ev-forecasting',
    label: 'EV Forecasting',
    icon: Zap,
    href: '/admin/ev-forecasting',
  },
  {
    id: 'signal-optimization',
    label: 'Signal Optimization',
    icon: TrafficCone,
    href: '/admin/signal-optimization',
  },
  {
    id: 'user-reports',
    label: 'User Reports',
    icon: Users,
    href: '/admin/user-reports',
  },
  {
    id: 'system-logs',
    label: 'System Logs',
    icon: FileText,
    href: '/admin/system-logs',
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings,
    href: '/admin/settings',
  },
]
