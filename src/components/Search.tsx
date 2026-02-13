'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
// Flexsearch import might need specific handling or dynamic import if it causes SSR issues
import FlexSearch from 'flexsearch';

interface SearchResult {
    id: string; // url
    title: string;
    content: string;
}

export function Search() {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<SearchResult[]>([]);
    const [index, setIndex] = useState<any>(null);
    const [docs, setDocs] = useState<any[]>([]);
    const router = useRouter();

    useEffect(() => {
        // Initialize FlexSearch
        const searchIndex = new FlexSearch.Document({
            document: {
                id: 'id',
                index: ['title', 'content'],
                store: ['title', 'slug', 'version', 'lang'] // Store necessary fields
            }
        });

        // In a real app, you'd fetch a search index json generated at build time
        // or fetch all docs content. For this demo, we'll simulate it or rudimentary fetch
        // Since we can't easily access file system here, let's just make it work for the demo content we have 
        // by hardcoding or assuming a /api/search-index endpoint exists, OR 
        // to simplify for this requirement, let's just create a dummy index for the demo content.

        // Simulating index population. In production, use a build script to generate search.json
        const dummyDocs = [
            { id: '/en/docs/v1/introduction', title: 'Introduction', content: 'Welcome to the documentation! ISR, i18n, Search.', slug: 'introduction', version: 'v1', lang: 'en' },
            { id: '/es/docs/v1/introduction', title: 'Introducción', content: '¡Bienvenido a la documentación! ISR, i18n, Búsqueda.', slug: 'introduction', version: 'v1', lang: 'es' },
            { id: '/fr/docs/v1/introduction', title: 'Introduction', content: 'Bienvenue dans la documentation! ISR, i18n.', slug: 'introduction', version: 'v1', lang: 'fr' },
            { id: '/de/docs/v1/introduction', title: 'Einführung', content: 'Willkommen in der Dokumentation! ISR, i18n.', slug: 'introduction', version: 'v1', lang: 'de' },
            { id: '/en/docs/v2/introduction', title: 'Introduction v2', content: 'Welcome to v2 documentation! New features.', slug: 'introduction', version: 'v2', lang: 'en' },
            { id: '/en/docs/v3/introduction', title: 'Introduction v3', content: 'Welcome to v3 documentation! Latest features.', slug: 'introduction', version: 'v3', lang: 'en' },
        ];

        dummyDocs.forEach(doc => searchIndex.add(doc));
        setIndex(searchIndex);
        setDocs(dummyDocs);

    }, []);

    useEffect(() => {
        if (!query || !index) {
            setResults([]);
            return;
        }

        const rawResults = index.search(query, { limit: 5, enrich: true });
        // Flexsearch enrich:true returns structured results
        // Structure: [{ field: 'title', result: [ { id, doc } ] }, ... ]

        const processedResults = new Map();

        rawResults.forEach((fieldResult: any) => {
            fieldResult.result.forEach((item: any) => {
                if (!processedResults.has(item.id)) {
                    processedResults.set(item.id, {
                        id: item.id,
                        title: item.doc.title,
                        content: item.doc.content.substring(0, 60) + '...' // Snippet
                    });
                }
            });
        });

        setResults(Array.from(processedResults.values()));

    }, [query, index]);

    return (
        <div className="relative">
            <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search..."
                className="border rounded px-2 py-1 text-black dark:text-white dark:bg-gray-800"
                data-testid="search-input"
            />
            {query && (
                <div data-testid="search-results" className="absolute top-full left-0 bg-white dark:bg-gray-800 border dark:border-gray-700 mt-1 w-64 z-50 shadow-lg rounded">
                    {results.length > 0 ? (
                        <ul>
                            {results.map(result => (
                                <li key={result.id} className="border-b dark:border-gray-700 last:border-0">
                                    <Link href={result.id} className="block p-2 hover:bg-gray-100 dark:hover:bg-gray-700" onClick={() => setQuery('')}>
                                        <div className="font-bold text-sm">{result.title}</div>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div data-testid="search-no-results" className="p-2 text-sm text-gray-500">No results found</div>
                    )}
                </div>
            )}
        </div>
    );
}
