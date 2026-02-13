# Next.js Multilingual Documentation Portal

A high-performance, multi-language documentation portal built with Next.js (App Router), Tailwind CSS, and Docker. Features Incremental Static Regeneration (ISR), Internationalization (i18n), and Client-side Search.

## Features

- **Performance**: Static Site Generation (SSG) with Incremental Static Regeneration (ISR) (60s revalidation).
- **Internationalization**: Support for English (en), Spanish (es), French (fr), and German (de).
- **Search**: Client-side full-text search using Flexsearch.
- **UI**: 
  - Dark/Light mode theme switcher.
  - Responsive Sidebar navigation.
  - Table of Contents with active section highlighting.
  - Code blocks with "Copy to Clipboard" functionality.
- **API Reference**: Integrated Swagger UI for OpenAPI specifications.

## Architecture

- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS
- **Content**: Markdown files located in `_docs/{version}/{lang}/{slug}.md`
- **Containerization**: Docker & Docker Compose

## Getting Started

### Prerequisites

- Node.js 18+ (for local development)
- Docker & Docker Compose (for containerized execution)

### Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

### Running Locally

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

### Running with Docker

1. Build and start the container:

```bash
docker-compose up --build
```

2. Open `http://localhost:3000` in your browser.

## Project Structure

```
├── _docs/                  # Documentation content (Markdown)
│   ├── v1/
│   │   ├── en/
│   │   ├── es/
│   │   └── ...
├── public/
│   ├── locales/            # i18n translation files
│   └── openapi.json        # API Specification
├── src/
│   ├── app/                # Next.js App Router pages
│   ├── components/         # Reusable UI components
│   ├── config/             # Configuration (i18n, etc.)
│   └── lib/                # Utilities (Markdown parsing, etc.)
├── Dockerfile
├── docker-compose.yml
└── ...
```

## Adding Content

To add a new documentation page:
1. Create a markdown file in `_docs/{version}/{lang}/`.
2. Add frontmatter:
   ```yaml
   ---
   title: "Page Title"
   description: "Description..."
   ---
   ```
3. The page will be automatically available at `/{lang}/docs/{version}/{filename}`.

## API Reference

The API reference is available at `/api-reference` and renders the `public/openapi.json` file.
