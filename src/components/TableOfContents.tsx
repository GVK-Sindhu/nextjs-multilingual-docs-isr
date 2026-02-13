'use client';

import { useState, useEffect } from 'react';

export function TableOfContents() {
    const [headings, setHeadings] = useState<{ id: string; text: string; level: number }[]>([]);
    const [activeId, setActiveId] = useState<string>('');

    useEffect(() => {
        const elements = Array.from(document.querySelectorAll('h2, h3'));
        const items = elements.map((elem) => ({
            id: elem.id || elem.textContent?.toLowerCase().replace(/\s+/g, '-') || '',
            text: elem.textContent || '',
            level: Number(elem.tagName.substring(1)),
        }));

        // Ensure IDs exist
        elements.forEach((elem, index) => {
            if (!elem.id) {
                elem.id = items[index].id;
            }
        });

        setHeadings(items);

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveId(entry.target.id);
                    }
                });
            },
            { rootMargin: '0px 0px -80% 0px' }
        );

        elements.forEach((elem) => observer.observe(elem));

        return () => observer.disconnect();
    }, []);

    return (
        <nav className="fixed right-4 top-24 w-64 hidden xl:block" data-testid="table-of-contents">
            <h4 className="font-bold mb-4">On this page</h4>
            <ul className="space-y-2 text-sm">
                {headings.map((heading) => (
                    <li key={heading.id} style={{ marginLeft: (heading.level - 2) * 16 }}>
                        <a
                            href={`#${heading.id}`}
                            data-testid={`toc-link-${heading.id}`}
                            data-active={activeId === heading.id}
                            className={`block transition-colors ${activeId === heading.id
                                    ? 'text-blue-600 font-medium'
                                    : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200'
                                }`}
                        >
                            {heading.text}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
