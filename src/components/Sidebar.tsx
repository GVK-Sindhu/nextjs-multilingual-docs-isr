'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface SidebarProps {
    navItems: { slug: string; title: string }[];
    currentLang: string;
    currentVersion: string;
}

export function Sidebar({ navItems, currentLang, currentVersion }: SidebarProps) {
    const pathname = usePathname();

    return (
        <aside className="w-64 h-full bg-gray-50 dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 p-4 overflow-y-auto" data-testid="sidebar">
            <nav className="space-y-1">
                {navItems.map((item) => {
                    const href = `/${currentLang}/docs/${currentVersion}/${item.slug}`;
                    const isActive = pathname === href;
                    return (
                        <Link
                            key={item.slug}
                            href={href}
                            data-testid={`sidebar-nav-link-${item.slug}`}
                            className={twMerge(
                                clsx(
                                    'block px-3 py-2 rounded-md text-sm font-medium transition-colors',
                                    isActive
                                        ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-100'
                                        : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'
                                )
                            )}
                        >
                            {item.title}
                        </Link>
                    );
                })}
            </nav>
        </aside>
    );
}
