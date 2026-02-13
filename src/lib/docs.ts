import fs from 'fs';
import path from 'path';
import { remark } from 'remark';
import html from 'remark-html';
import matter from 'gray-matter';

const docsDirectory = path.join(process.cwd(), '_docs');

export interface DocData {
    slug: string;
    version: string;
    language: string;
    title: string;
    content: string;
    [key: string]: any;
}

export async function getDocContent(
    version: string,
    language: string,
    slug: string
): Promise<DocData | null> {
    const fullPath = path.join(docsDirectory, version, language, `${slug}.md`);

    if (!fs.existsSync(fullPath)) {
        return null;
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const matterResult = matter(fileContents);

    // We return the raw content for MDXRemote to handle
    return {
        slug,
        version,
        language,
        content: matterResult.content, // Return raw markdown
        title: matterResult.data.title || slug,
        ...matterResult.data,
    };
}

export function getAllDocs(version: string, language: string) {
    const dir = path.join(docsDirectory, version, language);
    if (!fs.existsSync(dir)) return [];

    const fileNames = fs.readdirSync(dir);
    return fileNames.map(fileName => {
        const fullPath = path.join(dir, fileName);
        const fileContents = fs.readFileSync(fullPath, 'utf8');
        const matterResult = matter(fileContents);

        return {
            slug: fileName.replace(/\.md$/, ''),
            version,
            language,
            title: matterResult.data.title || fileName.replace(/\.md$/, '')
        }
    })
}
