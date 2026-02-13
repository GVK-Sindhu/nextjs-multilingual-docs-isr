import { Search } from '@/components/Search';
import { TableOfContents } from '@/components/TableOfContents';
import { FeedbackWidget } from '@/components/FeedbackWidget';
import { Sidebar } from '@/components/Sidebar';
import { getAllDocs } from '@/lib/docs';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { ThemeToggle } from '@/components/ThemeToggle';
import { VersionSelector } from '@/components/VersionSelector';
import Link from 'next/link';

export default async function DocsLayout({
    children,
    params
}: {
    children: React.ReactNode;
    params: Promise<{ lang: string; version: string }>;
}) {
    const { lang, version } = await params;
    const docs = getAllDocs(version, lang);
    const navItems = docs.map((doc) => ({
        slug: doc.slug,
        title: doc.title,
    }));

    return (
        <div className="min-h-screen flex flex-col">
            <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 p-4 flex justify-between items-center sticky top-0 z-10">
                <div className="flex items-center">
                    <Link href="/" className="text-xl font-bold mr-4 text-gray-900 dark:text-white">Docs</Link>
                    <VersionSelector />
                </div>
                <div className="flex items-center space-x-4">
                    <Search />
                    <LanguageSwitcher />
                    <ThemeToggle />
                </div>
            </header>
            <div className="flex flex-1 overflow-hidden">
                <Sidebar navItems={navItems} currentLang={lang} currentVersion={version} />
                <main className="flex-1 p-8 overflow-y-auto relative flex">
                    <div className="flex-1 max-w-4xl">
                        {children}
                        <FeedbackWidget />
                    </div>
                    <TableOfContents />
                </main>
            </div>
        </div>
    );
}
