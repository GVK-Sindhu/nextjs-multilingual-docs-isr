'use client';

import dynamic from 'next/dynamic';
import 'swagger-ui-react/swagger-ui.css';

const SwaggerUI = dynamic(() => import('swagger-ui-react'), { ssr: false });

export default function ApiReferencePage() {
    return (
        <div className="min-h-screen bg-white">
            <div className="container mx-auto p-4">
                <SwaggerUI url="/openapi.json" />
            </div>
        </div>
    );
}
