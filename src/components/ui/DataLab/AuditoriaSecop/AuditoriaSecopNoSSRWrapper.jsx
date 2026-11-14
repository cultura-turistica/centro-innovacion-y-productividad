"use client";
import React from 'react';
import dynamic from 'next/dynamic';

const LoadingSkeleton = () => (
  <div className="w-full max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pulse">
    {/* Editorial Masthead Skeleton */}
    <div className="mb-10 pb-8 border-b border-stone-200">
      <div className="h-6 bg-stone-200 rounded w-48 mb-4"></div>
      <div className="h-12 bg-stone-200 rounded w-4/5 mb-4"></div>
      <div className="h-5 bg-stone-200 rounded w-3/5 mb-6"></div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="h-16 bg-stone-100 rounded-xl"></div>
        <div className="h-16 bg-stone-100 rounded-xl"></div>
        <div className="h-16 bg-stone-100 rounded-xl"></div>
        <div className="h-16 bg-stone-100 rounded-xl"></div>
      </div>
    </div>

    {/* Scrollytelling Two-Column Skeleton */}
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-5 space-y-6">
        <div className="h-[480px] bg-white rounded-2xl border border-stone-200 p-6"></div>
      </div>
      <div className="lg:col-span-7 h-[560px] bg-white rounded-2xl border border-stone-200 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-stone-200 border-t-rose-600 rounded-full animate-spin"></div>
      </div>
    </div>
  </div>
);

const AuditoriaSecopInteractiveClient = dynamic(
  () => import('./AuditoriaSecopInteractiveClient'),
  {
    ssr: false,
    loading: () => <LoadingSkeleton />
  }
);

export default function AuditoriaSecopNoSSRWrapper() {
  return <AuditoriaSecopInteractiveClient />;
}

