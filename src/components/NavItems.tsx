import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';

export type NavItem = { label: string; href: string; icon?: React.ReactNode };

export const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', href: '/', icon: <DashboardIcon /> },
  { label: 'Usuários',  href: '/users', icon: <PeopleIcon /> },
];
