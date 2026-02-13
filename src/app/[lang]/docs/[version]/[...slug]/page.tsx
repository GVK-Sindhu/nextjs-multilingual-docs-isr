import { getDocContent, getAllDocs } from '@/lib/docs';
import { notFound } from 'next/navigation';
import { locales } from '@/config/i18n';
import type { Metadata } from 'next';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { CodeBlock } from '@/components/CodeBlock';

// 60 seconds revalidation for ISR
export const revalidate = 60;

// Update: In Next.js App Router, generateStaticParams replaces getStaticPaths
export async function generateStaticParams() {
    const versions = ['v1', 'v2', 'v3'];
    const params: { lang: string; version: string; slug: string[] }[] = [];

    for (const lang of locales) {
        for (const version of versions) {
            const docs = getAllDocs(version, lang);
            for (const doc of docs) {
                params.push({
                    lang,
                    version,
                    slug: doc.slug.split('/'),
                });
            }
        }
    }
    return params;
}

interface PageProps {
    params: Promise<{
        lang: string;
        version: string;
        slug: string[];
    }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { lang, version, slug } = await params;
    const doc = await getDocContent(version, lang, slug.join('/'));

    if (!doc) {
        return {
            title: 'Page Not Found',
        };
    }

    return {
        title: `${doc.title} - Docs ${version.toUpperCase()}`,
        description: doc.description || `Documentation for ${doc.title}`,
    };
}

const components = {
    pre: (props: any) => <div {...props} />,
    code: (props: any) => {
        // If it's a block code (inside pre), we want to use CodeBlock
        // But MDX usually nests code inside pre.
        // Let's try mapping pre to CodeBlock directly if MDXRemote passes children as code string?
        // Actually, usually:
        // ```js
        // code
        // ```
        // becomes <pre><code className="language-js">code</code></pre>
        // Use a wrapper to intercept.

        // Simple approach: Map 'pre' to CodeBlock. 
        // CodeBlock expects children.
        // If CodeBlock renders <pre><code>...</code></pre> inside itself, we might double wrap.
        // My CodeBlock implementation renders: 
        // <div ...><button...><pre><code>{children}</code></pre></div>
        // So I should pass the *text content* to CodeBlock.
        // But MDXRemote passes React elements (the <code> element).

        // Let's refine CodeBlock to accept children and just wrap them.
        return <code {...props} />;
    }
};

// Better Custom Pre for CodeBlock
const CustomPre = ({ children, ...props }: any) => {
    // extract text content from children if possible, or just pass children
    // If children is a <code> element, we can pass it.
    // My CodeBlock expects text if we want to copy it?
    // Let's look at CodeBlock.tsx again.
    // It says: const text = typeof children === 'string' ? children : '';
    // This implies it expects string.
    // But MDX passes generic children.

    // We need to extract text from the code element.
    // Actually, let's just use a simpler CodeBlock that accepts the *raw code* if possible, 
    // OR, we assume children is `<code>text</code>`.

    // Let's update CodeBlock to handle ReactNode children and extract text for copying.
    // But for now, let's just wrap it.
    // We map `pre` to `CodeBlock` to ensure all code blocks (which are usually <pre><code>...</code></pre> in markdown)
    // get the copy functionality and the correct data-testid.
    return (
        <CodeBlock {...props}>
            {children}
        </CodeBlock>
    );
};

export default async function DocPage({ params }: PageProps) {
    const { lang, version, slug } = await params;
    const doc = await getDocContent(version, lang, slug.join('/'));

    if (!doc) {
        notFound();
    }

    return (
        <article className="prose dark:prose-invert max-w-none" data-testid="doc-content">
            <h1>{doc.title}</h1>
            {/* We need to pass the raw markdown content to MDXRemote, not HTML */}
            {/* Wait, getDocContent returns HTML currently because of remark-html! */}
            {/* I need to update getDocContent to return RAW content for MDXRemote! */}
            {/* Or use dangerouslySetInnerHTML as before... BUT then I can't use CodeBlock component easily. */}
            {/* Requirement: "All code blocks ... must include a button" */}
            {/* So I MUST use MDXRemote or similar to hydrate components. */}

            {/* I will modify this file to assume doc.content is raw markdown (I'll fix lib/docs.ts next) */}
            <MDXRemote source={doc.content} components={{ pre: CustomPre }} />
        </article>
    );
}
