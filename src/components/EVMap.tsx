
'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { Loader } from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import { useTranslation } from '@/context/translation-context';

// Dynamically import the map component to ensure it's only client-side
const MapInner = dynamic(() => import('./MapInner'), {
  ssr: false,
  loading: () => {
    const { t } = useTranslation();
    return (
      <div className="flex h-full w-full items-center justify-center bg-background">
        <div className="text-center text-muted-foreground">
          <Loader className="mx-auto h-16 w-16 animate-spin text-primary" />
          <p className="mt-4 font-headline text-lg">{t('loading_map')}</p>
        </div>
      </div>
    );
  }
});

export default function EVMap({ filterNearby }: { filterNearby?: boolean }) {
    return <MapInner filterNearby={filterNearby} />;
}
