'use client';

import dynamic from 'next/dynamic';

/** Preserve the single existing client-only ApexCharts loader. */
export const OwnerReportsBusinessIntelligenceChart = dynamic(() => import('react-apexcharts'), { ssr: false });
