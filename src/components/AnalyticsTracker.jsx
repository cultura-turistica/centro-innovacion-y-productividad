"use client";
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { classifyRouteEvent, trackEvent } from '@/lib/analytics';

/**
 * Tracks automatic GA4 engagement events when navigating to modules, tools, or DataLabs.
 */
export default function AnalyticsTracker() {
  const pathname = usePathname();
  const lastPathRef = useRef(null);

  useEffect(() => {
    if (!pathname || lastPathRef.current === pathname) return;
    lastPathRef.current = pathname;

    const event = classifyRouteEvent(pathname);
    if (event) {
      trackEvent(event.name, event.params);
    }
  }, [pathname]);

  return null;
}
