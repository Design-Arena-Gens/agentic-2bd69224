'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { UserRole } from '@/lib/types';
import {
  FiHome,
  FiBriefcase,
  FiUsers,
  FiFileText,
  FiSettings,
  FiShield,
  FiActivity,
  FiLogOut
} from 'react-icons/fi';
import { BsBuilding } from 'react-icons/bs';

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  roles: UserRole[];
}

const navItems: NavItem[] = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: <FiHome />,
    roles: [UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.RECRUITER],
  },
  {
    label: 'Jobs',
    href: '/dashboard/jobs',
    icon: <FiBriefcase />,
    roles: [UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.RECRUITER],
  },
  {
    label: 'Companies',
    href: '/dashboard/companies',
    icon: <BsBuilding />,
    roles: [UserRole.SUPER_ADMIN, UserRole.ADMIN],
  },
  {
    label: 'Applications',
    href: '/dashboard/applications',
    icon: <FiFileText />,
    roles: [UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.RECRUITER],
  },
  {
    label: 'Users',
    href: '/dashboard/users',
    icon: <FiUsers />,
    roles: [UserRole.SUPER_ADMIN, UserRole.ADMIN],
  },
  {
    label: 'Audit Logs',
    href: '/dashboard/audit',
    icon: <FiActivity />,
    roles: [UserRole.SUPER_ADMIN, UserRole.ADMIN],
  },
  {
    label: 'Security',
    href: '/dashboard/security',
    icon: <FiShield />,
    roles: [UserRole.SUPER_ADMIN],
  },
  {
    label: 'Settings',
    href: '/dashboard/settings',
    icon: <FiSettings />,
    roles: [UserRole.SUPER_ADMIN, UserRole.ADMIN],
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { user, signOut } = useAuth();

  const filteredNavItems = navItems.filter((item) =>
    user ? item.roles.includes(user.role) : false
  );

  return (
    <div className="w-64 bg-gray-900 text-white min-h-screen flex flex-col">
      <div className="p-6">
        <h1 className="text-2xl font-bold">WorkFlicks</h1>
        <p className="text-gray-400 text-sm mt-1">Content Management</p>
      </div>

      <nav className="flex-1 px-4">
        {filteredNavItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-colors ${
                isActive
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-800">
        <div className="flex items-center gap-3 px-4 py-2 mb-2">
          <div className="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center">
            {user?.displayName?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="font-medium text-sm truncate">{user?.displayName}</p>
            <p className="text-xs text-gray-400 truncate">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={signOut}
          className="flex items-center gap-3 px-4 py-2 rounded-lg text-gray-300 hover:bg-gray-800 w-full transition-colors"
        >
          <FiLogOut />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
}
