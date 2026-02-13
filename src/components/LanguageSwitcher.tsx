'use client';

import { usePathname, useRouter } from 'next/navigation';
import { locales, localeNames } from '@/config/i18n';

export function LanguageSwitcher() {
    const pathname = usePathname();
    const router = useRouter();

    // Assuming pathname format is /:lang/...
    const currentLang = pathname.split('/')[1];

    const handleLanguageChange = (newLang: string) => {
        const segments = pathname.split('/');
        segments[1] = newLang;
        const newPath = segments.join('/');
        router.push(newPath);
    };

    return (
        <div className="relative" data-testid="language-switcher">
            <select
                value={currentLang}
                onChange={(e) => handleLanguageChange(e.target.value)}
                className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md dark:bg-gray-800 dark:border-gray-700"
            >
                {locales.map((locale) => (
                    <option key={locale} value={locale}>
                        {localeNames[locale]}
                    </option>
                ))}
            </select>
        </div>
    );
}
