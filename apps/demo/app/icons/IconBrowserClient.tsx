"use client";
import dynamic from 'next/dynamic';

const IconBrowser = dynamic(() => import('../features/icons/IconBrowser').then(mod => ({default: mod.IconBrowser})), {
    ssr: false,
    loading: () => (
        <div className="space-y-4">
            <div className="animate-pulse bg-muted h-10 rounded w-1/3"></div>
            <div className="grid grid-cols-6 gap-4">
                {Array.from({length: 18}).map((_, i) => (
                    <div key={i} className="animate-pulse bg-muted h-20 rounded"></div>
                ))}
            </div>
        </div>
    )
});
export default function IconBrowserClient() {
    return <IconBrowser/>;
}