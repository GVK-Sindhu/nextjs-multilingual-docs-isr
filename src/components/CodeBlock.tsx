'use client';

import { useState } from 'react';

interface CodeBlockProps {
    children: React.ReactNode;
    className?: string;
}

export function CodeBlock({ children, className }: CodeBlockProps) {
    const [copied, setCopied] = useState(false);

    // Extract text from children
    let text = '';
    if (typeof children === 'string') {
        text = children;
    } else if (children && typeof children === 'object' && 'props' in children) {
        // @ts-ignore
        text = children.props.children || '';
    }

    const handleCopy = () => {
        navigator.clipboard.writeText(String(text)).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    return (
        <div className="relative group" data-testid="code-block">
            <button
                onClick={handleCopy}
                data-testid="copy-code-button"
                className="absolute top-2 right-2 bg-gray-700 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity"
            >
                {copied ? 'Copied!' : 'Copy'}
            </button>
            <pre className={className}>
                <code>{children}</code>
            </pre>
        </div>
    );
}
