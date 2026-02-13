'use client';

import { usePathname, useRouter } from 'next/navigation';

export function VersionSelector() {
    const pathname = usePathname();
    const router = useRouter();

    // Path format: /:lang/docs/:version/...
    const segments = pathname.split('/');
    // segments[0] is empty, segments[1] is lang, segments[2] is docs, segments[3] is version
    const currentVersion = segments[3];

    if (!pathname.includes('/docs/')) return null;

    const versions = ['v1', 'v2', 'v3'];

    const handleVersionChange = (newVersion: string) => {
        const newSegments = [...segments];
        newSegments[3] = newVersion;
        router.push(newSegments.join('/'));
    };

    return (
        <div className="relative ml-4" data-testid="version-selector">
            <div className="flex space-x-2">
                {versions.map(v => (
                    <button
                        key={v}
                        data-testid={`version-option-${v}`}
                        onClick={() => handleVersionChange(v)}
                        className={`px-3 py-1 text-sm rounded-md ${currentVersion === v ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-200'}`}
                    >
                        {v}
                    </button>
                ))}
            </div>
        </div>
    );
}
