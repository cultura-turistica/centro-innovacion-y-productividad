"use client";
import React from 'react';
import dynamic from 'next/dynamic';

const LoadingSkeleton = () => (
  <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6 animate-pulse">
    {/* Header Skeleton */}
    <div className="mb-8 border-b border-white/10 pb-6">
      <div className="h-6 bg-[#161b22] rounded w-48 mb-3"></div>
      <div className="h-10 bg-[#161b22] rounded w-3/4 mb-3"></div>
      <div className="h-4 bg-[#161b22] rounded w-full max-w-3xl"></div>
    </div>

    {/* Split Panel Skeleton */}
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-5 h-[500px] bg-[#161b22] rounded-2xl border border-white/5 p-6 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="h-6 bg-white/5 rounded w-1/3"></div>
          <div className="h-8 bg-white/5 rounded w-3/4"></div>
          <div className="h-16 bg-white/5 rounded w-full"></div>
        </div>
        <div className="h-12 bg-white/5 rounded w-full"></div>
      </div>

      <div className="lg:col-span-7 h-[500px] bg-[#161b22] rounded-2xl border border-white/5 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#161b22] border-t-[#fca311] rounded-full animate-spin"></div>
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

