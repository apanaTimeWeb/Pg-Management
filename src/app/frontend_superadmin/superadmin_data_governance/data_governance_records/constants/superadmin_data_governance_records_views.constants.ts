import {UploadCloud, DownloadCloud, CopyX} from 'lucide-react';
export const SuperadminDataGovernanceRecordsViews=[
    { id: 'import', label: 'Import Data', icon: UploadCloud, color: 'text-info', bg: 'bg-info-bg' },
    { id: 'export', label: 'Export Data', icon: DownloadCloud, color: 'text-success', bg: 'bg-success-bg' },
    { id: 'duplicates', label: 'Duplicate Management', icon: CopyX, color: 'text-warning', bg: 'bg-warning-bg' },
  ] as const;
