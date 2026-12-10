import { FileText, FileImage, File } from 'lucide-react';

export function OwnerDocumentsDirectoryFileIcon({ fileType }: { fileType: string }) {
    if (fileType === 'pdf') return <FileText className="w-8 h-8 text-red-500" />;
    if (fileType === 'img') return <FileImage className="w-8 h-8 text-blue-500" />;
    return <File className="w-8 h-8 text-[var(--text-disabled)]" />;
  }
