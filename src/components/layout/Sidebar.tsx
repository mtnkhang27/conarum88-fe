'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Settings } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const menuItems = [
  { name: 'dashboard', labelKey: 'dashboard', icon: <Home size={18} />, href: '/dashboard/nations' },
  { name: 'settings', labelKey: 'settings', icon: <Settings size={18} />, href: '/settings' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { t } = useTranslation();

  return (
    <aside className="h-screen w-48 bg-white border-r border-gray-200 flex flex-col">
      <div className="px-6 py-4 border-b border-gray-100">
        <h1 className="text-xl font-bold text-blue-600">My App</h1>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-2">
        {menuItems.map(item => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {item.icon}
              <span>{t(item.labelKey)}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-100 text-xs text-gray-400">
        v1.0.0
      </div>
    </aside>
  );
}
