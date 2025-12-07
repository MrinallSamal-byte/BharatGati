import {
  LayoutDashboard,
  Car,
  Route,
  Award,
  AlertTriangle,
  Wallet,
  Zap,
  User,
  Settings,
} from 'lucide-react'
import { SidebarMenuItem } from './Sidebar'

export const userMenuItems: SidebarMenuItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    href: '/user/dashboard',
  },
  {
    id: 'vehicle',
    label: 'My Vehicle',
    icon: Car,
    href: '/user/vehicle',
  },
  {
    id: 'trips',
    label: 'Trips',
    icon: Route,
    href: '/user/trips',
  },
  {
    id: 'driving-score',
    label: 'Driving Score',
    icon: Award,
    href: '/user/driving-score',
  },
  {
    id: 'alerts',
    label: 'Road Alerts',
    icon: AlertTriangle,
    href: '/user/alerts',
  },
  {
    id: 'wallet',
    label: 'Wallet',
    icon: Wallet,
    href: '/user/wallet',
  },
  {
    id: 'ev-assistance',
    label: 'EV Assistance',
    icon: Zap,
    href: '/user/ev-assistance',
  },
  {
    id: 'profile',
    label: 'Profile',
    icon: User,
    href: '/user/profile',
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings,
    href: '/user/settings',
  },
]
